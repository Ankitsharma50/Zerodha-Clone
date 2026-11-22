import express from "express";
import { OrdersModel } from "../models/OrdersModel.js";
import { PositionsModel } from "../models/PositionsModel.js";
import { HoldingsModel } from "../models/HoldingsModel.js";
import { WalletsModel } from "../models/WalletsModel.js";
import { verifyToken } from "../middlewares/AuthMiddleware.js";

const router = express.Router();

router.get("/allOrders", verifyToken, async (req, res) => {
    const userId = req.user.id;
    const ordersData = await OrdersModel.find({ user: userId });
    res.json(ordersData);
});

router.post("/neworder/buy", verifyToken, async (req, res) => {
    try {
        const data = req.body;
        const userId = req.user.id;

        const tradeValue = data.qty * data.price;
        const userWallet = await WalletsModel.findOne({ user: userId });

        if (!userWallet) {
            return res.status(404).json({ success: false, message: "Wallet not found." });
        }

        if (userWallet.balance < tradeValue) {
            return res.status(400).json({ success: false, message: `Insufficient funds.\nRequired: ₹${tradeValue.toFixed(2)}, Available: ₹${userWallet.balance.toFixed(2)}` })
        }

        userWallet.balance -= tradeValue;
        await userWallet.save();

        // Save history record
        const newOrder = new OrdersModel({
            user: userId,
            name: data.name,
            qty: data.qty,
            price: data.price,
            mode: data.mode,
            product: data.product,
            createdAt: new Date(),
        });
        const savedOrder = await newOrder.save();

        /*  
            Whether the order is MIS or CNC at first it is added to the positions and 
            after (T+1) days all the CNC positions will be transferred to the holdings tab, 
            this functionality is handled by eodSettlement.js file (cron-job logic) 
        */
        const existingPosition = await PositionsModel.findOne({ name: data.name, product: data.product, user: userId });
        if (existingPosition) {
            // Convert to strict numbers to prevent string concatenation bugs
            const incomingQty = Number(data.qty);
            const incomingPrice = Number(data.price);

            const oldTotalValue = existingPosition.qty * existingPosition.avg;
            const newTotalValue = incomingQty * incomingPrice;
            const newQty = existingPosition.qty + incomingQty;

            existingPosition.qty = newQty;

            // FIX: Prevent Divide by Zero (NaN) if position is squared off to 0
            if (newQty === 0) {
                existingPosition.avg = 0;
            } else {
                existingPosition.avg = (oldTotalValue + newTotalValue) / newQty;
            }

            existingPosition.price = incomingPrice;
            await existingPosition.save();
        } else {
            const newPosition = new PositionsModel({
                user: userId,
                product: data.product,
                name: data.name,
                qty: data.qty,
                avg: data.price,
                price: data.price,
                net: "+0.00%",
                day: "+0.00%",
                isLoss: false
            });
            await newPosition.save();
        }
        res.status(201).json({ success: true, message: "Buy order placed successfully.", data: savedOrder });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to place buy order.", error: err.message });
    }
});

router.post("/neworder/sell", verifyToken, async (req, res) => {
    try {
        const data = req.body;
        const userId = req.user.id;

        const userWallet = await WalletsModel.findOne({ user: userId });
        if (!userWallet) {
            return res.status(404).json({ success: false, message: "Wallet not found." });
        }

        // Route based on Product Type for validation and deduction
        if (data.product === "MIS") {
            const existingPosition = await PositionsModel.findOne({ name: data.name, product: "MIS", user: userId });

            if (!existingPosition) {
                // Short Selling: Creates a new row with negative quantity
                const newPosition = new PositionsModel({
                    user: userId,
                    product: "MIS",
                    name: data.name,
                    qty: -data.qty,
                    avg: data.price,
                    price: data.price,
                    net: "+0.00%",
                    day: "+0.00%",
                    isLoss: false
                });
                await newPosition.save();
            } else {
                existingPosition.qty -= data.qty;
                await existingPosition.save();
            }

        } else if (data.product === "CNC") {
            const existingHolding = await HoldingsModel.findOne({ name: data.name, user: userId });

            if (!existingHolding || existingHolding.qty < data.qty) {
                return res.status(400).json({ success: false, message: "Insufficient Holdings to place this sell order." });
            }

            existingHolding.qty -= data.qty;
            if (existingHolding.qty === 0) await HoldingsModel.deleteOne({ _id: existingHolding._id });
            else await existingHolding.save();

            // Create/Update a temporary record in Positions for today's visibility
            const existingTempPosition = await PositionsModel.findOne({
                user: userId,
                name: data.name,
                product: "CNC"
            });

            if (existingTempPosition) {
                existingTempPosition.qty -= data.qty;
                await existingTempPosition.save();
            } else {
                const tempPosition = new PositionsModel({
                    user: userId,
                    product: "CNC",
                    name: data.name,
                    qty: -data.qty, // Negative quantity shows as a Sell position
                    avg: data.price,
                    price: data.price,
                    net: "+0.00%",
                    day: "+0.00%",
                    isLoss: false
                });
                await tempPosition.save();
            }
        }

        const tradeValue = data.qty * data.price;
        userWallet.balance += tradeValue;
        await userWallet.save();

        // Save history record
        const newOrder = new OrdersModel({
            user: userId,
            name: data.name,
            qty: data.qty,
            price: data.price,
            mode: data.mode,
            product: data.product,
            createdAt: new Date(),
        });
        const savedOrder = await newOrder.save();

        res.status(201).json({ success: true, message: "Sell order placed successfully.", data: savedOrder });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Failed to place sell order.", error: err.message });
    }
});

export default router;