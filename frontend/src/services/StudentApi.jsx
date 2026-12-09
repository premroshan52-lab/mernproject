import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api/students`;

const api = axios.create({
    withCredentials: true
});

// Register student - Public
export const registerStudent = async (student) => {
    const response = await api.post(
        `${API_URL}/register`,
        student
    );

    return response.data;
};
// Login student - Public
export const loginStudent = async (data) => {
    const response = await api.post(`${API_URL}/login`, data);
    return response.data;
};

// Get all students - Admin and User
export const getAllStudents = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// Create student - Admin only
export const createStudent = async (student) => {
    const response = await api.post(API_URL, student);
    return response.data;
};

// Get student by ID - Admin and User
export const getStudentById = async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
};

// Update student - Admin only
export const updateStudentById = async (id, student) => {
    const response = await api.put(`${API_URL}/${id}`, student);
    return response.data;
};

// Delete student - Admin only
export const deleteStudentById = async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
};

// Get profile
export const getProfile = async () => {
    const response = await api.get(`${API_URL}/profile`);
    return response.data;
};

// Logout student
export const logoutStudent = async () => {
    const response = await api.post(`${API_URL}/logout`, {});
    return response.data;
};

// Admin testing
export const checkAdmin = async () => {
    const response = await api.get(`${API_URL}/admin`);
    return response.data;
};

// Normal user testing
export const checkUser = async () => {
    const response = await api.get(`${API_URL}/user`);
    return response.data;
};

export default api;