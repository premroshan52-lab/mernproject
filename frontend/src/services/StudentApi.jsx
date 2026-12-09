import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// Get all students
export const getAllStudents = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// Register student
export const createStudent = async (student) => {
    const response = await api.post(API_URL, student, { withCredentials: true });
    return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
    const response = await api.get(`${API_URL}/${id}`, { withCredentials: true });
    return response.data;
};

// Update student
export const updateStudentById = async (id, student) => {
    const response = await api.put(`${API_URL}/${id}`, student, { withCredentials: true });
    return response.data;
};

// Delete student
export const deleteStudentById = async (id) => {
    const response = await api.delete(`${API_URL}/${id}`, { withCredentials: true });
    return response.data;
};

// Login student
export const loginStudent = async (data) => {
    const response = await api.post(`${API_URL}/login`, data, { withCredentials: true });
    return response.data;
};

// Get profile
export const getProfile = async () => {
    const response = await api.get(`${API_URL}/profile`, { withCredentials: true });
    return response.data;
};

// Logout student
export const logoutStudent = async () => {
    const response = await api.post(`${API_URL}/logout`, {}, { withCredentials: true });
    return response.data;
};