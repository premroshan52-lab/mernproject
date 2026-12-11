import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";


// Cookie configuration
const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/
    .test(process.env.CLIENT_URL || "");

const cookieOptions = {
    httpOnly: true,
    secure: !isLocal && process.env.NODE_ENV === "production",
    sameSite: isLocal ? "lax" : (
        process.env.NODE_ENV === "production" ? "none" : "lax"
    ),
    path: "/"
};


// Register
export const registerStudent = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password,
            department,
            age
        } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "All required fields must be filled"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await Student.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            department,
            age,
            role: "user"
        });

        logger.info("Student registered successfully", {
            studentId: student._id
        });

        return res.status(201).json({
            message: "Registration successful!",
            user: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        next(error);
    }
};


// Login
export const loginStudent = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const student = await Student.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        // Check student
        if (!student) {

            logger.warn("Login rejected: Student not found");

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Prevent bcrypt undefined error
        if (
            typeof student.password !== "string" ||
            !student.password
        ) {

            logger.error("Password hash missing", {
                studentId: student._id
            });

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {

            logger.warn("Login rejected: Invalid password");

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: student._id,
                role: student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
                algorithm: "HS256"
            }
        );

        // Store JWT in HttpOnly cookie
        res.cookie("token", token, {
            ...cookieOptions,
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("Student logged in successfully", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Login successful!",
            user: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        next(error);
    }
};


// Get all students
export const getAllStudents = async (req, res, next) => {

    try {

        const students = await Student.find()
            .select("-password");

        logger.info("All students fetched");

        return res.status(200).json(students);

    } catch (error) {
        next(error);
    }
};


// Get student by ID
export const getStudentById = async (req, res, next) => {

    try {

        const student = await Student.findById(
            req.params.id
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json(student);

    } catch (error) {
        next(error);
    }
};


// Create student - Admin only
export const createStudent = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password,
            department,
            age
        } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            password.length < 8
        ) {
            return res.status(400).json({
                message: "Valid name, email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await Student.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            department,
            age,
            role: "user"
        });

        const result = student.toObject();

        delete result.password;

        logger.info("Student created successfully", {
            studentId: student._id
        });

        return res.status(201).json({
            message: "Student created successfully",
            student: result
        });

    } catch (error) {
        next(error);
    }
};


// Update student - Admin only
export const updateStudentById = async (req, res, next) => {

    try {

        const { name, email, department, age } = req.body;

        const updates = {};

        if (name !== undefined) {
            updates.name = name;
        }

        if (email !== undefined) {

            if (typeof email !== "string" || !email.trim()) {
                return res.status(400).json({
                    message: "Invalid email"
                });
            }

            updates.email = email.trim().toLowerCase();
        }

        if (department !== undefined) {
            updates.department = department;
        }

        if (age !== undefined) {
            updates.age = age;
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student updated successfully", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        next(error);
    }
};


// Delete student - Admin only
export const deleteStudentById = async (req, res, next) => {

    try {

        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student deleted successfully", {
            studentId: student._id
        });

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// Current logged-in user
export const getProfile = (req, res) => {

    return res.status(200).json({
        message: "Profile accessed successfully",
        user: req.user
    });
};


// Logout
export const logoutStudent = (req, res) => {

    res.clearCookie("token", cookieOptions);

    logger.info("Student logged out successfully");

    return res.status(200).json({
        message: "Logout successful!"
    });
};