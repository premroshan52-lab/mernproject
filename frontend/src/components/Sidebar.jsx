import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import socket from "../services/socket";

const Sidebar = () => {

    const navigate = useNavigate();

    const logout = async () => {
        try {
            await axios.post(
                "http://localhost:5001/api/students/logout",
                {},
                { withCredentials: true }
            );

            socket.disconnect();

            navigate("/login", { replace: true });

        } catch (error) {
            console.error("Logout failed:", error.message);
        }
    };

    return (
        <div className="w-48 bg-gray-200 p-5 flex flex-col h-screen">

            <h2 className="font-bold">Menu</h2>

            <Link to="/dashboard" className="mt-3">Dashboard</Link>

            <Link to="/about" className="mt-3">About</Link>

            <Link to="/students" className="mt-3">Students</Link>

            <Link to="/settings" className="mt-3">Settings</Link>

            <Link to="/crash" className="mt-3">Crash Test</Link>

            <Link to="/register" className="mt-3">Register</Link>

            <Link to="/login" className="mt-3">Login</Link>

            <button
                onClick={logout}
                className="mt-5 bg-red-600 text-white p-2 rounded"
            >
                Logout
            </button>

        </div>
    );
};

export default Sidebar;