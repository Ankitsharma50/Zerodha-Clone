import express from "express";
import dotenv from "dotenv";
import mongoose, { mongo } from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import passport from "passport";
import LocalStrategy from "passport-local";
import jwt from "jsonwebtoken";
import YahooFinance from "yahoo-finance2";

import { HoldingsModel } from "./models/HoldingsModel.js";
import { OrdersModel } from "./models/OrdersModel.js";
import { PositionsModel } from "./models/PositionsModel.js";
import { UsersModel } from "./models/UsersModel.js";
import { WalletsModel } from "./models/WalletsModel.js";
import { WatchlistModel } from "./models/WatchlistModel.js";
import { defaultWatchlist } from "../dashboard/src/data/constants.js";
import { verifyToken } from "./middlewares/AuthMiddleware.js";
import { runEodSettlement, startEODSettlement } from "./jobs/eodSettlement.js";
import axiosInstance from "../dashboard/src/axiosInstance.js";
import { fundamentalsTimeSeries } from "yahoo-finance2/modules";

dotenv.config();
const PORT = process.env.PORT || 8080;
const dbUrl = process.env.MONGO_URL;
const yahooFinance = new YahooFinance();
const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(passport.initialize());

passport.use(new LocalStrategy(async (loginInput, password, done) => {
    try {
        // Search MongoDB for a user where EITHER the username OR the email matches
        const user = await UsersModel.findOne({
            $or: [{ username: loginInput }, { email: loginInput }]
        });

        if (!user) {
            return done(null, false, { message: 'Incorrect username or email.' });
        }

        // Call the static authenticate method using the exact username we found in the DB
        const authenticate = UsersModel.authenticate();
        const result = await authenticate(user.username, password);

        // result will contain an error object if the password doesn't match
        if (result.error) {
            return done(null, false, { message: 'Incorrect password.' });
        }

        // Success! Passes the authenticated user object down the line
        return done(null, result.user);

    } catch (err) {
        return done(err);
    }
}));

/* app.get("/setup/dummydata", async (req, res) => {
    console.log(typeof (holdings), typeof (positions));
    try {
        const result1 = await HoldingsModel.insertMany(holdings);
        const result2 = await PositionsModel.insertMany(positions);
        console.log(`Successfully inserted ${result1.length} records into the holdings!`);
        console.log(`Successfully inserted ${result2.length} records into the positions!`);
    } catch (error) {
        console.error("Bulk insertion failed:", error);
    }
    res.send("Okay");
});
*/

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

app.get("/allOrders", verifyToken, async (req, res) => {
    const userId = req.user.id;
    const ordersData = await OrdersModel.find({ user: userId });
    res.json(ordersData);
});

app.get("/wallet", verifyToken, async (req, res) => {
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

app.post("/wallet/add", verifyToken, async (req, res) => {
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

app.post("/wallet/withdraw", verifyToken, async (req, res) => {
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

app.post("/neworder/buy", verifyToken, async (req, res) => {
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

app.post("/neworder/sell", verifyToken, async (req, res) => {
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
        res.status(500).json({ success: false, message: "Failed to place sell order.", error: err.message });
    }
});

app.post("/signup", async (req, res) => {
    try {
        const { email, username, password } = req.body;
        const newUser = new UsersModel({
            email: email,
            username: username,
        });

        const registeredUser = await UsersModel.register(newUser, password);

        await new WalletsModel({ user: registeredUser._id }).save();
        await new WatchlistModel({
            user: registeredUser._id,
            items: defaultWatchlist
        }).save();

        res.status(200).json({
            success: true,
            message: "User registered successfully",
            user: registeredUser
        });
    } catch (err) {
        //Check for MongoDB duplicate key error (Email)
        if (err.code === 11000) {
            const field = Object.keys(err.keyValue)[0]; // Will be 'email' or 'username'
            return res.status(409).json({
                success: false,
                message: `An account with this ${field} already exists.`
            });
        }
        //Check for Passport's duplicate username error
        if (err.name === "UserExistsError") {
            return res.status(409).json({
                success: false,
                message: "An account with this username already exists."
            });
        }
        //Generic fallback error
        res.status(500).json({
            success: false,
            message: "Registration failed. Please try again.",
            error: err.message,
        });
    }
});

app.post("/login", passport.authenticate("local", { session: false }), (req, res) => {
    try {
        const token = jwt.sign(
            { id: req.user._id, username: req.user.username },
            process.env.TOKEN_SECRET,
            { expiresIn: "1d" }
        );
        console.log(token);
        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: { username: req.user.username, email: req.user.email }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: "Login failed", error: err.message });
    }
});

app.get("/api/quote/:symbol", async (req, res) => {
    try {
        const symbol = req.params.symbol;

        // Fetch the live quote from Yahoo Finance
        const quote = await yahooFinance.quote(symbol);

        res.status(200).json({
            success: true,
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            change: quote.regularMarketChange,
            changePercent: quote.regularMarketChangePercent,
            name: quote.longName || quote.shortName
        });
    } catch (err) {
        console.error("Error fetching stock data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data"
        });
    }
});

app.post("/api/quotes", async (req, res) => {
    try {
        // 1. Extract the array of symbols from the React request body
        const { symbols } = req.body;

        if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide an array of stock symbols."
            });
        }

        // 2. Fetch all quotes in a single, optimized batch request
        const quotes = await yahooFinance.quote(symbols);

        // 3. Clean up the Yahoo data to only send what your UI needs
        const formattedQuotes = quotes.map(quote => ({
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            change: quote.regularMarketChange,
            changePercent: quote.regularMarketChangePercent,
            name: quote.longName || quote.shortName,
            isDown: quote.regularMarketChange < 0 // Useful for assigning red/green CSS classes
        }));

        res.status(200).json({
            success: true,
            data: formattedQuotes
        });

    } catch (err) {
        console.error("Error fetching watchlist data:", err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch market data"
        });
    }
});

app.get("/search", verifyToken, async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.json({ success: true, data: [] });
        }

        // Applying the exact properties from the SearchOptions interface
        const searchOptions = {
            quotesCount: 8,              // Maximum number of quote results to return
            newsCount: 0,                // Maximum number of news results to return
            enableFuzzyQuery: false,     // Whether to enable fuzzy matching for search terms
            enableCb: false,             // Whether to enable Crunchbase results
            enableNavLinks: false,       // Whether to enable navigation links
            region: 'IN',                // Region code for search results
            lang: 'en-IN'                // Language code for search results
        };

        const data = await yahooFinance.search(query, searchOptions);

        const results = (data.quotes || [])
            .filter(q => q.symbol && (q.symbol.endsWith('.NS') || q.symbol.endsWith('.BO')))
            .map(q => {
                const cleanSymbol = q.symbol.replace('.NS', '').replace('.BO', '');
                return {
                    symbol: cleanSymbol,
                    name: q.shortname || q.longname || cleanSymbol,
                    exchange: q.symbol.endsWith('.NS') ? 'NSE' : 'BSE'
                };
            });

        res.status(200).json({ success: true, data: results });
    } catch (err) {
        console.error("Yahoo Search API error:", err);
        res.status(500).json({ success: false, message: "Search failed" });
    }
});

app.get("/api/watchlist", verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const userWatchlistData = await WatchlistModel.findOne({ user: userId });
        const watchlistItems = userWatchlistData ? userWatchlistData.items : [];
        console.log(watchlistItems);
        res.status(200).json({
            success: true,
            data: watchlistItems,
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch watchlist",
        })
    }
});

app.post("/api/watchlist", verifyToken, async (req, res) => {

    try {
        const userId = req.user.id;
        const { symbol, name, exchange } = req.body;
        const watchlist = await WatchlistModel.findOne({ user: userId });

        if (!watchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found"
            });
        }

        if (watchlist.items.length >= 50) {
            return res.status(400).json({
                success: false,
                message: "Watchlist limit reached (50)"
            });
        }

        if (watchlist.items.some(stock => stock.symbol === symbol)) {
            return res.status(400).json({
                success: false,
                message: "Stock is already present in watchlist"
            });
        }

        console.log(symbol, name, exchange)
        watchlist.items.push({ symbol, name, exchange });
        await watchlist.save();

        res.status(201).json({
            success: true,
            message: "Added to watchlist"
        });
    } catch (err) {
        console.error("Error in adding stock to watchlist.\n", err);
        res.status(500).json({
            success: false,
            message: "Internal server error while adding stock"
        });
    }
});

app.delete("/api/watchlist/:symbol", verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const symbolToRemove = req.params.symbol;

        const updatedWatchlist = await WatchlistModel.findOneAndUpdate(
            { user: userId },
            { $pull: { items: { symbol: symbolToRemove } } },
            { new: true }
        );

        if (!updatedWatchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Stock removed from watchlist",
            data: updatedWatchlist
        });

    } catch (err) {
        console.error("Error removing stock from watchlist:\n", err);
        res.status(500).json({
            success: false,
            message: "Internal server error while removing stock"
        });
    }
});

app.get("/api/historical/:symbol", async (req, res) => {
    try {
        const { symbol } = req.params;
        const { exchange } = req.query;

        /* 
            Determine the correct suffix. 
            If the symbol is ^NSEI or ^BSESN don't append any suffix 
            else use (.NS or .BO) according to the exchange 
        */
        const suffix = symbol.startsWith('^') ? "" : (exchange === "BSE" ? ".BO" : ".NS");
        const querySymbol = `${symbol}${suffix}`;

        // Calculate the start date (period1) - exactly 1 year ago
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        const period1 = oneYearAgo.toISOString().split('T')[0];
        const period2 = Date.now();

        // Fetch daily candles from Yahoo Finance
        const result = await yahooFinance.historical(querySymbol, {
            period1: period1,
            period2: period2,
            interval: '1d',
        });

        // Format data perfectly for lightweight-charts
        const formattedData = result.map((item) => ({
            // TradingView expects string dates 'YYYY-MM-DD' for daily charts
            time: item.date.toISOString().split('T')[0],
            open: item.open,
            high: item.high,
            low: item.low,
            close: item.close,
        }));

        res.status(200).json({
            success: true,
            data: formattedData,
        });
    } catch (err) {
        console.error("Error fetching historical data:\n", err);
        res.status(500).json({
            success: false,
            message: "Server error fetching chart data"
        });
    }
});

app.listen(PORT, () => {
    console.log("App is listening on port 8080");

    // Connect to the database
    mongoose.connect(dbUrl)
        .then(() => console.log("DB is successfully connected"))
        .catch((err) => console.log("MongoDB connection error: ", err));
    
    // Initialize the midnight settlement job only after DB is ready 
    runEodSettlement(); // Catch-up immediately if midnight was missed
    startEODSettlement(); // Schedule future midnight runs while awake
});


