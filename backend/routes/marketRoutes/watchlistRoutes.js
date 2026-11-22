import express from "express";
import { WatchlistModel } from "../../models/WatchlistModel.js";
import { verifyToken } from "../../middlewares/AuthMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const userWatchlistData = await WatchlistModel.findOne({ user: userId });
        const watchlistItems = userWatchlistData ? userWatchlistData.items : [];
        console.log(watchlistItems);
        res.status(200).json({
            success: true,
            data: watchlistItems,
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch watchlist",
        })
    }
});

router.post("/", verifyToken, async (req, res) => {

    try {
        const userId = req.user.id;
        const { symbol, name, exchange } = req.body;
        const watchlist = await WatchlistModel.findOne({ user: userId });

        if (!watchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found"
            });
        }

        if (watchlist.items.length >= 50) {
            return res.status(400).json({
                success: false,
                message: "Watchlist limit reached (50)"
            });
        }

        if (watchlist.items.some(stock => stock.symbol === symbol)) {
            return res.status(400).json({
                success: false,
                message: "Stock is already present in watchlist"
            });
        }

        console.log(symbol, name, exchange)
        watchlist.items.push({ symbol, name, exchange });
        await watchlist.save();

        res.status(201).json({
            success: true,
            message: "Added to watchlist"
        });
    } catch (err) {
        console.error("Error in adding stock to watchlist.\n", err);
        res.status(500).json({
            success: false,
            message: "Internal server error while adding stock"
        });
    }
});

router.delete("/:symbol", verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const symbolToRemove = req.params.symbol;

        const updatedWatchlist = await WatchlistModel.findOneAndUpdate(
            { user: userId },
            { $pull: { items: { symbol: symbolToRemove } } },
            { new: true }
        );

        if (!updatedWatchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Stock removed from watchlist",
            data: updatedWatchlist
        });

    } catch (err) {
        console.error("Error removing stock from watchlist:\n", err);
        res.status(500).json({
            success: false,
            message: "Internal server error while removing stock"
        });
    }
});

export default router;