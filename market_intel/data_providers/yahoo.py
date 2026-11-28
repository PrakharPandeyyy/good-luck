"""Universal free fallback: Yahoo Finance via `yfinance`.

This is the terminal link in every fallback chain. It needs no API key, covers
NSE (`.NS` suffix), US equities, indices and crypto, and it is the reason the
pipeline runs end-to-end with only an ANTHROPIC_API_KEY set.
"""

from __future__ import annotations

from typing import Any

from core.models import AssetClass, AssetRef, Bar, Fundamentals, PriceSeries
from core.utils import get_logger, pct
from data_providers.base import (
    NotConfigured,
    OHLCVProvider,
    ProviderError,
    num,
    run_blocking,
    to_date,
)

log = get_logger("providers.yahoo")


def yahoo_symbol(asset: AssetRef) -> str:
    """Map our canonical symbol to Yahoo's ticker conventions."""
    override = asset.provider_ids.get("yahoo")
    if override:
        return override
    if asset.asset_class is AssetClass.IN_EQUITY:
        if asset.symbol.startswith("^"):          # already an index
            return asset.symbol
        return f"{asset.symbol}.NS"
    if asset.asset_class is AssetClass.CRYPTO:
        base = asset.symbol.split("/")[0]
        return f"{base}-USD"
    return asset.symbol


class YFinanceProvider(OHLCVProvider):
    name = "yfinance"
    supports = ("IN_EQUITY", "INTL_EQUITY", "CRYPTO")

    async def fetch_ohlcv(self, asset: AssetRef, lookback_days: int) -> PriceSeries:
        try:
            import yfinance as yf
        except ImportError as exc:  # pragma: no cover
            raise NotConfigured("yfinance is not installed") from exc

        ticker = yahoo_symbol(asset)
        period = _period_for(lookback_days)

        def _download() -> Any:
            handle = yf.Ticker(ticker)
            return handle.history(period=period, interval="1d", auto_adjust=False)

        frame = await run_blocking(_download)
        if frame is None or getattr(frame, "empty", True):
            raise ProviderError(f"yfinance: empty frame for {ticker}")

        bars: list[Bar] = []
        for idx, row in frame.iterrows():
            d = to_date(getattr(idx, "date", lambda: idx)())
            if d is None:
                continue
            bars.append(
                Bar(
                    d=d,
                    open=num(row.get("Open")) or 0.0,
                    high=num(row.get("High")) or 0.0,
                    low=num(row.get("Low")) or 0.0,
                    close=num(row.get("Close")) or 0.0,
                    volume=num(row.get("Volume")) or 0.0,
                )
            )
        return self._series(asset, bars)

    async def fetch_fundamentals(self, asset: AssetRef) -> Fundamentals | None:
        if asset.asset_class is AssetClass.CRYPTO:
            return None
        try:
            import yfinance as yf
        except ImportError:  # pragma: no cover
            return None

        ticker = yahoo_symbol(asset)

        def _pull() -> dict[str, Any]:
            handle = yf.Ticker(ticker)
            out: dict[str, Any] = {}
            try:
                out["info"] = dict(handle.info or {})
            except Exception:  # noqa: BLE001 - yfinance raises many shapes
                out["info"] = {}
            for attr, key in (
                ("income_stmt", "income"),
                ("balance_sheet", "balance"),
                ("cashflow", "cashflow"),
            ):
                try:
                    out[key] = getattr(handle, attr)
                except Exception:  # noqa: BLE001
                    out[key] = None
            try:
                cal = handle.calendar
                out["calendar"] = cal
            except Exception:  # noqa: BLE001
                out["calendar"] = None
            return out

        try:
            raw = await run_blocking(_pull)
        except Exception as exc:  # noqa: BLE001
            log.debug("yfinance fundamentals failed for %s: %s", ticker, exc)
            return None

        info: dict[str, Any] = raw.get("info") or {}
        f = Fundamentals(source="yfinance")

        f.market_cap = num(info.get("marketCap"))
        f.pe = num(info.get("trailingPE"))
        f.pb = num(info.get("priceToBook"))
        f.roe_pct = _as_pct(num(info.get("returnOnEquity")))
        f.operating_margin_pct = _as_pct(num(info.get("operatingMargins")))
        f.revenue_yoy_pct = _as_pct(num(info.get("revenueGrowth")))
        f.eps_yoy_pct = _as_pct(num(info.get("earningsGrowth")))
        f.eps_ttm = num(info.get("trailingEps"))
        f.revenue_ttm = num(info.get("totalRevenue"))
        f.fcf_ttm = num(info.get("freeCashflow"))
        f.promoter_holding_pct = _as_pct(num(info.get("heldPercentInsiders")))

        de = num(info.get("debtToEquity"))
        # Yahoo reports D/E as a percentage for most tickers.
        f.debt_to_equity = de / 100.0 if de is not None and de > 5 else de

        # ROCE ~= EBIT / (total assets - current liabilities). Derive when we can.
        f.roce_pct = _derive_roce(raw)
        f.fcf_trend = _derive_fcf_trend(raw)
        f.next_earnings_date = _derive_earnings_date(raw)

        f.raw = {
            "sector": info.get("sector"),
            "industry": info.get("industry"),
            "shortName": info.get("shortName"),
            "currency": info.get("currency"),
            "forwardPE": num(info.get("forwardPE")),
            "pegRatio": num(info.get("pegRatio")),
            "profitMargins": _as_pct(num(info.get("profitMargins"))),
            "currentRatio": num(info.get("currentRatio")),
            "heldPercentInstitutions": _as_pct(num(info.get("heldPercentInstitutions"))),
            "recommendationKey": info.get("recommendationKey"),
            "targetMeanPrice": num(info.get("targetMeanPrice")),
        }
        return f


# ---------------------------------------------------------------------------

def _period_for(lookback_days: int) -> str:
    if lookback_days <= 40:
        return "3mo"
    if lookback_days <= 190:
        return "1y"
    if lookback_days <= 420:
        return "2y"
    return "5y"


def _as_pct(value: float | None) -> float | None:
    """Yahoo returns ratios (0.183) where we want percentages (18.3)."""
    if value is None:
        return None
    return value * 100.0 if -3.0 <= value <= 3.0 else value


def _row(frame: Any, *names: str) -> Any:
    """Pull a row out of a yfinance financial statement DataFrame by label."""
    if frame is None or getattr(frame, "empty", True):
        return None
    try:
        index = [str(i) for i in frame.index]
        for name in names:
            for i, label in enumerate(index):
                if label.strip().lower() == name.strip().lower():
                    return frame.iloc[i]
    except Exception:  # noqa: BLE001
        return None
    return None


def _derive_roce(raw: dict[str, Any]) -> float | None:
    income, balance = raw.get("income"), raw.get("balance")
    ebit_row = _row(income, "EBIT", "Operating Income")
    assets_row = _row(balance, "Total Assets")
    curr_liab_row = _row(
        balance, "Current Liabilities", "Total Current Liabilities"
    )
    if ebit_row is None or assets_row is None or curr_liab_row is None:
        return None
    try:
        ebit = num(ebit_row.iloc[0])
        assets = num(assets_row.iloc[0])
        curr = num(curr_liab_row.iloc[0])
    except Exception:  # noqa: BLE001
        return None
    if None in (ebit, assets, curr):
        return None
    capital = assets - curr  # type: ignore[operator]
    if not capital or capital <= 0:
        return None
    return ebit / capital * 100.0  # type: ignore[operator]


def _derive_fcf_trend(raw: dict[str, Any]) -> str | None:
    """Compare the two most recent annual free-cash-flow figures."""
    cashflow = raw.get("cashflow")
    fcf_row = _row(cashflow, "Free Cash Flow")
    if fcf_row is None:
        ocf = _row(cashflow, "Operating Cash Flow", "Total Cash From Operating Activities")
        capex = _row(cashflow, "Capital Expenditure")
        if ocf is None or capex is None:
            return None
        try:
            latest = (num(ocf.iloc[0]) or 0) + (num(capex.iloc[0]) or 0)
            prior = (num(ocf.iloc[1]) or 0) + (num(capex.iloc[1]) or 0)
        except Exception:  # noqa: BLE001
            return None
    else:
        try:
            latest = num(fcf_row.iloc[0])
            prior = num(fcf_row.iloc[1])
        except Exception:  # noqa: BLE001
            return None
    change = pct(latest, prior)
    if change is None:
        return None
    if change > 10:
        return "improving"
    if change < -10:
        return "deteriorating"
    return "flat"


def _derive_earnings_date(raw: dict[str, Any]) -> str | None:
    cal = raw.get("calendar")
    if not cal:
        return None
    try:
        if isinstance(cal, dict):
            value = cal.get("Earnings Date")
            if isinstance(value, (list, tuple)) and value:
                value = value[0]
            d = to_date(value)
            return d.isoformat() if d else None
        # Older yfinance returns a DataFrame.
        if "Earnings Date" in getattr(cal, "index", []):
            d = to_date(cal.loc["Earnings Date"].iloc[0])
            return d.isoformat() if d else None
    except Exception:  # noqa: BLE001
        return None
    return None
