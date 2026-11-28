"""The deterministic pre-screener: thousands of assets -> Top 25-30 candidates.

This is the gate that keeps LLM cost bounded and keeps the agents honest: every
number an agent later argues about was computed here, in Python, from live bars.
"""

from __future__ import annotations

from core.models import (
    AssetClass,
    Candidate,
    CryptoMicro,
    Fundamentals,
    Horizon,
    PriceSeries,
)
from core.utils import clamp, get_logger
from quant import fundamentals as fund
from quant import horizons, indicators as ta

log = get_logger("quant.screener")

# Minimum history required to build a 252-day block. Below this the asset is
# scored on what exists but can never reach top conviction.
MIN_BARS_FULL = 260
MIN_BARS_USABLE = 60
MAX_STALENESS_DAYS = 6          # weekend + a holiday; beyond that the feed is dead

# Composite weights per asset class. Crypto leans technical because there is no
# income statement; equities blend in company health.
WEIGHTS: dict[AssetClass, dict[str, float]] = {
    AssetClass.IN_EQUITY: {
        "momentum_short": 0.18,
        "trend_medium": 0.22,
        "structure_long": 0.17,
        "rel_strength": 0.13,
        "health": 0.22,
        "liquidity": 0.08,
    },
    AssetClass.INTL_EQUITY: {
        "momentum_short": 0.18,
        "trend_medium": 0.22,
        "structure_long": 0.17,
        "rel_strength": 0.13,
        "health": 0.22,
        "liquidity": 0.08,
    },
    AssetClass.CRYPTO: {
        "momentum_short": 0.26,
        "trend_medium": 0.26,
        "structure_long": 0.20,
        "rel_strength": 0.16,
        "health": 0.00,
        "liquidity": 0.12,
    },
}


def build_candidate(
    series: PriceSeries,
    benchmark: PriceSeries | None,
    fundamentals: Fundamentals | None = None,
    crypto: CryptoMicro | None = None,
    fx_to_usd: float = 1.0,
    min_adv_usd: float = 0.0,
) -> Candidate | None:
    """Compute every horizon block and the composite score for one asset."""
    if len(series) < MIN_BARS_USABLE:
        log.debug("%s: only %d bars, skipping", series.asset.symbol, len(series))
        return None

    staleness = series.staleness_days()
    blocks = horizons.build_all(series, benchmark)

    adv = ta.avg_daily_value(series.closes, series.volumes, 20, fx_to_usd)

    candidate = Candidate(
        asset=series.asset,
        last_close=series.last_close,
        price_source=series.source,
        staleness_days=staleness,
        horizons=blocks,
        fundamentals=fundamentals or Fundamentals(),
        crypto=crypto,
        avg_daily_value=adv,
    )

    # ---- hard disqualifiers -------------------------------------------------
    if staleness > MAX_STALENESS_DAYS:
        candidate.hard_flags.append(
            f"STALE_DATA: last bar {series.last_date} is {staleness} days old "
            f"(source={series.source}) — every signal below is untrustworthy"
        )
    if len(series) < MIN_BARS_FULL:
        candidate.soft_flags.append(
            f"SHORT_HISTORY: {len(series)} bars (<{MIN_BARS_FULL}) — "
            f"252-day metrics are partial"
        )
    if adv is not None and min_adv_usd > 0 and adv < min_adv_usd:
        candidate.hard_flags.append(
            f"ILLIQUID: ADV ${adv:,.0f} < floor ${min_adv_usd:,.0f} — "
            f"slippage will eat the edge"
        )

    # ---- crypto microstructure flags ---------------------------------------
    if crypto is not None:
        if crypto.funding_annualised_pct is not None:
            if crypto.funding_annualised_pct > 50:
                candidate.soft_flags.append(
                    f"FUNDING_EUPHORIC: {crypto.funding_annualised_pct:.1f}% annualised "
                    f"— crowded long, long-squeeze risk"
                )
            elif crypto.funding_annualised_pct < -20:
                candidate.soft_flags.append(
                    f"FUNDING_NEGATIVE: {crypto.funding_annualised_pct:.1f}% annualised "
                    f"— shorts paying longs, squeeze fuel"
                )
        if crypto.spread_bps is not None and crypto.spread_bps > 25:
            candidate.soft_flags.append(
                f"WIDE_SPREAD: {crypto.spread_bps:.1f}bps — execution cost material"
            )

    # ---- health -------------------------------------------------------------
    health = fund.health_report(candidate)
    candidate.hard_flags.extend(health["hard_flags"])     # type: ignore[arg-type]
    candidate.soft_flags.extend(health["soft_flags"])     # type: ignore[arg-type]

    # ---- sub-scores ---------------------------------------------------------
    subs = _sub_scores(candidate, blocks, health, adv, min_adv_usd)
    candidate.sub_scores = subs
    candidate.composite_score = _composite(candidate.asset.asset_class, subs)
    candidate.sub_scores["horizon_alignment"] = horizons.alignment_score(blocks)
    return candidate


def _sub_scores(
    candidate: Candidate,
    blocks: dict[str, horizons.HorizonBlock],
    health: dict[str, object],
    adv: float | None,
    min_adv_usd: float,
) -> dict[str, float]:
    s = blocks[Horizon.SHORT.value].metrics
    m = blocks[Horizon.MEDIUM.value].metrics
    l = blocks[Horizon.LONG.value].metrics

    # --- short-term momentum ------------------------------------------------
    mom_parts: list[float] = []
    if s.get("return_10d_pct") is not None:
        mom_parts.append(_norm(s["return_10d_pct"], -8.0, 12.0))
    if s.get("ema10_slope_5d_pct") is not None:
        mom_parts.append(_norm(s["ema10_slope_5d_pct"], -4.0, 5.0))
    if s.get("volume_surge_ratio_10d") is not None:
        mom_parts.append(_norm(s["volume_surge_ratio_10d"], 0.6, 2.5))
    if s.get("rsi_14") is not None:
        # Reward 50-70 (trending), penalise >80 (blow-off) and <35 (broken).
        rsi = s["rsi_14"]
        mom_parts.append(
            1.0 - abs(rsi - 60.0) / 40.0 if 20 <= rsi <= 100 else 0.3
        )
    momentum_short = sum(mom_parts) / len(mom_parts) if mom_parts else 0.5

    # --- medium-term trend --------------------------------------------------
    trend_parts: list[float] = []
    if m.get("price_vs_sma100_pct") is not None:
        trend_parts.append(_norm(m["price_vs_sma100_pct"], -12.0, 18.0))
    if m.get("ma_alignment") is not None:
        trend_parts.append(1.0 if m["ma_alignment"] > 0 else 0.0)
    if m.get("trend_r2_100d") is not None:
        trend_parts.append(_norm(m["trend_r2_100d"], 0.1, 0.85))
    if m.get("breakout_proximity_100d_pct") is not None:
        # Closest to the breakout line scores highest; already-extended scores less.
        bp = m["breakout_proximity_100d_pct"]
        trend_parts.append(_norm(-abs(bp), -20.0, 0.0))
    trend_medium = sum(trend_parts) / len(trend_parts) if trend_parts else 0.5

    # --- long-term structure ------------------------------------------------
    struct_parts: list[float] = []
    if l.get("price_vs_sma200_pct") is not None:
        struct_parts.append(_norm(l["price_vs_sma200_pct"], -20.0, 30.0))
    if l.get("sharpe_1y") is not None:
        struct_parts.append(_norm(l["sharpe_1y"], -0.5, 2.2))
    if l.get("max_drawdown_1y_pct") is not None:
        struct_parts.append(_norm(l["max_drawdown_1y_pct"], -55.0, -10.0))
    if l.get("dist_from_52w_high_pct") is not None:
        struct_parts.append(_norm(l["dist_from_52w_high_pct"], -45.0, -1.0))
    structure_long = sum(struct_parts) / len(struct_parts) if struct_parts else 0.5

    # --- relative strength --------------------------------------------------
    rs_parts: list[float] = []
    if m.get("rel_strength_100d_pp") is not None:
        rs_parts.append(_norm(m["rel_strength_100d_pp"], -15.0, 25.0))
    if l.get("rel_strength_252d_pp") is not None:
        rs_parts.append(_norm(l["rel_strength_252d_pp"], -25.0, 40.0))
    rel_strength = sum(rs_parts) / len(rs_parts) if rs_parts else 0.5

    # --- health -------------------------------------------------------------
    composite_health = health.get("composite")
    health_score = float(composite_health) if composite_health is not None else 0.5

    # --- liquidity ----------------------------------------------------------
    if adv is None:
        liquidity = 0.5
    else:
        floor = max(min_adv_usd, 1_000_000.0)
        liquidity = _norm(_log10(adv), _log10(floor), _log10(floor * 300))

    return {
        "momentum_short": round(momentum_short, 4),
        "trend_medium": round(trend_medium, 4),
        "structure_long": round(structure_long, 4),
        "rel_strength": round(rel_strength, 4),
        "health": round(health_score, 4),
        "liquidity": round(liquidity, 4),
        "health_coverage": round(float(health.get("coverage") or 0.0), 4),
    }


def _composite(asset_class: AssetClass, subs: dict[str, float]) -> float:
    weights = WEIGHTS[asset_class]
    total = sum(subs.get(k, 0.5) * w for k, w in weights.items())
    denom = sum(weights.values()) or 1.0
    return round(total / denom * 100.0, 2)


def rank_and_shortlist(
    candidates: list[Candidate],
    shortlist_size: int,
    per_class_floor: int = 4,
) -> list[Candidate]:
    """Rank by composite, drop hard-flagged assets, keep every class represented.

    A pure global sort would hand the agents 28 US semiconductor names in a
    momentum tape. The per-class floor guarantees the CIO always has something
    to choose from in each of the three markets.
    """
    clean = [c for c in candidates if not c.hard_flags]
    dropped = len(candidates) - len(clean)
    if dropped:
        log.info("Dropped %d hard-flagged candidates (stale/illiquid/leverage)", dropped)

    clean.sort(key=lambda c: c.composite_score, reverse=True)

    selected: list[Candidate] = []
    seen: set[str] = set()

    # Pass 1: guarantee the floor per asset class.
    for asset_class in AssetClass:
        pool = [c for c in clean if c.asset.asset_class is asset_class]
        for cand in pool[:per_class_floor]:
            if cand.asset.key not in seen:
                selected.append(cand)
                seen.add(cand.asset.key)

    # Pass 2: fill remaining slots globally by score.
    for cand in clean:
        if len(selected) >= shortlist_size:
            break
        if cand.asset.key not in seen:
            selected.append(cand)
            seen.add(cand.asset.key)

    selected.sort(key=lambda c: c.composite_score, reverse=True)
    return selected[:shortlist_size]


def summarise_shortlist(shortlist: list[Candidate]) -> str:
    lines = [
        f"{'#':>3}  {'SYMBOL':<14} {'CLASS':<12} {'SCORE':>6} "
        f"{'10D%':>7} {'100D%':>7} {'RS100':>7} {'RSI':>5} {'ALIGN':>6}  FLAGS"
    ]
    for i, c in enumerate(shortlist, 1):
        lines.append(
            f"{i:>3}  {c.asset.symbol:<14} {c.asset.asset_class.value:<12} "
            f"{c.composite_score:>6.2f} "
            f"{_f(c.metric('10D', 'return_10d_pct')):>7} "
            f"{_f(c.metric('100D', 'return_100d_pct')):>7} "
            f"{_f(c.metric('100D', 'rel_strength_100d_pp')):>7} "
            f"{_f(c.metric('10D', 'rsi_14'), 0):>5} "
            f"{c.sub_scores.get('horizon_alignment', 0):>6.2f}  "
            f"{';'.join(f.split(':')[0] for f in c.soft_flags) or '-'}"
        )
    return "\n".join(lines)


# ---------------------------------------------------------------------------

def _norm(value: float, low: float, high: float) -> float:
    if high == low:
        return 0.5
    return clamp((value - low) / (high - low), 0.0, 1.0)


def _log10(value: float) -> float:
    import math
    return math.log10(max(value, 1.0))


def _f(value: float | None, digits: int = 1) -> str:
    return "n/a" if value is None else f"{value:.{digits}f}"
