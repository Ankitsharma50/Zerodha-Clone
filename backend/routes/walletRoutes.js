import express from "express";
import { WalletsModel } from "../models/WalletsModel.js";
import { verifyToken } from "../middlewares/AuthMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const userWallet = await WalletsModel.findOne({ user: userId });

        if (!userWallet) {
            return res.status(404).json({ success: false, message: "Wallet not found" });
        }

        res.status(200).json({ success: true, balance: userWallet.balance });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to fetch wallet", error: err.message });
    }
});

router.post("/add", verifyToken, async (req, res) => {
    try {
        const amount = Number(req.body.amount);
        const userId = req.user.id;

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid amount",
            });
        }

        const userWallet = await WalletsModel.findOne({ user: userId });
        if (!userWallet) {
            return res.status(400).json({
                success: false,
                message: "Wallet not found",
            });
        }

        userWallet.balance += amount;
        await userWallet.save();

        res.status(200).json({
            success: true,
            message: `₹${amount.toLocaleString("en-IN")} added successfully`,
            balance: userWallet.balance,
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to add funds",
            error: err.message,
        })
    }

});

router.post("/withdraw", verifyToken, async (req, res) => {
    try {
        const amount = Number(req.body.amount);
        const userId = req.user.id;

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid amount",
            });
        }

        const userWallet = await WalletsModel.findOne({ user: userId });
        if (!userWallet) {
            return res.status(400).json({
                success: false,
                message: "Wallet not found",
            });
        }

        if (userWallet.balance < amount) {
            return res.status(400).json({
                success: false,
                message: `Insufficient balance. Available balance: ₹${userWallet.balance.toFixed(2)} `,
            })
        }

        userWallet.balance -= amount;
        await userWallet.save();

        res.status(200).json({
            success: true,
            message: `₹${amount.toLocaleString("en-IN")} withdrawn successfully`,
            balance: userWallet.balance,
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to withdraw funds",
            error: err.message,
        })
    }
});

export default router;
