import { model } from "mongoose";
import { WalletSchema } from "../schemas/WalletsSchema.js";

const WalletsModel = new model("wallet", WalletSchema);
export { WalletsModel };