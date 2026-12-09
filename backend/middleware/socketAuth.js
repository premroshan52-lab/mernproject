import jwt from "jsonwebtoken";
import { parse } from "cookie";

const socketAuth = (socket, next) => {
    try {
        console.log("Socket authentication started");

        const cookies = parse(
            socket.handshake.headers.cookie || ""
        );

        const token = cookies.token;

        if (!token) {
            console.log("Authentication required");
            return next(new Error("Authentication required"));
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        socket.user = decoded;

        console.log("Authentication successful");

        next();

    } catch (error) {
        console.log("Authentication failed:", error.message);

        return next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;