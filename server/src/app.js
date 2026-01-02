require("dotenv").config();

const express = require("express");
const cors = require("cors");

// MongoDB connection
const connectDB = require("./config/database");

// Routes
const authRoutes = require("./routes/authRoutes");
const newsLetterRoutes = require("./routes/newsLetterRoutes");

// Middleware
const errorHandler = require("./middleware/errorHandler");

const app = express();

// -------------------- GLOBAL MIDDLEWARES --------------------
app.use(cors());
app.use(express.json());

// Optional static folder (future-proof)
app.use("/uploads", express.static("uploads"));

// -------------------- ROUTES --------------------
app.use("/api/auth", authRoutes);
app.use("/api/newsletters", newsLetterRoutes);

// Health check
app.get("/health", (req, res) => res.json({ ok: true }));

// Global error handler (must be last)
app.use(errorHandler);

// -------------------- SERVER + DB BOOT --------------------
const PORT = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB(); // MongoDB connection

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
