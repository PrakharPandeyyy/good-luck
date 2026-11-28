"""Deterministic company-health scoring from the fundamentals block.

Scores are 0..1 so they can be blended with technical sub-scores. Missing data
lowers confidence rather than silently scoring zero — a company we couldn't get
financials for is not the same as a company with bad financials.
"""

from __future__ import annotations

from core.models import AssetClass, Candidate, Fundamentals
from core.utils import clamp


def _band(value: float | None, low: float, high: float, invert: bool = False) -> float | None:
    """Linear 0..1 score between `low` and `high`."""
    if value is None:
        return None
    score = (value - low) / (high - low) if high != low else 0.0
    score = clamp(score, 0.0, 1.0)
    return 1.0 - score if invert else score


def growth_score(f: Fundamentals) -> tuple[float | None, list[str]]:
    parts: list[float] = []
    notes: list[str] = []

    rev = _band(f.revenue_yoy_pct, -5.0, 30.0)
    if rev is not None:
        parts.append(rev)
        notes.append(f"Revenue YoY {f.revenue_yoy_pct:.1f}%")

    eps = _band(f.eps_yoy_pct, -10.0, 40.0)
    if eps is not None:
        parts.append(eps)
        notes.append(f"EPS YoY {f.eps_yoy_pct:.1f}%")

    # Earnings growing faster than revenue = operating leverage.
    if f.revenue_yoy_pct is not None and f.eps_yoy_pct is not None:
        if f.eps_yoy_pct > f.revenue_yoy_pct + 5:
            parts.append(0.85)
            notes.append("EPS outgrowing revenue — operating leverage")
        elif f.eps_yoy_pct < f.revenue_yoy_pct - 10:
            parts.append(0.25)
            notes.append("EPS lagging revenue — margin compression")

    return (sum(parts) / len(parts) if parts else None), notes


def quality_score(f: Fundamentals) -> tuple[float | None, list[str]]:
    parts: list[float] = []
    notes: list[str] = []

    roe = _band(f.roe_pct, 5.0, 25.0)
    if roe is not None:
        parts.append(roe)
        notes.append(f"ROE {f.roe_pct:.1f}%")

    roce = _band(f.roce_pct, 8.0, 28.0)
    if roce is not None:
        parts.append(roce)
        notes.append(f"ROCE {f.roce_pct:.1f}%")

    margin = _band(f.operating_margin_pct, 2.0, 30.0)
    if margin is not None:
        parts.append(margin)
        notes.append(f"Operating margin {f.operating_margin_pct:.1f}%")

    if f.fcf_ttm is not None:
        if f.fcf_ttm > 0:
            parts.append(0.8)
            notes.append("Positive trailing free cash flow")
        else:
            parts.append(0.15)
            notes.append("NEGATIVE trailing free cash flow — cash burn")

    if f.fcf_trend == "improving":
        parts.append(0.85)
        notes.append("FCF trajectory improving")
    elif f.fcf_trend == "deteriorating":
        parts.append(0.2)
        notes.append("FCF trajectory deteriorating")

    return (sum(parts) / len(parts) if parts else None), notes


def balance_sheet_score(f: Fundamentals) -> tuple[float | None, list[str]]:
    parts: list[float] = []
    notes: list[str] = []

    de = _band(f.debt_to_equity, 0.2, 2.5, invert=True)
    if de is not None:
        parts.append(de)
        notes.append(f"Debt/Equity {f.debt_to_equity:.2f}")

    return (sum(parts) / len(parts) if parts else None), notes


def ownership_score(f: Fundamentals) -> tuple[float | None, list[str]]:
    """Insider/promoter behaviour — the highest-signal fundamental we can get cheaply."""
    parts: list[float] = []
    notes: list[str] = []

    if f.promoter_holding_delta_pct is not None:
        delta = f.promoter_holding_delta_pct
        if delta > 0.5:
            parts.append(0.9)
            notes.append(f"Promoter holding UP {delta:.2f}pp")
        elif delta < -1.0:
            parts.append(0.1)
            notes.append(f"Promoter holding DOWN {abs(delta):.2f}pp — red flag")
        else:
            parts.append(0.5)

    if f.insider_net_6m is not None:
        if f.insider_net_6m > 0:
            parts.append(0.85)
            notes.append("Net insider buying over 6 months")
        elif f.insider_net_6m < 0:
            parts.append(0.3)
            notes.append("Net insider selling over 6 months")

    return (sum(parts) / len(parts) if parts else None), notes


def health_report(candidate: Candidate) -> dict[str, object]:
    """Composite company-health view plus the hard/soft flags the agents must address."""
    f = candidate.fundamentals
    growth, g_notes = growth_score(f)
    quality, q_notes = quality_score(f)
    balance, b_notes = balance_sheet_score(f)
    ownership, o_notes = ownership_score(f)

    weights = {"growth": 0.30, "quality": 0.35, "balance_sheet": 0.20, "ownership": 0.15}
    scores = {
        "growth": growth,
        "quality": quality,
        "balance_sheet": balance,
        "ownership": ownership,
    }

    available = {k: v for k, v in scores.items() if v is not None}
    if available:
        total_w = sum(weights[k] for k in available)
        composite = sum(available[k] * weights[k] for k in available) / total_w
    else:
        composite = None

    coverage = len(available) / len(weights)

    hard: list[str] = []
    soft: list[str] = []

    # Crypto has no income statement; absent fundamentals are expected, not a flag.
    if candidate.asset.asset_class is not AssetClass.CRYPTO:
        if coverage < 0.25:
            soft.append(
                f"FUNDAMENTALS_SPARSE: only {int(coverage * 100)}% of health inputs "
                f"available from {f.source} — treat fundamental claims as unverified"
            )
        if f.debt_to_equity is not None and f.debt_to_equity > 3.0:
            hard.append(f"LEVERAGE_EXTREME: Debt/Equity {f.debt_to_equity:.2f} > 3.0")
        if f.fcf_ttm is not None and f.fcf_ttm < 0 and (f.roe_pct or 0) < 5:
            hard.append("CASH_BURN_LOW_RETURN: negative FCF with ROE < 5%")
        if f.eps_yoy_pct is not None and f.eps_yoy_pct < -30:
            soft.append(f"EPS_COLLAPSE: EPS YoY {f.eps_yoy_pct:.1f}%")
        if f.promoter_holding_delta_pct is not None and f.promoter_holding_delta_pct < -2:
            hard.append(
                f"PROMOTER_EXIT: holding down {abs(f.promoter_holding_delta_pct):.2f}pp"
            )
        if f.pe is not None and f.pe > 120:
            soft.append(f"VALUATION_EXTREME: P/E {f.pe:.0f}")

    return {
        "composite": composite,
        "coverage": coverage,
        "sub_scores": scores,
        "notes": g_notes + q_notes + b_notes + o_notes,
        "hard_flags": hard,
        "soft_flags": soft,
        "source": f.source,
    }
