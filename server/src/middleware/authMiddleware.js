const jwt = require("jsonwebtoken");
const { User } = require("../models/User"); // Mongoose model

/**
 * Authenticate user using JWT
 */
const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(" ")[1];

        if (!token) {
            return res
                .status(401)
                .json({ message: "Access denied. No token provided." });
        }

        // Verify JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Fetch user from MongoDB
        const user = await User.findById(decoded.id).select("_id name email");

        if (!user) {
            return res
                .status(401)
                .json({ message: "Invalid or expired token" });
        }

        // Attach authenticated user to request
        req.user = {
            id: user._id,
            email: user.email,
            name: user.name
        };

        next();
    } catch (error) {
        console.error("Token verification failed:", error);
        return res.status(403).json({ message: "Invalid token", jwt: process.env.JWT_SECRET });
    }
};

module.exports = {
    authenticateToken
};
