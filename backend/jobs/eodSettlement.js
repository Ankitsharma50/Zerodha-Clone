import cron from "node-cron";
import { HoldingsModel } from "../models/HoldingsModel.js";
import { PositionsModel } from "../models/PositionsModel.js";
import { OrdersModel } from "../models/OrdersModel.js";

const startEODSettlement = () => {
    cron.schedule("0 0 0 * * *", async () => {
        console.log("Starting Midnight Settlement Engine...");
        try {
            const cncBuys = await PositionsModel.find({ product: "CNC", qty: { $gt: 0 } });

            for (let position of cncBuys) {
                const existingHolding = await HoldingsModel.findOne({ name: position.name, user:position.user });

                if (existingHolding) {
                    const oldTotalValue = existingHolding.qty * existingHolding.avg;
                    const newTotalValue = position.qty * position.price;
                    const totalQty = existingHolding.qty + position.qty;
                    const newAvg = (oldTotalValue + newTotalValue) / totalQty;

                    await HoldingsModel.updateOne(
                        { name: position.name, user:position.user },
                        {
                            $set: {
                                qty: totalQty,
                                avg: newAvg
                            }
                        }
                    );
                } else {
                    const newHolding = new HoldingsModel({
                        user: position.user,
                        name: position.name,
                        qty: position.qty,
                        avg: position.avg,
                        price: position.price,
                        net: position.net,
                        day: position.day,
                    });
                    await newHolding.save();
                }
            }

            await PositionsModel.deleteMany({});
            await OrdersModel.deleteMany({});
            console.log("Midnight Settlement Complete. Positions table cleared.");
        } catch (err) {
            console.error("Critical Error in Settlement Engine:", err);
        }
    });
    console.log("Midnight Settlement Cron Job initialized.");
}

export { startEODSettlement };