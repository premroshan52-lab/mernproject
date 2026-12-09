import { useState } from "react";
import { createStudent } from "../services/StudentApi.jsx";
import { Button } from "../components/ui/button";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Submit registration form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await createStudent(form);

            console.log("Student registered:", response);

            setMessage("Student registered successfully!");

            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });

        } catch (error) {
            console.error("Registration error:", error);

            setMessage(
                error.response?.data?.message || "Registration failed!"
            );
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-96">

                <h2 className="text-2xl font-bold text-center mb-6">
                    Student Registration
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />

                    <input
                        type="text"
                        name="department"
                        placeholder="Enter Department"
                        value={form.department}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Enter Age"
                        value={form.age}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />

                    <Button type="submit" className="w-full">
                        Register
                    </Button>

                </form>

                {message && (
                    <p className="text-center mt-4 text-green-600">
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
}

export default Register;