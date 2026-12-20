import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import passport from "passport";

import { HoldingsModel } from "./models/HoldingsModel.js";
import { PositionsModel } from "./models/PositionsModel.js";
import { verifyToken } from "./middlewares/AuthMiddleware.js";
import { runEodSettlement, startEODSettlement } from "./jobs/eodSettlement.js";

import authRoutes from "./routes/authRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import marketRoutes from "./routes/marketRoutes/marketRoutes.js";
import searchRoute from "./routes/marketRoutes/searchRoute.js";

dotenv.config();
const PORT = process.env.PORT || 8080;
const dbUrl = process.env.MONGO_URL;
const app = express();

const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.DASHBOARD_URL,
    "http://localhost:5173",
    "http://localhost:5174",
]
    .filter(Boolean)
    .map((url) => url.trim().replace(/\/$/, ""));

const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests with no origin (curl, Postman, Render health checks)
        if (!origin) return callback(null, true);
        const normalizedOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(bodyParser.json());
app.use(cors(corsOptions));
app.use(passport.initialize());

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.get("/allHoldings", verifyToken, async (req, res) => {
    const userId = req.user.id;
    const holdingsData = await HoldingsModel.find({ user: userId });
    res.json(holdingsData);
});

app.get("/allPositions", verifyToken, async (req, res) => {
    const userId = req.user.id;
    const PositionsData = await PositionsModel.find({ user: userId });
    res.json(PositionsData);
});

app.use("/", authRoutes); // Authentication routes (/signup, /login)
app.use("/", orderRoutes); // Order management routes (/orders, /neworder/buy, /neworder/sell)
app.use("/", searchRoute); // Global stock search route (/search)
app.use("/wallet", walletRoutes); // Wallet management routes (/wallet, /wallet/add, /wallet/withdraw)
app.use("/api", marketRoutes); // Financial market routes (/api/quotes, /api/historical, /api/watchlist)

app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`);

    // Connect to the database
    mongoose.connect(dbUrl)
        .then(() => {
            console.log("DB is successfully connected");
            // Initialize the midnight settlement job only after DB is ready
            runEodSettlement(); // Catch-up immediately if midnight was missed
            startEODSettlement(); // Schedule future midnight runs while awake
        })
        .catch((err) => console.log("MongoDB connection error: ", err));
});