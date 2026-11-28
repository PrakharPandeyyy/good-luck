"""Domain objects shared by every layer. Plain dataclasses, JSON-serialisable."""

from __future__ import annotations

import dataclasses
import hashlib
from dataclasses import dataclass, field
from datetime import date, datetime, timezone
from enum import Enum
from typing import Any


class AssetClass(str, Enum):
    IN_EQUITY = "IN_EQUITY"
    INTL_EQUITY = "INTL_EQUITY"
    CRYPTO = "CRYPTO"


class Stance(str, Enum):
    STRONG_BULL = "STRONG_BULL"
    BULL = "BULL"
    NEUTRAL = "NEUTRAL"
    BEAR = "BEAR"
    STRONG_BEAR = "STRONG_BEAR"


class Severity(str, Enum):
    CRITICAL = "CRITICAL"   # thesis-breaking; unrebutted => candidate dropped
    MAJOR = "MAJOR"         # materially lowers conviction
    MINOR = "MINOR"         # noted, priced in


class Horizon(str, Enum):
    SHORT = "10D"
    MEDIUM = "100D"
    LONG = "252D"


@dataclass(frozen=True)
class AssetRef:
    symbol: str
    name: str
    asset_class: AssetClass
    exchange: str
    currency: str
    sector: str = "Unknown"
    # Per-provider identifiers (coingecko id, kite instrument token, ...)
    provider_ids: dict[str, str] = field(default_factory=dict, hash=False)

    @property
    def key(self) -> str:
        return f"{self.asset_class.value}:{self.symbol}"

    def __str__(self) -> str:  # pragma: no cover - cosmetic
        return f"{self.symbol} ({self.name})"


@dataclass
class Bar:
    d: date
    open: float
    high: float
    low: float
    close: float
    volume: float


@dataclass
class PriceSeries:
    asset: AssetRef
    bars: list[Bar]
    source: str = "unknown"
    fetched_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))

    def __len__(self) -> int:
        return len(self.bars)

    @property
    def closes(self) -> list[float]:
        return [b.close for b in self.bars]

    @property
    def highs(self) -> list[float]:
        return [b.high for b in self.bars]

    @property
    def lows(self) -> list[float]:
        return [b.low for b in self.bars]

    @property
    def volumes(self) -> list[float]:
        return [b.volume for b in self.bars]

    @property
    def last_close(self) -> float:
        return self.bars[-1].close if self.bars else float("nan")

    @property
    def last_date(self) -> date | None:
        return self.bars[-1].d if self.bars else None

    def staleness_days(self, as_of: date | None = None) -> int:
        """Trading-day staleness guard — a stale feed invalidates every signal."""
        if not self.bars:
            return 10_000
        ref = as_of or datetime.now(timezone.utc).date()
        return (ref - self.bars[-1].d).days


@dataclass
class HorizonBlock:
    """One timeframe's deterministic metrics. All values are exact, not inferred."""
    horizon: Horizon
    metrics: dict[str, float | None] = field(default_factory=dict)
    notes: list[str] = field(default_factory=list)


@dataclass
class Fundamentals:
    source: str = "unavailable"
    revenue_yoy_pct: float | None = None
    eps_yoy_pct: float | None = None
    revenue_ttm: float | None = None
    eps_ttm: float | None = None
    debt_to_equity: float | None = None
    roe_pct: float | None = None
    roce_pct: float | None = None
    operating_margin_pct: float | None = None
    fcf_ttm: float | None = None
    fcf_trend: str | None = None            # "improving" | "flat" | "deteriorating"
    pe: float | None = None
    pb: float | None = None
    market_cap: float | None = None
    insider_net_6m: float | None = None     # net shares bought(+)/sold(-)
    promoter_holding_pct: float | None = None
    promoter_holding_delta_pct: float | None = None
    next_earnings_date: str | None = None
    raw: dict[str, Any] = field(default_factory=dict)


@dataclass
class CryptoMicro:
    """Crypto-specific microstructure; None for equities."""
    funding_rate: float | None = None
    funding_annualised_pct: float | None = None
    open_interest_usd: float | None = None
    oi_change_24h_pct: float | None = None
    bid_depth_1pct_usd: float | None = None
    ask_depth_1pct_usd: float | None = None
    spread_bps: float | None = None
    source: str = "unavailable"


@dataclass
class FlowData:
    """India institutional flows (FII/DII) — the dominant short-term driver."""
    as_of: str | None = None
    fii_net_cr: float | None = None
    dii_net_cr: float | None = None
    source: str = "unavailable"


@dataclass
class Candidate:
    asset: AssetRef
    last_close: float
    price_source: str
    staleness_days: int
    horizons: dict[str, HorizonBlock] = field(default_factory=dict)
    fundamentals: Fundamentals = field(default_factory=Fundamentals)
    crypto: CryptoMicro | None = None
    composite_score: float = 0.0
    sub_scores: dict[str, float] = field(default_factory=dict)
    hard_flags: list[str] = field(default_factory=list)   # disqualifiers
    soft_flags: list[str] = field(default_factory=list)   # warnings
    avg_daily_value: float | None = None

    def metric(self, horizon: str, name: str) -> float | None:
        block = self.horizons.get(horizon)
        return block.metrics.get(name) if block else None


@dataclass
class Evidence:
    """A single scraped source. Everything an agent claims must cite one of these."""
    url: str
    title: str
    source: str
    published: str | None
    snippet: str
    scope: str = "ASSET"
    asset_key: str | None = None
    fetched_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )

    @property
    def eid(self) -> str:
        """Short stable id used as the citation token in agent output."""
        return "E" + hashlib.sha1(self.url.encode("utf-8")).hexdigest()[:8]


@dataclass
class MacroContext:
    as_of: str
    series: dict[str, Any] = field(default_factory=dict)
    benchmarks: dict[str, Any] = field(default_factory=dict)
    flows: FlowData = field(default_factory=FlowData)
    evidence: list[Evidence] = field(default_factory=list)


@dataclass
class PriorPick:
    """What we said last time — fed back so theses stay honest across runs."""
    run_id: str
    created_at: str
    symbol: str
    stance: str
    conviction: float
    entry_low: float | None
    entry_high: float | None
    stop: float | None
    target: float | None
    horizon: str
    price_then: float | None
    price_now: float | None = None
    pnl_pct: float | None = None
    status: str = "OPEN"


@dataclass
class Dossier:
    """The complete, closed evidence package handed to the agent network."""
    run_id: str
    generated_at: str
    candidate: Candidate
    evidence: list[Evidence] = field(default_factory=list)
    priors: list[PriorPick] = field(default_factory=list)

    @property
    def symbol(self) -> str:
        return self.candidate.asset.symbol


@dataclass
class Claim:
    text: str
    citations: list[str] = field(default_factory=list)   # eids or data paths
    confidence: float = 0.5


@dataclass
class Objection:
    text: str
    severity: Severity
    citations: list[str] = field(default_factory=list)
    status: str = "OPEN"          # OPEN | UPHELD | OVERTURNED | UNRESOLVED
    rebuttal: str | None = None
    judge_note: str | None = None


@dataclass
class Verdict:
    """One agent's output for one candidate in one round."""
    agent_id: str
    agent_title: str
    round_no: int
    symbol: str
    stance: Stance
    conviction: float                      # 0-10
    summary: str
    claims: list[Claim] = field(default_factory=list)
    objections: list[Objection] = field(default_factory=list)
    model: str = ""
    usd_cost: float = 0.0
    latency_ms: int = 0
    raw: dict[str, Any] = field(default_factory=dict)


@dataclass
class FinalPick:
    rank: int
    symbol: str
    name: str
    asset_class: str
    stance: str
    horizon: str
    conviction: float
    entry_low: float
    entry_high: float
    invalidation: float
    target_1: float
    target_2: float | None
    rr_ratio: float
    position_size_pct: float
    thesis: str
    key_numbers: list[str] = field(default_factory=list)
    catalysts: list[str] = field(default_factory=list)
    bear_risks: list[str] = field(default_factory=list)
    citations: list[str] = field(default_factory=list)
    survived_objections: int = 0
    notary_status: str = "PENDING"


@dataclass
class RunResult:
    run_id: str
    session: str
    started_at: str
    finished_at: str | None = None
    universe_size: int = 0
    shortlist: list[Candidate] = field(default_factory=list)
    dossiers: list[Dossier] = field(default_factory=list)
    verdicts: list[Verdict] = field(default_factory=list)
    picks: list[FinalPick] = field(default_factory=list)
    macro: MacroContext | None = None
    provider_health: dict[str, str] = field(default_factory=dict)
    total_usd_cost: float = 0.0
    notes: list[str] = field(default_factory=list)


def to_jsonable(obj: Any) -> Any:
    """Recursively convert dataclasses/enums/dates into JSON-safe primitives."""
    if dataclasses.is_dataclass(obj) and not isinstance(obj, type):
        return {k: to_jsonable(v) for k, v in dataclasses.asdict(obj).items()}
    if isinstance(obj, Enum):
        return obj.value
    if isinstance(obj, (datetime, date)):
        return obj.isoformat()
    if isinstance(obj, dict):
        return {str(k): to_jsonable(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple, set)):
        return [to_jsonable(v) for v in obj]
    if isinstance(obj, float):
        # SQLite/JSON choke on NaN/Inf; normalise to null.
        return obj if obj == obj and obj not in (float("inf"), float("-inf")) else None
    return obj
