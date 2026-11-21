import { Schema } from "mongoose";

const PositionsSchema = new Schema({
    user : {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "user",
    },
    product: String,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean,
},{timestamps: true});

export { PositionsSchema }
