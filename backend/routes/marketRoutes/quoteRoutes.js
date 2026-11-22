import express from "express";
import YahooFinance from "yahoo-finance2";

const router = express.Router();
const yahooFinance = new YahooFinance();

router.get("/quote/:symbol", async (req, res) => {
    try {
        const symbol = req.params.symbol;
        // Fetch the live quote from Yahoo Finance
        const quote = await yahooFinance.quote(symbol);

        res.status(200).json({
            success: true,
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            change: quote.regularMarketChange,
            changePercent: quote.regularMarketChangePercent,
            name: quote.longName || quote.shortName
        });
    } catch (err) {
        console.error("Error fetching stock data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data"
        });
    }
});

router.post("/quotes", async (req, res) => {
    try {
        // 1. Extract the array of symbols from the React request body
        const { symbols } = req.body;

        if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide an array of stock symbols."
            });
        }

        // 2. Fetch all quotes in a single, optimized batch request
        const quotes = await yahooFinance.quote(symbols);

        // 3. Clean up the Yahoo data to only send what your UI needs
        const formattedQuotes = quotes.map(quote => ({
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            change: quote.regularMarketChange,
            changePercent: quote.regularMarketChangePercent,
            name: quote.longName || quote.shortName,
            isDown: quote.regularMarketChange < 0 // Useful for assigning red/green CSS classes
        }));

        res.status(200).json({
            success: true,
            data: formattedQuotes
        });

    } catch (err) {
        console.error("Error fetching watchlist data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data"
        });
    }
});

export default router;