import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({ message: "Not authorized" });
        }

        // ✅ verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 🔥 IMPORTANT: fetch full user from DB
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        req.user = user; // ✅ now contains _id, email, etc.

        next();

    } catch (error) {
        console.error("AUTH ERROR:", error.message);
        res.status(401).json({ message: "Invalid token" });
    }
};