"""Logging, async helpers, and JSON salvage utilities."""

from __future__ import annotations

import asyncio
import json
import logging
import re
import sys
import time
import uuid
from collections.abc import Awaitable, Callable, Iterable, Sequence
from datetime import datetime, timezone
from typing import Any, TypeVar

T = TypeVar("T")
R = TypeVar("R")

_LOG_CONFIGURED = False


def setup_logging(level: str = "INFO") -> None:
    global _LOG_CONFIGURED
    if _LOG_CONFIGURED:
        return
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(
        logging.Formatter(
            "%(asctime)s %(levelname)-7s %(name)-28s %(message)s",
            datefmt="%H:%M:%S",
        )
    )
    root = logging.getLogger()
    root.handlers = [handler]
    root.setLevel(getattr(logging, level.upper(), logging.INFO))
    # These libraries are chatty and not useful at INFO.
    for noisy in ("httpx", "httpcore", "yfinance", "peewee", "urllib3", "ccxt"):
        logging.getLogger(noisy).setLevel(logging.WARNING)
    _LOG_CONFIGURED = True


def get_logger(name: str) -> logging.Logger:
    return logging.getLogger(name)


def new_run_id(session: str) -> str:
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    return f"{stamp}-{session}-{uuid.uuid4().hex[:6]}"


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------------------------------------------------------------------------
# Bounded parallelism
# ---------------------------------------------------------------------------

async def gather_bounded(
    items: Sequence[T],
    worker: Callable[[T], Awaitable[R]],
    limit: int = 8,
    label: str = "task",
) -> list[R | BaseException]:
    """Run `worker` over `items` with at most `limit` concurrent coroutines.

    Exceptions are returned in-band rather than cancelling siblings — one dead
    provider or one 429'd agent must never take down the whole run.
    """
    sem = asyncio.Semaphore(max(1, limit))
    log = get_logger("core.parallel")

    async def _run(item: T) -> R | BaseException:
        async with sem:
            try:
                return await worker(item)
            except Exception as exc:  # noqa: BLE001 - deliberate in-band return
                log.warning("%s failed for %r: %s: %s", label, item, type(exc).__name__, exc)
                return exc

    return list(await asyncio.gather(*(_run(i) for i in items)))


def successes(results: Iterable[Any]) -> list[Any]:
    return [r for r in results if not isinstance(r, BaseException) and r is not None]


class Stopwatch:
    def __init__(self) -> None:
        self.t0 = time.perf_counter()

    @property
    def ms(self) -> int:
        return int((time.perf_counter() - self.t0) * 1000)

    @property
    def s(self) -> float:
        return time.perf_counter() - self.t0


# ---------------------------------------------------------------------------
# JSON salvage — structured outputs make this rare, but never assume.
# ---------------------------------------------------------------------------

_FENCE_RE = re.compile(r"```(?:json)?\s*(.*?)```", re.DOTALL)


def extract_json(text: str) -> dict[str, Any] | None:
    """Best-effort recovery of a JSON object from model text."""
    if not text:
        return None
    text = text.strip()

    try:
        parsed = json.loads(text)
        return parsed if isinstance(parsed, dict) else {"value": parsed}
    except json.JSONDecodeError:
        pass

    match = _FENCE_RE.search(text)
    if match:
        try:
            parsed = json.loads(match.group(1).strip())
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            pass

    # Balanced-brace scan from the first '{'.
    start = text.find("{")
    if start == -1:
        return None
    depth = 0
    in_str = False
    esc = False
    for idx in range(start, len(text)):
        ch = text[idx]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                try:
                    parsed = json.loads(text[start : idx + 1])
                    return parsed if isinstance(parsed, dict) else None
                except json.JSONDecodeError:
                    return None
    return None


def clamp(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


def safe_div(num: float | None, den: float | None) -> float | None:
    if num is None or den is None:
        return None
    try:
        if den == 0:
            return None
        return num / den
    except (TypeError, ZeroDivisionError):
        return None


def pct(new: float | None, old: float | None) -> float | None:
    """Percentage change, guarded against zero/None/negative-base nonsense."""
    if new is None or old is None or old == 0:
        return None
    return (new - old) / abs(old) * 100.0


def fmt(value: float | None, digits: int = 2, suffix: str = "") -> str:
    if value is None or value != value:
        return "n/a"
    return f"{value:,.{digits}f}{suffix}"


def truncate(text: str, limit: int) -> str:
    text = (text or "").strip()
    return text if len(text) <= limit else text[: limit - 1].rstrip() + "…"
