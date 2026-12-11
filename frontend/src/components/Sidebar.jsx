import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import socket from "../services/socket";

const Sidebar = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const API_URL = (
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000"
    ).replace(/\/+$/, "");

    const logout = async () => {

        if (loading) return;

        setLoading(true);

        try {

            const response = await axios.post(
                `${API_URL}/api/students/logout`,
                {},
                {
                    withCredentials: true
                }
            );

            // Logout success message
            console.log(
                response.data.message || "Logout successful!"
            );

            // Disconnect Socket.IO
            socket.disconnect();

            // Redirect to login page
            navigate("/login", { replace: true });

        } catch (error) {

            console.error(
                "Logout failed:",
                error.response?.data?.message || error.message
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="w-48 bg-gray-200 p-5 flex flex-col h-screen">

            <h2 className="font-bold">Menu</h2>

            <Link to="/dashboard" className="mt-3">
                Dashboard
            </Link>

            <Link to="/about" className="mt-3">
                About
            </Link>

            <Link to="/students" className="mt-3">
                Students
            </Link>

            <Link to="/settings" className="mt-3">
                Settings
            </Link>

            <Link to="/crash" className="mt-3">
                Crash Test
            </Link>

            <Link to="/register" className="mt-3">
                Register
            </Link>

            <Link to="/login" className="mt-3">
                Login
            </Link>

            <button
                type="button"
                onClick={logout}
                disabled={loading}
                className="mt-5 bg-red-600 hover:bg-red-700
                text-white p-2 rounded transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? "Logging out..." : "Logout"}
            </button>

        </div>

    );
};

export default Sidebar;