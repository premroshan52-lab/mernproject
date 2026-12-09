import React, { useState, useEffect } from "react";

import {
    getAllStudents,
    createStudent,
    getStudentById,
    updateStudentById,
    deleteStudentById
} from "../services/StudentApi";

function Students() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    const fetchStudents = async () => {
        try {
            const data = await getAllStudents();
            setStudents(data);
        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = {
                name: formData.name,
                email: formData.email,
                department: formData.department,
                age: Number(formData.age)
            };

            if (editId) {
                await updateStudentById(editId, studentData);
                setMessage("Student updated successfully");
            } else {
                await createStudent({
                    ...studentData,
                    password: formData.password
                });

                setMessage("Student registered successfully");
            }

            clearForm();
            await fetchStudents();

        } catch (error) {
            console.error(error.response?.data || error);
            setMessage(error.response?.data?.message || error.message);
        }
    };

    const handleEdit = async (id) => {
        try {
            const data = await getStudentById(id);

            setFormData({
                name: data.name,
                email: data.email,
                department: data.department || "",
                age: data.age,
                password: ""
            });

            setEditId(id);

        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteStudentById(id);

            if (editId === id) {
                clearForm();
            }

            setMessage("Student deleted successfully");
            await fetchStudents();

        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    const clearForm = () => {
        setFormData({
            name: "",
            email: "",
            department: "",
            age: "",
            password: ""
        });

        setEditId(null);
    };

    return (
        <div className="container p-5 text-black">

            <h1 className="text-2xl font-bold mb-5">
                Student Management System
            </h1>

            <h2 className="font-semibold">
                {editId ? "Update Student" : "Register Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border p-2 m-2 rounded"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border p-2 m-2 rounded"
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                    className="border p-2 m-2 rounded"
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="50"
                    className="border p-2 m-2 rounded"
                    required
                />

                {!editId && (
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="border p-2 m-2 rounded"
                        minLength={8}
                        required
                    />
                )}

                <br />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 m-2 rounded"
                >
                    {editId ? "Update Student" : "Register Student"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={clearForm}
                        className="bg-gray-500 text-white p-2 rounded"
                    >
                        Cancel
                    </button>
                )}

            </form>

            <p className="mt-3 font-medium">{message}</p>

            <h2 className="text-xl font-bold mt-5">
                Student List ({students.length})
            </h2>

            <table className="w-full border-collapse border mt-3">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Department</th>
                        <th className="border p-2">Age</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {students.map((student) => (
                        <tr key={student._id}>

                            <td className="border p-2">
                                {student.name}
                            </td>

                            <td className="border p-2">
                                {student.email}
                            </td>

                            <td className="border p-2">
                                {student.department}
                            </td>

                            <td className="border p-2">
                                {student.age}
                            </td>

                            <td className="border p-2">

                                <button
                                    onClick={() => handleEdit(student._id)}
                                    className="bg-green-600 text-white p-2 mr-2 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(student._id)}
                                    className="bg-red-600 text-white p-2 rounded"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Students;