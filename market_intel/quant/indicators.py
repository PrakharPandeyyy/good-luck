"""Pure-numpy technical indicators. No LLM, no pandas, no hidden state.

Every function returns `None` rather than guessing when there is insufficient
data — a silent short-window RSI is worse than a missing one.
"""

from __future__ import annotations

import math

import numpy as np

Array = np.ndarray


def _arr(values: list[float] | Array) -> Array:
    return np.asarray(values, dtype=float)


def sma(values: list[float] | Array, window: int) -> float | None:
    a = _arr(values)
    if a.size < window or window <= 0:
        return None
    return float(np.mean(a[-window:]))


def sma_series(values: list[float] | Array, window: int) -> Array | None:
    a = _arr(values)
    if a.size < window or window <= 0:
        return None
    kernel = np.ones(window) / window
    return np.convolve(a, kernel, mode="valid")


def ema_series(values: list[float] | Array, window: int) -> Array | None:
    """Standard EMA seeded with the SMA of the first `window` observations."""
    a = _arr(values)
    if a.size < window or window <= 0:
        return None
    alpha = 2.0 / (window + 1.0)
    out = np.empty(a.size - window + 1, dtype=float)
    out[0] = np.mean(a[:window])
    for i in range(1, out.size):
        out[i] = alpha * a[window - 1 + i] + (1 - alpha) * out[i - 1]
    return out


def ema(values: list[float] | Array, window: int) -> float | None:
    series = ema_series(values, window)
    return float(series[-1]) if series is not None and series.size else None


def ema_slope_pct(values: list[float] | Array, window: int, lookback: int = 5) -> float | None:
    """Percent change in the EMA over `lookback` bars — trend acceleration."""
    series = ema_series(values, window)
    if series is None or series.size < lookback + 1:
        return None
    prior = series[-(lookback + 1)]
    if prior == 0:
        return None
    return float((series[-1] - prior) / abs(prior) * 100.0)


def rsi(values: list[float] | Array, window: int = 14) -> float | None:
    """Wilder's RSI."""
    a = _arr(values)
    if a.size < window + 1:
        return None
    deltas = np.diff(a)
    gains = np.where(deltas > 0, deltas, 0.0)
    losses = np.where(deltas < 0, -deltas, 0.0)

    avg_gain = float(np.mean(gains[:window]))
    avg_loss = float(np.mean(losses[:window]))
    for i in range(window, deltas.size):
        avg_gain = (avg_gain * (window - 1) + gains[i]) / window
        avg_loss = (avg_loss * (window - 1) + losses[i]) / window

    if avg_loss == 0:
        return 100.0 if avg_gain > 0 else 50.0
    rs = avg_gain / avg_loss
    return float(100.0 - (100.0 / (1.0 + rs)))


def true_range(highs: Array, lows: Array, closes: Array) -> Array:
    prev_close = closes[:-1]
    h = highs[1:]
    l = lows[1:]
    return np.maximum.reduce([h - l, np.abs(h - prev_close), np.abs(l - prev_close)])


def atr(
    highs: list[float] | Array,
    lows: list[float] | Array,
    closes: list[float] | Array,
    window: int = 14,
) -> float | None:
    """Wilder's ATR in price units."""
    h, l, c = _arr(highs), _arr(lows), _arr(closes)
    if min(h.size, l.size, c.size) < window + 1:
        return None
    tr = true_range(h, l, c)
    if tr.size < window:
        return None
    value = float(np.mean(tr[:window]))
    for i in range(window, tr.size):
        value = (value * (window - 1) + tr[i]) / window
    return value


def atr_pct(
    highs: list[float] | Array,
    lows: list[float] | Array,
    closes: list[float] | Array,
    window: int = 14,
) -> float | None:
    """ATR normalised by price — comparable across a ₹200 stock and a $900 one."""
    value = atr(highs, lows, closes, window)
    last = _arr(closes)[-1] if len(closes) else None
    if value is None or not last:
        return None
    return float(value / last * 100.0)


def total_return_pct(values: list[float] | Array, window: int) -> float | None:
    a = _arr(values)
    if a.size < window + 1:
        return None
    start = a[-(window + 1)]
    if start == 0:
        return None
    return float((a[-1] - start) / abs(start) * 100.0)


def volume_surge_ratio(volumes: list[float] | Array, window: int = 10) -> float | None:
    """Today's volume vs the trailing `window`-day mean (excluding today)."""
    v = _arr(volumes)
    if v.size < window + 1:
        return None
    baseline = float(np.mean(v[-(window + 1) : -1]))
    if baseline <= 0:
        return None
    return float(v[-1] / baseline)


def daily_returns(values: list[float] | Array) -> Array:
    a = _arr(values)
    if a.size < 2:
        return np.array([], dtype=float)
    with np.errstate(divide="ignore", invalid="ignore"):
        rets = np.diff(a) / a[:-1]
    return rets[np.isfinite(rets)]


def annualised_vol_pct(values: list[float] | Array, periods: int = 252) -> float | None:
    rets = daily_returns(values)
    if rets.size < 20:
        return None
    return float(np.std(rets, ddof=1) * math.sqrt(periods) * 100.0)


def sharpe_ratio(
    values: list[float] | Array,
    risk_free_annual: float = 0.0,
    periods: int = 252,
) -> float | None:
    """Annualised Sharpe from daily closes."""
    rets = daily_returns(values)
    if rets.size < 60:
        return None
    sd = float(np.std(rets, ddof=1))
    if sd == 0:
        return None
    excess = float(np.mean(rets)) - (risk_free_annual / periods)
    return float(excess / sd * math.sqrt(periods))


def sortino_ratio(
    values: list[float] | Array,
    risk_free_annual: float = 0.0,
    periods: int = 252,
) -> float | None:
    rets = daily_returns(values)
    if rets.size < 60:
        return None
    downside = rets[rets < 0]
    if downside.size < 5:
        return None
    dd = float(np.std(downside, ddof=1))
    if dd == 0:
        return None
    excess = float(np.mean(rets)) - (risk_free_annual / periods)
    return float(excess / dd * math.sqrt(periods))


def max_drawdown_pct(values: list[float] | Array) -> float | None:
    """Worst peak-to-trough decline, as a negative percentage."""
    a = _arr(values)
    if a.size < 2:
        return None
    peaks = np.maximum.accumulate(a)
    with np.errstate(divide="ignore", invalid="ignore"):
        dd = (a - peaks) / peaks
    dd = dd[np.isfinite(dd)]
    if dd.size == 0:
        return None
    return float(np.min(dd) * 100.0)


def distance_from_high_pct(values: list[float] | Array, window: int = 252) -> float | None:
    a = _arr(values)
    if a.size < 2:
        return None
    w = a[-min(window, a.size) :]
    high = float(np.max(w))
    if high == 0:
        return None
    return float((a[-1] - high) / high * 100.0)


def distance_from_low_pct(values: list[float] | Array, window: int = 252) -> float | None:
    a = _arr(values)
    if a.size < 2:
        return None
    w = a[-min(window, a.size) :]
    low = float(np.min(w))
    if low == 0:
        return None
    return float((a[-1] - low) / low * 100.0)


def relative_strength_pct(
    values: list[float] | Array,
    benchmark: list[float] | Array,
    window: int = 100,
) -> float | None:
    """Asset return minus benchmark return over `window` bars (percentage points)."""
    a_ret = total_return_pct(values, window)
    b_ret = total_return_pct(benchmark, window)
    if a_ret is None or b_ret is None:
        return None
    return float(a_ret - b_ret)


def beta_vs(
    values: list[float] | Array,
    benchmark: list[float] | Array,
    window: int = 252,
) -> float | None:
    a = daily_returns(_arr(values)[-(window + 1) :])
    b = daily_returns(_arr(benchmark)[-(window + 1) :])
    n = min(a.size, b.size)
    if n < 60:
        return None
    a, b = a[-n:], b[-n:]
    var_b = float(np.var(b, ddof=1))
    if var_b == 0:
        return None
    cov = float(np.cov(a, b, ddof=1)[0][1])
    return float(cov / var_b)


def breakout_proximity_pct(
    closes: list[float] | Array,
    highs: list[float] | Array,
    window: int = 100,
) -> float | None:
    """How far below the `window`-day high we are. 0 => at breakout, -8 => 8% below."""
    c = _arr(closes)
    h = _arr(highs)
    if c.size < 2 or h.size < 2:
        return None
    w = h[-min(window, h.size) :]
    resistance = float(np.max(w))
    if resistance == 0:
        return None
    return float((c[-1] - resistance) / resistance * 100.0)


def breakdown_proximity_pct(
    closes: list[float] | Array,
    lows: list[float] | Array,
    window: int = 100,
) -> float | None:
    c = _arr(closes)
    l = _arr(lows)
    if c.size < 2 or l.size < 2:
        return None
    w = l[-min(window, l.size) :]
    support = float(np.min(w))
    if support == 0:
        return None
    return float((c[-1] - support) / support * 100.0)


def linreg_r2(values: list[float] | Array, window: int) -> float | None:
    """Trend quality: R^2 of a linear fit. High R^2 = orderly, low = choppy."""
    a = _arr(values)
    if a.size < window or window < 10:
        return None
    y = a[-window:]
    x = np.arange(window, dtype=float)
    slope, intercept = np.polyfit(x, y, 1)
    pred = slope * x + intercept
    ss_res = float(np.sum((y - pred) ** 2))
    ss_tot = float(np.sum((y - np.mean(y)) ** 2))
    if ss_tot == 0:
        return None
    return float(1.0 - ss_res / ss_tot)


def consecutive_up_days(values: list[float] | Array) -> int:
    a = _arr(values)
    count = 0
    for i in range(a.size - 1, 0, -1):
        if a[i] > a[i - 1]:
            count += 1
        else:
            break
    return count


def avg_daily_value(
    closes: list[float] | Array,
    volumes: list[float] | Array,
    window: int = 20,
    fx_rate: float = 1.0,
) -> float | None:
    """Average daily traded value, converted to USD via `fx_rate`. Liquidity gate."""
    c = _arr(closes)
    v = _arr(volumes)
    n = min(c.size, v.size, window)
    if n < 5:
        return None
    value = float(np.mean(c[-n:] * v[-n:]))
    return value * fx_rate
