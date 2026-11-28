"""Adapter contracts. Every provider implements the same tiny surface so the
registry can swap one for another without the quant layer noticing."""

from __future__ import annotations

import asyncio
from abc import ABC, abstractmethod
from datetime import date, datetime, timezone
from typing import Any

import httpx

from core.models import AssetRef, Bar, CryptoMicro, Fundamentals, PriceSeries
from core.utils import get_logger

log = get_logger("providers.base")


class ProviderError(RuntimeError):
    """Raised when an adapter cannot serve a request. Triggers fallback."""


class NotConfigured(ProviderError):
    """Adapter has no credentials. Skipped silently, not an error condition."""


class OHLCVProvider(ABC):
    """Daily OHLCV source."""

    name: str = "abstract"
    #: Which asset classes this adapter can serve.
    supports: tuple[str, ...] = ()

    def __init__(self, client: httpx.AsyncClient, settings: Any) -> None:
        self.client = client
        self.settings = settings

    @property
    def is_configured(self) -> bool:
        return True

    @abstractmethod
    async def fetch_ohlcv(self, asset: AssetRef, lookback_days: int) -> PriceSeries:
        """Return at least `lookback_days` calendar days of daily bars, oldest first."""

    async def fetch_fundamentals(self, asset: AssetRef) -> Fundamentals | None:
        return None

    async def fetch_crypto_micro(self, asset: AssetRef) -> CryptoMicro | None:
        return None

    # -- helpers for subclasses ---------------------------------------------

    async def _get_json(self, url: str, **kwargs: Any) -> Any:
        try:
            resp = await self.client.get(url, **kwargs)
        except httpx.HTTPError as exc:
            raise ProviderError(f"{self.name}: transport error: {exc}") from exc
        return self._decode(resp)

    async def _post_json(self, url: str, **kwargs: Any) -> Any:
        try:
            resp = await self.client.post(url, **kwargs)
        except httpx.HTTPError as exc:
            raise ProviderError(f"{self.name}: transport error: {exc}") from exc
        return self._decode(resp)

    def _decode(self, resp: httpx.Response) -> Any:
        if resp.status_code == 429:
            raise ProviderError(f"{self.name}: rate limited (429)")
        if resp.status_code in (401, 403):
            raise ProviderError(
                f"{self.name}: auth rejected ({resp.status_code}) — check the key/token"
            )
        if resp.status_code >= 400:
            raise ProviderError(
                f"{self.name}: HTTP {resp.status_code}: {resp.text[:200]}"
            )
        try:
            return resp.json()
        except ValueError as exc:
            raise ProviderError(f"{self.name}: non-JSON response: {resp.text[:200]}") from exc

    def _series(self, asset: AssetRef, bars: list[Bar]) -> PriceSeries:
        bars = sanitise_bars(bars)
        if not bars:
            raise ProviderError(f"{self.name}: no usable bars for {asset.symbol}")
        return PriceSeries(asset=asset, bars=bars, source=self.name)


def sanitise_bars(bars: list[Bar]) -> list[Bar]:
    """Drop malformed bars, dedupe by date, sort ascending.

    Feeds lie: zero-volume placeholder rows, duplicate dates across pagination
    boundaries, and the occasional null close. Anything downstream assumes this
    cleanup already happened.
    """
    by_date: dict[date, Bar] = {}
    for b in bars:
        if b is None or b.close is None:
            continue
        try:
            if not all(
                isinstance(x, (int, float)) and x == x
                for x in (b.open, b.high, b.low, b.close)
            ):
                continue
        except TypeError:
            continue
        if b.close <= 0 or b.high < b.low:
            continue
        by_date[b.d] = b
    return [by_date[k] for k in sorted(by_date)]


def to_date(value: Any) -> date | None:
    """Parse the half-dozen date shapes providers return."""
    if value is None:
        return None
    if isinstance(value, date) and not isinstance(value, datetime):
        return value
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, (int, float)):
        # Heuristic: >1e11 means milliseconds.
        ts = float(value)
        if ts > 1e11:
            ts /= 1000.0
        try:
            return datetime.fromtimestamp(ts, tz=timezone.utc).date()
        except (OverflowError, OSError, ValueError):
            return None
    if isinstance(value, str):
        text = value.strip()
        for fmt in ("%Y-%m-%d", "%d-%b-%Y", "%Y/%m/%d", "%d-%m-%Y", "%Y%m%d"):
            try:
                return datetime.strptime(text[:10] if len(text) >= 10 else text, fmt).date()
            except ValueError:
                continue
        try:
            return datetime.fromisoformat(text.replace("Z", "+00:00")).date()
        except ValueError:
            return None
    return None


def num(value: Any) -> float | None:
    """Coerce provider output to float. Handles '1,234.5', '-', '', None, 'N/A'."""
    if value is None:
        return None
    if isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return float(value) if value == value else None
    text = str(value).strip().replace(",", "").replace("%", "")
    if text in ("", "-", "--", "N/A", "n/a", "None", "null", "NA"):
        return None
    try:
        return float(text)
    except ValueError:
        return None


async def run_blocking(func: Any, *args: Any, **kwargs: Any) -> Any:
    """Run a synchronous library (yfinance, nsepython, ccxt) off the event loop."""
    loop = asyncio.get_running_loop()
    if kwargs:
        from functools import partial
        func = partial(func, **kwargs)
    return await loop.run_in_executor(None, func, *args)
