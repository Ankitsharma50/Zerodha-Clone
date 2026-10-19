import express from "express";
import dotenv from "dotenv";
import mongoose, { mongo } from "mongoose";

dotenv.config();
const PORT = process.env.PORT || 8080;
const dbUrl = process.env.MONGO_URL;

const app = express();

app.listen(PORT, () => {
    console.log("App is listening on port 8080");
    mongoose.connect(dbUrl)
        .then(() => console.log("DB is successfully connected"))
        .catch((err) => console.log("MongoDB connection error: ", err));
});


