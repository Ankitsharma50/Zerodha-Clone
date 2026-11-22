import express from "express";
import YahooFinance from "yahoo-finance2";

const router = express.Router();
const yahooFinance = new YahooFinance();

router.get("/:symbol", async (req, res) => {
    try {
        const { symbol } = req.params;
        const { exchange } = req.query;

        /* 
            Determine the correct suffix. 
            If the symbol is ^NSEI or ^BSESN don't append any suffix 
            else use (.NS or .BO) according to the exchange 
        */
        const suffix = symbol.startsWith('^') ? "" : (exchange === "BSE" ? ".BO" : ".NS");
        const querySymbol = `${symbol}${suffix}`;

        // Calculate the start date (period1) - exactly 1 year ago
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        const period1 = oneYearAgo.toISOString().split('T')[0];
        const period2 = Date.now();

        // Fetch daily candles from Yahoo Finance
        const result = await yahooFinance.historical(querySymbol, {
            period1: period1,
            period2: period2,
            interval: '1d',
        });

        // Format data perfectly for lightweight-charts
        const formattedData = result.map((item) => ({
            // TradingView expects string dates 'YYYY-MM-DD' for daily charts
            time: item.date.toISOString().split('T')[0],
            open: item.open,
            high: item.high,
            low: item.low,
            close: item.close,
        }));

        res.status(200).json({
            success: true,
            data: formattedData,
        });
    } catch (err) {
        console.error("Error fetching historical data:\n", err);
        res.status(500).json({
            success: false,
            message: "Server error fetching chart data"
        });
    }
});

export default router;