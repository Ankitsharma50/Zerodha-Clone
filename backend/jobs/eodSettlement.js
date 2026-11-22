import cron from "node-cron";
import { HoldingsModel } from "../models/HoldingsModel.js";
import { PositionsModel } from "../models/PositionsModel.js";
import { WalletsModel } from "../models/WalletsModel.js";

const runEodSettlement = async () => {
    console.log("Checking for unsettled positions...");
    try {
        // Calculate midnight IST for today
        const todayStr = new Date().toLocaleDateString("en-CA", {
            timeZone: "Asia/Kolkata",
        });
        const startOfToday = new Date(`${todayStr}T00:00:00.000+05:30`);

        // Fetch only positions created before today (or legacy docs without createdAt)
        const stalePositions = await PositionsModel.find({
            $or: [
                { createdAt: { $lt: startOfToday } },
                { createdAt: { $exists: false } },
            ],
        });

        if (stalePositions.length === 0) {
            console.log("No stale positions to settle.");
            return;
        }

        const userWalletAdjustments = {};
        const settledIds = [];

        for (let position of stalePositions) {
            settledIds.push(position._id);
            const userId = position.user?.toString();
            if (!userId) continue;

            const qty = Number(position.qty) || 0;
            const avg = Number(position.avg) || 0;
            const currentPrice = Number(position.price) || avg;

            // MIS: Auto square-off (works for both long qty > 0 and short qty < 0)
            if (position.product === "MIS" && qty !== 0) {
                const settlementAmount = qty * currentPrice;
                userWalletAdjustments[userId] =
                    (userWalletAdjustments[userId] || 0) + settlementAmount;
            }

            // CNC Buy: Move to Holdings (no wallet change needed)
            if (position.product === "CNC" && qty > 0) {
                const existingHolding = await HoldingsModel.findOne({
                    name: position.name,
                    user: position.user,
                });

                if (existingHolding) {
                    const oldTotalValue = existingHolding.qty * existingHolding.avg;
                    const newTotalValue = qty * avg;
                    const totalQty = existingHolding.qty + qty;
                    const newAvg = (oldTotalValue + newTotalValue) / totalQty;

                    await HoldingsModel.updateOne(
                        { name: position.name, user: position.user },
                        { $set: { qty: totalQty, avg: newAvg } }
                    );
                } else {
                    const newHolding = new HoldingsModel({
                        user: position.user,
                        name: position.name,
                        qty,
                        avg,
                        price: currentPrice,
                        net: position.net,
                        day: position.day,
                    });
                    await newHolding.save();
                }
            }
        }

        // Apply net MIS settlement adjustments to each user's wallet
        for (const [userId, adjustment] of Object.entries(userWalletAdjustments)) {
            if (adjustment !== 0) {
                await WalletsModel.updateOne(
                    { user: userId },
                    { $inc: { balance: adjustment } }
                );
            }
        }

        // Delete only the positions that were actually settled
        await PositionsModel.deleteMany({ _id: { $in: settledIds } });
        console.log(`EOD Settlement Complete. Settled ${settledIds.length} position(s).`);
    } catch (err) {
        console.error("Critical Error in Settlement Engine:", err);
    }
};

const startEODSettlement = () => {
    cron.schedule("0 1 0 * * *", runEodSettlement, {
        timezone: "Asia/Kolkata",
    });
    console.log("Midnight Settlement Cron Job initialized.");
};

export { startEODSettlement, runEodSettlement };