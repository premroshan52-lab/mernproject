import express from "express";

import {
    chatAI,
    profileAI,
    analyzeStudents
} from "../controller/aiController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Both admin and normal user
router.post(
    "/chat",
    authMiddleware,
    roleMiddleware("admin", "user"),
    chatAI
);

// Both admin and normal user
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("admin", "user"),
    profileAI
);

// Admin only
router.post(
    "/analysis",
    authMiddleware,
    roleMiddleware("admin"),
    analyzeStudents
);

export default router;