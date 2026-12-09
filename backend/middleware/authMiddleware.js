import jwt from "jsonwebtoken";
import Student from "../model/Student.js";

const authMiddleware = async (req, res, next) => {

    try {

        const token =
            req.cookies?.token ||
            (req.headers.authorization?.startsWith("Bearer ")
                ? req.headers.authorization.split(" ")[1]
                : null);

        if (!token) {
            return res.status(401).json({
                message: "Token not found. Please login"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const student = await Student.findById(decoded.id);

        if (!student) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = student;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token"
        });

    }
};

export default authMiddleware;