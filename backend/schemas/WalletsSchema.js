import { Schema } from "mongoose";

const WalletSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        required: true,
        unique: true,
        ref: "user"
    },
    balance: {
        type: Number,
        default: 10000,
    }
});

export { WalletSchema };