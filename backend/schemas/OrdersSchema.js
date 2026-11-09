import { Schema } from "mongoose";

const OrdersSchema = new Schema({
    user : {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "user",
    },
    name: String,
    qty: Number,
    price: Number,
    mode: String,
    product: String, 
    createdAt: { type: Date },
});

export { OrdersSchema };