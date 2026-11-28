"""The tradable universe and the RSS/blog sources the scrapers crawl.

Edit `PROFILES` to widen or narrow coverage. The quant pre-screener is cheap, so
a few thousand symbols is fine — only the Top N survive into the LLM tier.
"""

from __future__ import annotations

from core.models import AssetClass, AssetRef

# ---------------------------------------------------------------------------
# Benchmarks used for relative-strength math, per asset class.
# ---------------------------------------------------------------------------
BENCHMARKS: dict[AssetClass, AssetRef] = {
    AssetClass.IN_EQUITY: AssetRef(
        symbol="^NSEI", name="Nifty 50", asset_class=AssetClass.IN_EQUITY,
        exchange="NSE", currency="INR", sector="Index",
    ),
    AssetClass.INTL_EQUITY: AssetRef(
        symbol="^GSPC", name="S&P 500", asset_class=AssetClass.INTL_EQUITY,
        exchange="INDEX", currency="USD", sector="Index",
    ),
    AssetClass.CRYPTO: AssetRef(
        symbol="BTC/USDT", name="Bitcoin", asset_class=AssetClass.CRYPTO,
        exchange="CRYPTO", currency="USD", sector="Crypto",
    ),
}


def _ind(symbol: str, name: str, sector: str) -> AssetRef:
    return AssetRef(
        symbol=symbol, name=name, asset_class=AssetClass.IN_EQUITY,
        exchange="NSE", currency="INR", sector=sector,
    )


def _us(symbol: str, name: str, sector: str) -> AssetRef:
    return AssetRef(
        symbol=symbol, name=name, asset_class=AssetClass.INTL_EQUITY,
        exchange="NASDAQ/NYSE", currency="USD", sector=sector,
    )


def _crypto(symbol: str, name: str, cg_id: str) -> AssetRef:
    return AssetRef(
        symbol=symbol, name=name, asset_class=AssetClass.CRYPTO,
        exchange="CRYPTO", currency="USD", sector="Crypto",
        provider_ids={"coingecko": cg_id},
    )


# ---------------------------------------------------------------------------
# India — NSE large/mid caps across sectors.
# ---------------------------------------------------------------------------
INDIA_DEFAULT = [
    _ind("RELIANCE", "Reliance Industries", "Energy/Conglomerate"),
    _ind("HDFCBANK", "HDFC Bank", "Banks"),
    _ind("ICICIBANK", "ICICI Bank", "Banks"),
    _ind("SBIN", "State Bank of India", "Banks"),
    _ind("AXISBANK", "Axis Bank", "Banks"),
    _ind("KOTAKBANK", "Kotak Mahindra Bank", "Banks"),
    _ind("BAJFINANCE", "Bajaj Finance", "NBFC"),
    _ind("TCS", "Tata Consultancy Services", "IT Services"),
    _ind("INFY", "Infosys", "IT Services"),
    _ind("HCLTECH", "HCL Technologies", "IT Services"),
    _ind("WIPRO", "Wipro", "IT Services"),
    _ind("TECHM", "Tech Mahindra", "IT Services"),
    _ind("PERSISTENT", "Persistent Systems", "IT Services"),
    _ind("LT", "Larsen & Toubro", "Capital Goods"),
    _ind("SIEMENS", "Siemens India", "Capital Goods"),
    _ind("ABB", "ABB India", "Capital Goods"),
    _ind("BHEL", "BHEL", "Capital Goods"),
    _ind("SUNPHARMA", "Sun Pharmaceutical", "Pharma"),
    _ind("CIPLA", "Cipla", "Pharma"),
    _ind("DRREDDY", "Dr Reddy's Labs", "Pharma"),
    _ind("DIVISLAB", "Divi's Laboratories", "Pharma"),
    _ind("LUPIN", "Lupin", "Pharma"),
    _ind("MARUTI", "Maruti Suzuki", "Auto"),
    _ind("TATAMOTORS", "Tata Motors", "Auto"),
    _ind("M&M", "Mahindra & Mahindra", "Auto"),
    _ind("BAJAJ-AUTO", "Bajaj Auto", "Auto"),
    _ind("EICHERMOT", "Eicher Motors", "Auto"),
    _ind("HINDUNILVR", "Hindustan Unilever", "FMCG"),
    _ind("ITC", "ITC", "FMCG"),
    _ind("NESTLEIND", "Nestle India", "FMCG"),
    _ind("BRITANNIA", "Britannia Industries", "FMCG"),
    _ind("TATASTEEL", "Tata Steel", "Metals"),
    _ind("JSWSTEEL", "JSW Steel", "Metals"),
    _ind("HINDALCO", "Hindalco Industries", "Metals"),
    _ind("VEDL", "Vedanta", "Metals"),
    _ind("COALINDIA", "Coal India", "Mining"),
    _ind("NTPC", "NTPC", "Power"),
    _ind("POWERGRID", "Power Grid Corp", "Power"),
    _ind("TATAPOWER", "Tata Power", "Power"),
    _ind("ADANIENT", "Adani Enterprises", "Conglomerate"),
    _ind("ADANIPORTS", "Adani Ports & SEZ", "Infrastructure"),
    _ind("ULTRACEMCO", "UltraTech Cement", "Cement"),
    _ind("GRASIM", "Grasim Industries", "Cement"),
    _ind("SHREECEM", "Shree Cement", "Cement"),
    _ind("ASIANPAINT", "Asian Paints", "Consumer Durables"),
    _ind("TITAN", "Titan Company", "Consumer Discretionary"),
    _ind("DMART", "Avenue Supermarts", "Retail"),
    _ind("TRENT", "Trent", "Retail"),
    _ind("ZOMATO", "Eternal (Zomato)", "Internet"),
    _ind("PAYTM", "One97 Communications", "Fintech"),
    _ind("POLICYBZR", "PB Fintech", "Fintech"),
    _ind("NAUKRI", "Info Edge", "Internet"),
    _ind("DIXON", "Dixon Technologies", "Electronics Mfg"),
    _ind("CGPOWER", "CG Power & Industrial", "Capital Goods"),
    _ind("HAL", "Hindustan Aeronautics", "Defence"),
    _ind("BEL", "Bharat Electronics", "Defence"),
    _ind("MAZDOCK", "Mazagon Dock", "Defence"),
    _ind("IRFC", "Indian Railway Finance", "Railways/NBFC"),
    _ind("RVNL", "Rail Vikas Nigam", "Railways"),
    _ind("BHARTIARTL", "Bharti Airtel", "Telecom"),
    _ind("DLF", "DLF", "Realty"),
    _ind("LODHA", "Macrotech Developers", "Realty"),
]

# ---------------------------------------------------------------------------
# International — US mega/large cap + a few global ADRs.
# ---------------------------------------------------------------------------
INTL_DEFAULT = [
    _us("AAPL", "Apple", "Consumer Tech"),
    _us("MSFT", "Microsoft", "Software"),
    _us("NVDA", "NVIDIA", "Semiconductors"),
    _us("AMD", "Advanced Micro Devices", "Semiconductors"),
    _us("AVGO", "Broadcom", "Semiconductors"),
    _us("TSM", "Taiwan Semiconductor", "Semiconductors"),
    _us("ASML", "ASML Holding", "Semi Equipment"),
    _us("MU", "Micron Technology", "Semiconductors"),
    _us("ARM", "Arm Holdings", "Semiconductors"),
    _us("QCOM", "Qualcomm", "Semiconductors"),
    _us("INTC", "Intel", "Semiconductors"),
    _us("GOOGL", "Alphabet", "Internet"),
    _us("META", "Meta Platforms", "Internet"),
    _us("AMZN", "Amazon", "E-commerce/Cloud"),
    _us("NFLX", "Netflix", "Media"),
    _us("TSLA", "Tesla", "Auto/EV"),
    _us("CRM", "Salesforce", "Software"),
    _us("ORCL", "Oracle", "Software"),
    _us("NOW", "ServiceNow", "Software"),
    _us("PLTR", "Palantir", "Software"),
    _us("SNOW", "Snowflake", "Software"),
    _us("ADBE", "Adobe", "Software"),
    _us("PANW", "Palo Alto Networks", "Cybersecurity"),
    _us("CRWD", "CrowdStrike", "Cybersecurity"),
    _us("JPM", "JPMorgan Chase", "Banks"),
    _us("BAC", "Bank of America", "Banks"),
    _us("GS", "Goldman Sachs", "Banks"),
    _us("V", "Visa", "Payments"),
    _us("MA", "Mastercard", "Payments"),
    _us("UNH", "UnitedHealth", "Healthcare"),
    _us("LLY", "Eli Lilly", "Pharma"),
    _us("NVO", "Novo Nordisk", "Pharma"),
    _us("PFE", "Pfizer", "Pharma"),
    _us("JNJ", "Johnson & Johnson", "Pharma"),
    _us("XOM", "Exxon Mobil", "Energy"),
    _us("CVX", "Chevron", "Energy"),
    _us("CAT", "Caterpillar", "Industrials"),
    _us("GE", "GE Aerospace", "Aerospace"),
    _us("BA", "Boeing", "Aerospace"),
    _us("LMT", "Lockheed Martin", "Defence"),
    _us("COST", "Costco", "Retail"),
    _us("WMT", "Walmart", "Retail"),
    _us("HD", "Home Depot", "Retail"),
    _us("KO", "Coca-Cola", "Staples"),
    _us("PG", "Procter & Gamble", "Staples"),
    _us("VST", "Vistra", "Power/AI Energy"),
    _us("CEG", "Constellation Energy", "Power/AI Energy"),
    _us("COIN", "Coinbase", "Crypto Equity"),
    _us("MSTR", "Strategy (MicroStrategy)", "Crypto Equity"),
    _us("HOOD", "Robinhood", "Brokerage"),
]

# ---------------------------------------------------------------------------
# Crypto — liquid majors + large-cap alts.
# ---------------------------------------------------------------------------
CRYPTO_DEFAULT = [
    _crypto("BTC/USDT", "Bitcoin", "bitcoin"),
    _crypto("ETH/USDT", "Ethereum", "ethereum"),
    _crypto("SOL/USDT", "Solana", "solana"),
    _crypto("BNB/USDT", "BNB", "binancecoin"),
    _crypto("XRP/USDT", "XRP", "ripple"),
    _crypto("ADA/USDT", "Cardano", "cardano"),
    _crypto("AVAX/USDT", "Avalanche", "avalanche-2"),
    _crypto("LINK/USDT", "Chainlink", "chainlink"),
    _crypto("DOT/USDT", "Polkadot", "polkadot"),
    _crypto("MATIC/USDT", "Polygon", "matic-network"),
    _crypto("TON/USDT", "Toncoin", "the-open-network"),
    _crypto("NEAR/USDT", "NEAR Protocol", "near"),
    _crypto("APT/USDT", "Aptos", "aptos"),
    _crypto("SUI/USDT", "Sui", "sui"),
    _crypto("ARB/USDT", "Arbitrum", "arbitrum"),
    _crypto("OP/USDT", "Optimism", "optimism"),
    _crypto("INJ/USDT", "Injective", "injective-protocol"),
    _crypto("TIA/USDT", "Celestia", "celestia"),
    _crypto("DOGE/USDT", "Dogecoin", "dogecoin"),
    _crypto("LTC/USDT", "Litecoin", "litecoin"),
    _crypto("UNI/USDT", "Uniswap", "uniswap"),
    _crypto("AAVE/USDT", "Aave", "aave"),
    _crypto("RNDR/USDT", "Render", "render-token"),
    _crypto("FET/USDT", "Artificial Superintelligence", "fetch-ai"),
]

PROFILES: dict[str, list[AssetRef]] = {
    "default": INDIA_DEFAULT + INTL_DEFAULT + CRYPTO_DEFAULT,
    "india_only": INDIA_DEFAULT,
    "intl_only": INTL_DEFAULT,
    "crypto_only": CRYPTO_DEFAULT,
    "smoke": INDIA_DEFAULT[:6] + INTL_DEFAULT[:6] + CRYPTO_DEFAULT[:4],
}


def load_universe(profile: str = "default") -> list[AssetRef]:
    if profile not in PROFILES:
        raise KeyError(
            f"Unknown universe profile {profile!r}. Available: {sorted(PROFILES)}"
        )
    return list(PROFILES[profile])


# ---------------------------------------------------------------------------
# RSS / blog sources crawled every run for fresh narrative.
# `scope` tags which asset classes a feed is relevant to.
# ---------------------------------------------------------------------------
RSS_SOURCES: list[dict[str, str]] = [
    # --- India -------------------------------------------------------------
    {"name": "Moneycontrol Markets", "scope": "IN_EQUITY",
     "url": "https://www.moneycontrol.com/rss/marketreports.xml"},
    {"name": "Moneycontrol Business", "scope": "IN_EQUITY",
     "url": "https://www.moneycontrol.com/rss/business.xml"},
    {"name": "Moneycontrol Results", "scope": "IN_EQUITY",
     "url": "https://www.moneycontrol.com/rss/results.xml"},
    {"name": "Economic Times Markets", "scope": "IN_EQUITY",
     "url": "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms"},
    {"name": "Economic Times Earnings", "scope": "IN_EQUITY",
     "url": "https://economictimes.indiatimes.com/markets/stocks/earnings/rssfeeds/2146842.cms"},
    {"name": "Business Standard Markets", "scope": "IN_EQUITY",
     "url": "https://www.business-standard.com/rss/markets-106.rss"},
    {"name": "Livemint Markets", "scope": "IN_EQUITY",
     "url": "https://www.livemint.com/rss/markets"},
    {"name": "NSE Corporate Announcements", "scope": "IN_EQUITY",
     "url": "https://nsearchives.nseindia.com/content/RSS/Online_announcements.xml"},
    # --- Global equities ----------------------------------------------------
    {"name": "Reuters Business", "scope": "INTL_EQUITY",
     "url": "https://news.google.com/rss/search?q=when:2d+site:reuters.com+markets"},
    {"name": "CNBC Markets", "scope": "INTL_EQUITY",
     "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss25&id=20910258"},
    {"name": "MarketWatch Top", "scope": "INTL_EQUITY",
     "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories"},
    {"name": "Seeking Alpha Market News", "scope": "INTL_EQUITY",
     "url": "https://seekingalpha.com/market_currents.xml"},
    {"name": "SEC EDGAR 8-K Filings", "scope": "INTL_EQUITY",
     "url": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&type=8-K&dateb=&owner=include&count=40&output=atom"},
    # --- Crypto -------------------------------------------------------------
    {"name": "CoinDesk", "scope": "CRYPTO",
     "url": "https://www.coindesk.com/arc/outboundfeeds/rss/"},
    {"name": "Cointelegraph", "scope": "CRYPTO",
     "url": "https://cointelegraph.com/rss"},
    {"name": "The Block", "scope": "CRYPTO",
     "url": "https://www.theblock.co/rss.xml"},
    {"name": "Ethereum Blog", "scope": "CRYPTO",
     "url": "https://blog.ethereum.org/en/feed.xml"},
    {"name": "Solana Blog", "scope": "CRYPTO",
     "url": "https://solana.com/news/rss.xml"},
    # --- Macro --------------------------------------------------------------
    {"name": "RBI Press Releases", "scope": "MACRO",
     "url": "https://www.rbi.org.in/Scripts/Rss.aspx?sec=4"},
    {"name": "Federal Reserve Press", "scope": "MACRO",
     "url": "https://www.federalreserve.gov/feeds/press_all.xml"},
    {"name": "IMF Blog", "scope": "MACRO",
     "url": "https://www.imf.org/en/Blogs/rss"},
]

# Official company / engineering / IR blogs — product-launch and roadmap signal
# that never shows up in a price feed.
COMPANY_BLOGS: dict[str, list[str]] = {
    "NVDA": ["https://blogs.nvidia.com/feed/"],
    "GOOGL": ["https://blog.google/rss/", "https://deepmind.google/blog/rss.xml"],
    "META": ["https://engineering.fb.com/feed/", "https://ai.meta.com/blog/rss/"],
    "MSFT": ["https://blogs.microsoft.com/feed/"],
    "AMZN": ["https://aws.amazon.com/blogs/aws/feed/"],
    "AAPL": ["https://www.apple.com/newsroom/rss-feed.rss"],
    "TSLA": ["https://www.tesla.com/blog/rss"],
    "NFLX": ["https://netflixtechblog.com/feed"],
    "CRM": ["https://www.salesforce.com/news/feed/"],
    "ORCL": ["https://blogs.oracle.com/feed"],
    "AMD": ["https://community.amd.com/t5/s/gxjq45096/rss/Category"],
    "COIN": ["https://blog.coinbase.com/feed"],
    "ZOMATO": ["https://blog.zomato.com/feed"],
    "PAYTM": ["https://paytm.com/blog/feed/"],
    "INFY": ["https://www.infosys.com/services/rss/all-services.xml"],
}

# Search query templates — `{name}` / `{symbol}` are substituted per asset.
SEARCH_TEMPLATES: dict[str, list[str]] = {
    "IN_EQUITY": [
        "{name} {symbol} NSE stock news results guidance",
        "{name} quarterly results management commentary order book",
        "{name} promoter pledge OR block deal OR FII stake change",
    ],
    "INTL_EQUITY": [
        "{name} {symbol} stock news earnings guidance",
        "{name} product launch OR partnership OR capacity announcement",
        "{name} insider selling OR SEC filing OR analyst downgrade",
    ],
    "CRYPTO": [
        "{name} {symbol} price analysis news",
        "{name} protocol upgrade OR unlock schedule OR mainnet",
        "{name} ETF flows OR exchange listing OR exploit",
    ],
    "MACRO": [
        "Nifty 50 FII DII flows outlook this week",
        "Federal Reserve rate expectations inflation print",
        "dollar index crude oil 10-year yield market impact",
    ],
}
