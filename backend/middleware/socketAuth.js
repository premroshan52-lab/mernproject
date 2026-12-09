import jwt from "jsonwebtoken";
import { parseCookie } from "cookie";

const socketAuth = (socket, next) => {
    try {

        const cookies = parseCookie(
            socket.handshake.headers.cookie || ""
        );

        const token = cookies.token;

        if (!token) {
            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        socket.user = decoded;

        next();

    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;