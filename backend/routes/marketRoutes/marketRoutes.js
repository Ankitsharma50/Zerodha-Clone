/* Aggregator file for market routes*/
import express from "express";
import watchlistRoutes from "./watchlistRoutes.js";
import historicalRoutes from "./historicalRoutes.js";
import quoteRoutes from "./quoteRoutes.js";

const router = express.Router();

router.use("/",quoteRoutes);
router.use("/watchlist",watchlistRoutes);
router.use("/historical",historicalRoutes);

export default router;