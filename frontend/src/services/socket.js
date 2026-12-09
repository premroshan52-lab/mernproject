import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL, {
    withCredentials: true,
    autoConnect: false,
    transports: ["websocket"]
});

socket.on("connect_error", (error) => {
    console.error(error.message);
});

export default socket;