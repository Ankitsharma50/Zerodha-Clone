import express from "express";
import YahooFinance from "yahoo-finance2";
import { verifyToken } from "../../middlewares/AuthMiddleware.js";

const router = express.Router();
const yahooFinance = new YahooFinance();

router.get("/search", verifyToken, async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.json({ success: true, data: [] });
        }

        // Applying the exact properties from the SearchOptions interface
        const searchOptions = {
            quotesCount: 8,              // Maximum number of quote results to return
            newsCount: 0,                // Maximum number of news results to return
            enableFuzzyQuery: false,     // Whether to enable fuzzy matching for search terms
            enableCb: false,             // Whether to enable Crunchbase results
            enableNavLinks: false,       // Whether to enable navigation links
            region: 'IN',                // Region code for search results
            lang: 'en-IN'                // Language code for search results
        };

        const data = await yahooFinance.search(query, searchOptions);

        const results = (data.quotes || [])
            .filter(q => q.symbol && (q.symbol.endsWith('.NS') || q.symbol.endsWith('.BO')))
            .map(q => {
                const cleanSymbol = q.symbol.replace('.NS', '').replace('.BO', '');
                return {
                    symbol: cleanSymbol,
                    name: q.shortname || q.longname || cleanSymbol,
                    exchange: q.symbol.endsWith('.NS') ? 'NSE' : 'BSE'
                };
            });

        res.status(200).json({ success: true, data: results });
    } catch (err) {
        console.error("Yahoo Search API error:", err);
        res.status(500).json({ success: false, message: "Search failed" });
    }
});

export default router;