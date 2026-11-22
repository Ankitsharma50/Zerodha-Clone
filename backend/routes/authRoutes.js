import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import LocalStrategy from "passport-local";

import { UsersModel } from "../models/UsersModel.js";
import { WalletsModel } from "../models/WalletsModel.js";
import { WatchlistModel } from "../models/WatchlistModel.js";
import { defaultWatchlist } from "../../dashboard/src/data/constants.js";

const router = express.Router();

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

router.post("/signup", async (req, res) => {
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

router.post("/login", passport.authenticate("local", { session: false }), (req, res) => {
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

export default router;