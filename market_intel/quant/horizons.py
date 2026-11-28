"""Builds the three mandatory horizon blocks: 10-day, 100-day, 252-day."""

from __future__ import annotations

from core.models import Horizon, HorizonBlock, PriceSeries
from quant import indicators as ta

# Trading-day windows
SHORT_W = 10
MEDIUM_W = 100
LONG_W = 252


def short_horizon(series: PriceSeries) -> HorizonBlock:
    """10-day: swing & intraday momentum."""
    closes, highs, lows, vols = (
        series.closes, series.highs, series.lows, series.volumes
    )
    block = HorizonBlock(horizon=Horizon.SHORT)
    m = block.metrics

    m["return_10d_pct"] = ta.total_return_pct(closes, SHORT_W)
    m["return_5d_pct"] = ta.total_return_pct(closes, 5)
    m["return_1d_pct"] = ta.total_return_pct(closes, 1)
    m["ema10"] = ta.ema(closes, SHORT_W)
    m["ema10_slope_5d_pct"] = ta.ema_slope_pct(closes, SHORT_W, lookback=5)
    m["ema21"] = ta.ema(closes, 21)
    m["volume_surge_ratio_10d"] = ta.volume_surge_ratio(vols, SHORT_W)
    m["rsi_14"] = ta.rsi(closes, 14)
    m["atr_14"] = ta.atr(highs, lows, closes, 14)
    m["atr_14_pct"] = ta.atr_pct(highs, lows, closes, 14)
    m["consecutive_up_days"] = float(ta.consecutive_up_days(closes))
    m["price_vs_ema10_pct"] = _gap_pct(closes, m["ema10"])
    m["price_vs_ema21_pct"] = _gap_pct(closes, m["ema21"])

    rsi = m["rsi_14"]
    if rsi is not None:
        if rsi >= 75:
            block.notes.append(f"RSI(14)={rsi:.1f} — overbought, entry risk elevated")
        elif rsi <= 30:
            block.notes.append(f"RSI(14)={rsi:.1f} — oversold")
    surge = m["volume_surge_ratio_10d"]
    if surge is not None and surge >= 2.0:
        block.notes.append(
            f"Volume {surge:.2f}x the 10-day average — institutional footprint or news event"
        )
    if m["atr_14_pct"] is not None and m["atr_14_pct"] > 6:
        block.notes.append(
            f"ATR {m['atr_14_pct']:.1f}% of price — stops must be wide; size down"
        )
    return block


def medium_horizon(series: PriceSeries, benchmark: PriceSeries | None) -> HorizonBlock:
    """100-day: trend structure and relative strength."""
    closes, highs, lows = series.closes, series.highs, series.lows
    block = HorizonBlock(horizon=Horizon.MEDIUM)
    m = block.metrics

    m["return_100d_pct"] = ta.total_return_pct(closes, MEDIUM_W)
    m["sma100"] = ta.sma(closes, MEDIUM_W)
    m["ema100"] = ta.ema(closes, MEDIUM_W)
    m["sma50"] = ta.sma(closes, 50)
    m["ema100_slope_20d_pct"] = ta.ema_slope_pct(closes, MEDIUM_W, lookback=20)
    m["price_vs_sma100_pct"] = _gap_pct(closes, m["sma100"])
    m["sma50_vs_sma100_pct"] = _ratio_pct(m["sma50"], m["sma100"])
    m["breakout_proximity_100d_pct"] = ta.breakout_proximity_pct(closes, highs, MEDIUM_W)
    m["breakdown_proximity_100d_pct"] = ta.breakdown_proximity_pct(closes, lows, MEDIUM_W)
    m["trend_r2_100d"] = ta.linreg_r2(closes, MEDIUM_W)

    if benchmark is not None and len(benchmark) > MEDIUM_W:
        m["rel_strength_100d_pp"] = ta.relative_strength_pct(
            closes, benchmark.closes, MEDIUM_W
        )
        m["benchmark_return_100d_pct"] = ta.total_return_pct(
            benchmark.closes, MEDIUM_W
        )
    else:
        m["rel_strength_100d_pp"] = None
        m["benchmark_return_100d_pct"] = None

    # Golden/death cross state is the single most-cited medium-term structure fact.
    cross = m["sma50_vs_sma100_pct"]
    if cross is not None:
        m["ma_alignment"] = 1.0 if cross > 0 else -1.0
        block.notes.append(
            "50DMA above 100DMA (bullish alignment)" if cross > 0
            else "50DMA below 100DMA (bearish alignment)"
        )
    bp = m["breakout_proximity_100d_pct"]
    if bp is not None and -3.0 <= bp <= 0.5:
        block.notes.append(
            f"Within {abs(bp):.1f}% of the 100-day high — breakout watch"
        )
    rs = m["rel_strength_100d_pp"]
    if rs is not None and rs > 10:
        block.notes.append(f"Outperforming benchmark by {rs:.1f}pp over 100 days")
    elif rs is not None and rs < -10:
        block.notes.append(f"Underperforming benchmark by {abs(rs):.1f}pp over 100 days")
    return block


def long_horizon(series: PriceSeries, benchmark: PriceSeries | None) -> HorizonBlock:
    """252-day: macro structure, regime and risk-adjusted quality."""
    closes = series.closes
    block = HorizonBlock(horizon=Horizon.LONG)
    m = block.metrics

    m["return_252d_pct"] = ta.total_return_pct(closes, LONG_W)
    m["sma200"] = ta.sma(closes, 200)
    m["price_vs_sma200_pct"] = _gap_pct(closes, m["sma200"])
    m["dist_from_52w_high_pct"] = ta.distance_from_high_pct(closes, LONG_W)
    m["dist_from_52w_low_pct"] = ta.distance_from_low_pct(closes, LONG_W)
    m["sharpe_1y"] = ta.sharpe_ratio(closes[-(LONG_W + 1) :])
    m["sortino_1y"] = ta.sortino_ratio(closes[-(LONG_W + 1) :])
    m["max_drawdown_1y_pct"] = ta.max_drawdown_pct(closes[-(LONG_W + 1) :])
    m["annualised_vol_pct"] = ta.annualised_vol_pct(closes[-(LONG_W + 1) :])
    m["trend_r2_252d"] = ta.linreg_r2(closes, LONG_W)

    if benchmark is not None and len(benchmark) > LONG_W:
        m["rel_strength_252d_pp"] = ta.relative_strength_pct(
            closes, benchmark.closes, LONG_W
        )
        m["beta_1y"] = ta.beta_vs(closes, benchmark.closes, LONG_W)
    else:
        m["rel_strength_252d_pp"] = None
        m["beta_1y"] = None

    gap200 = m["price_vs_sma200_pct"]
    if gap200 is not None:
        m["regime"] = 1.0 if gap200 > 0 else -1.0
        block.notes.append(
            f"Price {abs(gap200):.1f}% {'above' if gap200 > 0 else 'below'} the 200DMA "
            f"— {'bull' if gap200 > 0 else 'bear'} regime"
        )
    dd = m["max_drawdown_1y_pct"]
    if dd is not None and dd < -40:
        block.notes.append(
            f"1-year max drawdown {dd:.1f}% — structurally damaged, demand a wider margin of safety"
        )
    sharpe = m["sharpe_1y"]
    if sharpe is not None and sharpe > 1.5:
        block.notes.append(f"1-year Sharpe {sharpe:.2f} — high-quality risk-adjusted trend")
    return block


def build_all(
    series: PriceSeries, benchmark: PriceSeries | None
) -> dict[str, HorizonBlock]:
    return {
        Horizon.SHORT.value: short_horizon(series),
        Horizon.MEDIUM.value: medium_horizon(series, benchmark),
        Horizon.LONG.value: long_horizon(series, benchmark),
    }


def alignment_score(blocks: dict[str, HorizonBlock]) -> float:
    """How much the three timeframes agree. -1 (fully bearish) .. +1 (fully bullish).

    This is the number the Technical Structure Analyst is asked to defend, so it
    must be computed here rather than eyeballed by the model.
    """
    votes: list[float] = []

    s = blocks.get(Horizon.SHORT.value)
    if s:
        r10 = s.metrics.get("return_10d_pct")
        slope = s.metrics.get("ema10_slope_5d_pct")
        if r10 is not None:
            votes.append(1.0 if r10 > 0 else -1.0)
        if slope is not None:
            votes.append(1.0 if slope > 0 else -1.0)

    m = blocks.get(Horizon.MEDIUM.value)
    if m:
        for key in ("price_vs_sma100_pct", "ma_alignment", "rel_strength_100d_pp"):
            val = m.metrics.get(key)
            if val is not None:
                votes.append(1.0 if val > 0 else -1.0)

    l = blocks.get(Horizon.LONG.value)
    if l:
        for key in ("price_vs_sma200_pct", "rel_strength_252d_pp"):
            val = l.metrics.get(key)
            if val is not None:
                votes.append(1.0 if val > 0 else -1.0)

    if not votes:
        return 0.0
    return sum(votes) / len(votes)


# ---------------------------------------------------------------------------

def _gap_pct(closes: list[float], level: float | None) -> float | None:
    if not closes or level in (None, 0):
        return None
    return (closes[-1] - level) / abs(level) * 100.0


def _ratio_pct(fast: float | None, slow: float | None) -> float | None:
    if fast is None or not slow:
        return None
    return (fast - slow) / abs(slow) * 100.0
