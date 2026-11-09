import { Schema } from "mongoose";

const HoldingsSchema = new Schema({
    user : {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "user",
    },
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
});

export { HoldingsSchema };