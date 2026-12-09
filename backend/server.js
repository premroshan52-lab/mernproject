import "dotenv/config";

import app from "./app.js";
import { createServer } from "node:http";
import connectDB from "./config/db.js";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5001;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL ,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// JWT authentication middleware
io.use(socketAuth);

// Socket connection
io.on("connection", (socket) => {
    console.log("Authenticated user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start application
async function startServer() {
    try {
        await connectDB();

        server.listen(PORT,"0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Socket.IO authentication enabled");
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();