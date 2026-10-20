import express from "express";
import dotenv from "dotenv";
import mongoose, { mongo } from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";


import { HoldingsModel } from "./models/HoldingsModel.js";
import { OrdersModel } from "./models/OrdersModel.js";
import { PositionsModel } from "./models/PositionsModel.js";
import { holdings, positions } from "../dashboard/src/data/data.js";

dotenv.config();
const PORT = process.env.PORT || 8080;
const dbUrl = process.env.MONGO_URL;

const app = express();

app.use(bodyParser.json());
app.use(cors());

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

app.get("/allHoldings", async (req, res) => {
    const holdingsData = await HoldingsModel.find({});
    res.json(holdingsData);
});

app.get("/allPositions", async (req, res) => {
    const PositionsData = await PositionsModel.find({});
    res.json(PositionsData);
});

app.listen(PORT, () => {
    console.log("App is listening on port 8080");
    mongoose.connect(dbUrl)
        .then(() => console.log("DB is successfully connected"))
        .catch((err) => console.log("MongoDB connection error: ", err));
});


