import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginStudent } from "../services/StudentApi";
import { Button } from "@/components/ui/button";
import socket from "../services/socket";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
    socket.connect();
}, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await loginStudent({
                email: email.trim().toLowerCase(),
                password
            });

            console.log(response.message);

            navigate("/dashboard", { replace: true });

        } catch (error) {
            setMessage(
                error.response?.data?.message || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center mt-16 text-black">

            <h1 className="text-2xl font-bold mb-5">
                Student Login
            </h1>

            <form
                onSubmit={handleLogin}
                className="flex flex-col gap-4 w-80"
            >

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-3 rounded"
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-3 rounded"
                    required
                />

                <Button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </Button>

                <p className="text-red-600 text-center">
                    {message}
                </p>

            </form>
        </div>
    );
}

export default Login;