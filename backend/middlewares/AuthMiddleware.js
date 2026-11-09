import jwt, { decode } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const verifyToken = (req, res, next) => {
    //Check if the request has an Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Access denied. No valid token provided." });
    }

    //Extract the actual token (removes the "Bearer " prefix)
    const token = authHeader.split(" ")[1];

    try {
        //Verify the token using secret key from the .env file
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        
        //Attach the decoded user data (like their ID and username) to the request
        req.user = decoded;
        
        //Token is valid! Call next() to let the request reach the actual API route
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token." });
    }
};