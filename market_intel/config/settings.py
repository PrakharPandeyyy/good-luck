"""Central configuration. Everything is driven by `.env`; nothing is hardcoded."""

from __future__ import annotations

import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parent.parent
load_dotenv(PROJECT_ROOT / ".env")


def _csv(name: str, default: str) -> list[str]:
    raw = os.getenv(name, default)
    return [part.strip() for part in raw.split(",") if part.strip()]


def _int(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, "") or default)
    except ValueError:
        return default


def _float(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, "") or default)
    except ValueError:
        return default


def _bool(name: str, default: bool) -> bool:
    raw = (os.getenv(name) or "").strip().lower()
    if not raw:
        return default
    return raw in {"1", "true", "yes", "on"}


def _str(name: str, default: str = "") -> str:
    return (os.getenv(name) or default).strip()


class Settings:
    """Flat, explicit settings object. Read once, passed everywhere."""

    def __init__(self) -> None:
        # ---- LLM ----------------------------------------------------------
        self.anthropic_api_key = _str("ANTHROPIC_API_KEY")
        self.model_fast = _str("MODEL_FAST", "claude-haiku-4-5")
        self.model_work = _str("MODEL_WORK", "claude-sonnet-5")
        self.model_deep = _str("MODEL_DEEP", "claude-opus-4-8")
        self.effort_work = _str("EFFORT_WORK", "high")
        self.effort_deep = _str("EFFORT_DEEP", "xhigh")
        self.llm_max_concurrency = _int("LLM_MAX_CONCURRENCY", 8)
        self.llm_max_retries = _int("LLM_MAX_RETRIES", 4)
        self.max_debate_rounds = _int("MAX_DEBATE_ROUNDS", 2)
        self.max_usd_per_run = _float("MAX_USD_PER_RUN", 12.0)

        # ---- provider chains ----------------------------------------------
        self.in_equity_provider_order = _csv(
            "IN_EQUITY_PROVIDER_ORDER",
            "kite,upstox,dhan,truedata,nsepython,yfinance",
        )
        self.intl_equity_provider_order = _csv(
            "INTL_EQUITY_PROVIDER_ORDER",
            "finnhub,polygon,fmp,alphavantage,yfinance",
        )
        self.crypto_provider_order = _csv(
            "CRYPTO_PROVIDER_ORDER", "ccxt,coingecko,messari"
        )
        self.search_provider_order = _csv(
            "SEARCH_PROVIDER_ORDER", "tavily,firecrawl,serper"
        )

        # ---- India --------------------------------------------------------
        self.kite_api_key = _str("KITE_API_KEY")
        self.kite_access_token = _str("KITE_ACCESS_TOKEN")
        self.upstox_access_token = _str("UPSTOX_ACCESS_TOKEN")
        self.dhan_client_id = _str("DHAN_CLIENT_ID")
        self.dhan_access_token = _str("DHAN_ACCESS_TOKEN")
        self.truedata_username = _str("TRUEDATA_USERNAME")
        self.truedata_password = _str("TRUEDATA_PASSWORD")
        self.truedata_bearer = _str("TRUEDATA_BEARER")

        # ---- International -------------------------------------------------
        self.finnhub_api_key = _str("FINNHUB_API_KEY")
        self.polygon_api_key = _str("POLYGON_API_KEY")
        self.fmp_api_key = _str("FMP_API_KEY")
        self.alphavantage_api_key = _str("ALPHAVANTAGE_API_KEY")

        # ---- Crypto --------------------------------------------------------
        self.ccxt_exchange = _str("CCXT_EXCHANGE", "binance")
        self.ccxt_api_key = _str("CCXT_API_KEY")
        self.ccxt_secret = _str("CCXT_SECRET")
        self.coingecko_api_key = _str("COINGECKO_API_KEY")
        self.messari_api_key = _str("MESSARI_API_KEY")

        # ---- Scraping ------------------------------------------------------
        self.tavily_api_key = _str("TAVILY_API_KEY")
        self.firecrawl_api_key = _str("FIRECRAWL_API_KEY")
        self.serper_api_key = _str("SERPER_API_KEY")
        self.scrape_lookback_hours = _int("SCRAPE_LOOKBACK_HOURS", 72)
        self.scrape_max_articles_per_asset = _int("SCRAPE_MAX_ARTICLES_PER_ASSET", 8)
        self.scrape_max_concurrency = _int("SCRAPE_MAX_CONCURRENCY", 12)
        self.scrape_timeout_seconds = _int("SCRAPE_TIMEOUT_SECONDS", 20)
        self.scrape_user_agent = _str(
            "SCRAPE_USER_AGENT", "market-intel-research/1.0"
        )
        self.scrape_respect_robots = _bool("SCRAPE_RESPECT_ROBOTS", True)

        # ---- Macro ---------------------------------------------------------
        self.fred_api_key = _str("FRED_API_KEY")

        # ---- Screening -----------------------------------------------------
        self.shortlist_size = _int("SHORTLIST_SIZE", 28)
        self.final_pick_count = _int("FINAL_PICK_COUNT", 10)
        self.min_rr_ratio = _float("MIN_RR_RATIO", 2.5)
        self.min_avg_daily_value_usd = _float("MIN_AVG_DAILY_VALUE_USD", 2_000_000)
        self.universe_profile = _str("UNIVERSE_PROFILE", "default")

        # ---- Storage -------------------------------------------------------
        self.db_path = self._resolve(_str("DB_PATH", "var/market_intel.sqlite3"))
        self.report_dir = self._resolve(_str("REPORT_DIR", "var/reports"))
        self.log_level = _str("LOG_LEVEL", "INFO").upper()
        self.run_session = _str("RUN_SESSION", "auto").lower()

        # ---- Notifications --------------------------------------------------
        self.slack_webhook_url = _str("SLACK_WEBHOOK_URL")
        self.telegram_bot_token = _str("TELEGRAM_BOT_TOKEN")
        self.telegram_chat_id = _str("TELEGRAM_CHAT_ID")

        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self.report_dir.mkdir(parents=True, exist_ok=True)

    @staticmethod
    def _resolve(value: str) -> Path:
        path = Path(value)
        return path if path.is_absolute() else PROJECT_ROOT / path

    # -- convenience ---------------------------------------------------------

    def configured_providers(self) -> dict[str, bool]:
        """Used by the run header so you can see what the run actually had."""
        return {
            "kite": bool(self.kite_api_key and self.kite_access_token),
            "upstox": bool(self.upstox_access_token),
            "dhan": bool(self.dhan_client_id and self.dhan_access_token),
            "truedata": bool(self.truedata_bearer or self.truedata_username),
            "finnhub": bool(self.finnhub_api_key),
            "polygon": bool(self.polygon_api_key),
            "fmp": bool(self.fmp_api_key),
            "alphavantage": bool(self.alphavantage_api_key),
            "ccxt": True,  # public endpoints need no key
            "coingecko": True,
            "messari": bool(self.messari_api_key),
            "tavily": bool(self.tavily_api_key),
            "firecrawl": bool(self.firecrawl_api_key),
            "serper": bool(self.serper_api_key),
            "fred": bool(self.fred_api_key),
        }

    def validate(self) -> list[str]:
        problems: list[str] = []
        if not self.anthropic_api_key:
            problems.append(
                "ANTHROPIC_API_KEY is not set. The agent network cannot run. "
                "(Market data and quant screening still work — use --screen-only.)"
            )
        if self.min_rr_ratio < 1:
            problems.append("MIN_RR_RATIO must be >= 1.")
        if self.shortlist_size < self.final_pick_count:
            problems.append("SHORTLIST_SIZE must be >= FINAL_PICK_COUNT.")
        return problems


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
