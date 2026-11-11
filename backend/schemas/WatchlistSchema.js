import { Schema } from "mongoose";

const WatchlistItemSchema = new Schema({
    symbol: {
        type: String,
        required: true,
    },
    name: {
        type: String,
    },
    exchange: {
        type: String,
        default: "NSE",
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
},{_id:false});

const WatchlistSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true,
    },
    items : {
        type : [WatchlistItemSchema],
        default : [],
    }
});

export { WatchlistSchema };