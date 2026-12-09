import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

// Register
export const registerStudent = async (req, res, next) => {

    try {

        const { name, email, password, department, age } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All required fields must be filled"
            });
        }

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const existingUser = await Student.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            department,
            age,
            role: "user"
        });

        res.status(201).json({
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

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const student = await Student.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: student._id,
                role: student.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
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

        const students = await Student.find();

        logger.info("All students fetched")
        res.status(200).json(students);

    } catch (error) {
        next(error);
    }
logger.info("Student logged in",{
    studentId:Student._id,
    email:Student.email
})
};


// Get student by ID
export const getStudentById = async (req, res, next) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        next(error);
    }
};


// Create student - Admin only
export const createStudent = async (req, res, next) => {

    try {

        const { name, email, password, department, age } = req.body;

        if (!name || !email || typeof password !== "string" ||
            password.length < 8) {
            return res.status(400).json({
                message: "Valid name, email and password are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            department,
            age,
            role: "user"
        });

        const result = student.toObject();
        delete result.password;

        res.status(201).json({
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

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, email, department, age },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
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

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// Current logged-in user
export const getProfile = (req, res) => {

    res.status(200).json({
        message: "Profile accessed successfully",
        user: req.user
    });
};


// Logout
export const logoutStudent = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.status(200).json({
        message: "Logout successful!"
    });
};