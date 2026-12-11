
import "dotenv/config";
import mongoose from "mongoose";
import request from "supertest";
import connectDB from "../config/db.js";
import app from "../app.js";

const agent = request.agent(app);

let studentId;

const testStudent = {
    name: "CRUD Test Student",
    email: `test-${Date.now()}@gmail.com`,
    department: "CSE",
    age: 20,
    password: "testpassword"
};


// ==========================================
// CONNECT MONGODB AND LOGIN AS ADMIN
// ==========================================

beforeAll(async () => {

    // Validate environment variables
    if (!process.env.TEST_EMAIL) {
        throw new Error("TEST_EMAIL is missing in environment variables");
    }

    if (!process.env.TEST_PASSWORD) {
        throw new Error("TEST_PASSWORD is missing in environment variables");
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing in environment variables");
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing in environment variables");
    }

    // Connect MongoDB
    await connectDB();

    console.log("MongoDB Connected Successfully");
    console.log("Database Name:", mongoose.connection.name);

    // Login as admin
    const login = await agent
        .post("/api/students/login")
        .send({
            email: process.env.TEST_EMAIL,
            password: process.env.TEST_PASSWORD
        });

    console.log("Login Status:", login.status);
    console.log("Login Message:", login.body.message);

    if (login.status !== 200) {
        throw new Error(
            `Admin login failed: ${login.body.message || login.status}`
        );
    }

    expect(login.status).toBe(200);

    console.log("Login Successful");

    // Verify authenticated profile
    const profile = await agent
        .get("/api/students/profile");

    console.log("Profile Status:", profile.status);

    expect(profile.status).toBe(200);
    expect(profile.body.user).toBeDefined();
    expect(profile.body.user.role).toBe("admin");

    console.log("User Role:", profile.body.user.role);
    console.log("Admin Authentication Successful");

}, 60000);


// ==========================================
// CLEANUP AND DISCONNECT MONGODB
// ==========================================

afterAll(async () => {

    try {

        // Remove leftover test student if a test fails
        if (mongoose.connection.readyState === 1) {

            await mongoose.connection
                .collection("students")
                .deleteOne({
                    email: testStudent.email
                });

            console.log("Test Data Cleaned Successfully");

        }

    } finally {

        await mongoose.disconnect();

        console.log("MongoDB Disconnected");

    }

}, 30000);


// ==========================================
// BASIC API TESTING
// ==========================================

describe("Student API Testing", () => {

    // 1. PUBLIC API

    test("Public API should return 200", async () => {

        const res = await request(app)
            .get("/api/student");

        console.log("Public API Status:", res.status);

        expect(res.status).toBe(200);

        expect(res.body.message)
            .toBe("Student API Route");

        console.log("Public API Working Successfully");

    });


    // 2. UNAUTHORIZED ACCESS

    test("Without login should return 401", async () => {

        const res = await request(app)
            .get("/api/students");

        console.log("Unauthorized Status:", res.status);

        expect(res.status).toBe(401);

        console.log("Unauthorized Access Blocked Successfully");

    });

});


// ==========================================
// CRUD OPERATIONS
// ==========================================

describe("CRUD Testing", () => {


    // ======================================
    // 1. POST - CREATE STUDENT
    // ======================================

    test("POST - Add Student", async () => {

        const res = await agent
            .post("/api/students")
            .send(testStudent);

        console.log("POST Status:", res.status);
        console.log("POST Message:", res.body.message);

        expect(res.status).toBe(201);

        expect(res.body.student).toBeDefined();

        studentId = res.body.student._id;

        expect(studentId).toBeDefined();

        // Verify created student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({
                email: testStudent.email
            });

        expect(student).not.toBeNull();

        expect(student.name).toBe(testStudent.name);
        expect(student.email).toBe(testStudent.email);
        expect(student.department).toBe(testStudent.department);
        expect(student.age).toBe(testStudent.age);

        console.log("Student Created Successfully");
        console.log("Student ID:", studentId);

    }, 30000);


    // ======================================
    // 2. GET - READ ALL STUDENTS
    // ======================================

    test("GET - All Students", async () => {

        const res = await agent
            .get("/api/students");

        console.log("GET Status:", res.status);

        expect(res.status).toBe(200);

        expect(Array.isArray(res.body)).toBe(true);

        console.log("All Students Retrieved Successfully");
        console.log("Total Students:", res.body.length);

    }, 30000);


    // ======================================
    // 3. GET - READ STUDENT BY ID
    // ======================================

    test("GET - Student By ID", async () => {

        expect(studentId).toBeDefined();

        const res = await agent
            .get(`/api/students/${studentId}`);

        console.log("GET By ID Status:", res.status);

        expect(res.status).toBe(200);

        console.log("Student Retrieved Successfully");

    }, 30000);


    // ======================================
    // 4. PUT - UPDATE STUDENT
    // ======================================

    test("PUT - Update Student", async () => {

        expect(studentId).toBeDefined();

        const updatedStudent = {
            name: "Updated Test Student",
            email: testStudent.email,
            department: "CSBS",
            age: 22
        };

        const res = await agent
            .put(`/api/students/${studentId}`)
            .send(updatedStudent);

        console.log("PUT Status:", res.status);
        console.log("PUT Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify updated student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({
                email: testStudent.email
            });

        expect(student).not.toBeNull();

        expect(student.name).toBe(updatedStudent.name);
        expect(student.email).toBe(updatedStudent.email);
        expect(student.department).toBe(updatedStudent.department);
        expect(student.age).toBe(updatedStudent.age);

        console.log("Student Updated Successfully");

    }, 30000);


    // ======================================
    // 5. DELETE - DELETE STUDENT
    // ======================================

    test("DELETE - Delete Student", async () => {

        expect(studentId).toBeDefined();

        const res = await agent
            .delete(`/api/students/${studentId}`);

        console.log("DELETE Status:", res.status);
        console.log("DELETE Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify deleted student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({
                email: testStudent.email
            });

        expect(student).toBeNull();

        console.log("Student Deleted Successfully");

    }, 30000);

});
