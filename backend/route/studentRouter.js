import express from "express";
import upload from "../middleware/uploadMiddleware.js";

import {
    registerStudent,
    loginStudent,
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudentById,
    deleteStudentById,
    getProfile,
    logoutStudent
} from "../controller/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/logout", logoutStudent);

// Profile
router.get("/profile", authMiddleware, getProfile);

// Admin testing route
router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin"
        });
    }
);

// Normal user testing route
router.get(
    "/user",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {
        res.json({
            message: "Welcome Normal User"
        });
    }
);

// Both admin and normal user
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "user"),
    getAllStudents
);

router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "user"),
    getStudentById
);

// Admin only
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    createStudent
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateStudentById
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudentById
);

export default router;