import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://mernproject-gold-nine.vercel.app",
    process.env.CLIENT_URL
].filter(Boolean);

// CORS middleware
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(cookieParser());

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System");
});

// Public API testing route
app.get("/api/student", (req, res) => {
    res.status(200).json({
        message: "Student API Route"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is healthy and running"
    });
});

// Student API routes
app.use("/api/students", studentRouter);

// AI API routes
app.use("/api/ai", aiRouter);

// Global error handler
app.use(errorHandler);

export default app;