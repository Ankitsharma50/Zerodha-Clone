import express from "express";
import YahooFinance from "yahoo-finance2";

const router = express.Router();
const yahooFinance = new YahooFinance();

const quoteCache = new Map(); // SYMBOL -> { data, timestamp }
const CACHE_TTL_MS = 60 * 1000; // 60 seconds
const CRUMB_COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes
let crumbBlockedUntil = 0;

const isRateLimitOrCrumbError = (err) => {
    const msg = String(err?.message || "").toLowerCase();
    return msg.includes("429") || msg.includes("too many requests") || msg.includes("crumb");
};

const normalizeYahooQuote = (quote) => ({
    symbol: quote.symbol,
    price: quote.regularMarketPrice,
    change: quote.regularMarketChange,
    changePercent: quote.regularMarketChangePercent,
    name: quote.longName || quote.shortName || quote.symbol,
    isDown: quote.regularMarketChange < 0,
});

const fetchQuoteViaChart = async (symbol) => {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`;
    const response = await fetch(url, {
        headers: {
            "User-Agent": "Mozilla/5.0",
        },
        signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
        throw new Error(`Chart API failed (${response.status}) for ${symbol}`);
    }

    const payload = await response.json();
    const meta = payload?.chart?.result?.[0]?.meta;
    if (!meta || meta.regularMarketPrice == null) {
        throw new Error(`No chart quote data for ${symbol}`);
    }

    const price = Number(meta.regularMarketPrice);
    const prevClose = Number(meta.chartPreviousClose ?? meta.previousClose ?? price);
    const change = price - prevClose;
    const changePercent = prevClose !== 0 ? (change / prevClose) * 100 : 0;

    return {
        symbol: meta.symbol || symbol,
        price,
        change,
        changePercent,
        name: meta.longName || meta.shortName || meta.symbol || symbol,
        isDown: change < 0,
    };
};

const getQuotesWithFallback = async (symbols) => {
    const uniqueByKey = new Map();
    for (const rawSym of symbols) {
        if (typeof rawSym === "string" && rawSym.trim()) {
            const sym = rawSym.trim();
            const key = sym.toUpperCase();
            if (!uniqueByKey.has(key)) uniqueByKey.set(key, sym);
        }
    }

    const orderedSymbols = [...uniqueByKey.values()];
    const now = Date.now();
    const resultMap = new Map();
    const symbolsToFetch = [];

    // 1. Serve fresh entries straight from cache
    for (const sym of orderedSymbols) {
        const key = sym.toUpperCase();
        const cached = quoteCache.get(key);
        if (cached && now - cached.timestamp < CACHE_TTL_MS) {
            resultMap.set(key, cached.data);
        } else {
            symbolsToFetch.push(sym);
        }
    }

    // 2. Try yahoo-finance2 batch quote only when not in crumb cooldown
    if (symbolsToFetch.length > 0 && now >= crumbBlockedUntil) {
        try {
            const raw = await yahooFinance.quote(symbolsToFetch);
            const rawList = Array.isArray(raw) ? raw : raw ? [raw] : [];
            const fetchedAt = Date.now();

            for (const quote of rawList) {
                if (!quote?.symbol || quote.regularMarketPrice == null) continue;
                const formatted = normalizeYahooQuote(quote);
                const key = quote.symbol.toUpperCase();
                quoteCache.set(key, { data: formatted, timestamp: fetchedAt });
                resultMap.set(key, formatted);
            }
        } catch (err) {
            if (isRateLimitOrCrumbError(err)) {
                crumbBlockedUntil = Date.now() + CRUMB_COOLDOWN_MS;
                console.warn("Yahoo crumb rate-limited; falling back to v8 chart API for 10 min:", err.message);
            } else {
                console.warn("Yahoo quote() failed; falling back to v8 chart API:", err.message);
            }
        }
    }

    // 3. Fallback to crumb-free v8 chart endpoint for anything missing
    const remaining = symbolsToFetch.filter((sym) => !resultMap.has(sym.toUpperCase()));
    if (remaining.length > 0) {
        const settled = await Promise.allSettled(
            remaining.map((sym) => fetchQuoteViaChart(sym))
        );

        settled.forEach((entry, idx) => {
            const sym = remaining[idx];
            const key = sym.toUpperCase();

            if (entry.status === "fulfilled") {
                quoteCache.set(key, { data: entry.value, timestamp: Date.now() });
                resultMap.set(key, entry.value);
            } else {
                const stale = quoteCache.get(key);
                if (stale) {
                    resultMap.set(key, stale.data);
                }
                console.warn(`Chart fallback failed for ${sym}:`, entry.reason?.message || entry.reason);
            }
        });
    }

    return orderedSymbols
        .map((sym) => resultMap.get(sym.toUpperCase()))
        .filter(Boolean);
};

router.get("/quote/:symbol", async (req, res) => {
    try {
        const symbol = req.params.symbol;
        const [quote] = await getQuotesWithFallback([symbol]);

        if (!quote) {
            return res.status(502).json({
                success: false,
                message: "Failed to fetch market data",
            });
        }

        res.status(200).json({
            success: true,
            symbol: quote.symbol,
            price: quote.price,
            change: quote.change,
            changePercent: quote.changePercent,
            name: quote.name,
        });
    } catch (err) {
        console.error("Error fetching stock data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data",
        });
    }
});

router.post("/quotes", async (req, res) => {
    try {
        const { symbols } = req.body;

        if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide an array of stock symbols.",
            });
        }

        const cleanSymbols = symbols.filter((s) => typeof s === "string" && s.trim());
        if (cleanSymbols.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid stock symbols.",
            });
        }

        const formattedQuotes = await getQuotesWithFallback(cleanSymbols);

        res.status(200).json({
            success: true,
            data: formattedQuotes,
        });
    } catch (err) {
        console.error("Error fetching watchlist data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data",
        });
    }
});

export default router;