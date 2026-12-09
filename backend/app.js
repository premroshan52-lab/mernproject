import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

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