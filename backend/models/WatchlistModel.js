import { model } from "mongoose";
import { WatchlistSchema } from "../schemas/WatchlistSchema.js";

const WatchlistModel = new model("watchlist", WatchlistSchema);

export { WatchlistModel };