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

// CONNECT MONGODB AND LOGIN

beforeAll(async () => {

    await connectDB();

    const login = await agent
        .post("/api/students/login")
        .send({
            email: process.env.TEST_EMAIL,
            password: process.env.TEST_PASSWORD
        });

    console.log("Login Status:", login.status);

    expect(login.status).toBe(200);

    const profile = await agent
        .get("/api/students/profile");

    expect(profile.status).toBe(200);
    expect(profile.body.user.role).toBe("admin");

    console.log("User Role:", profile.body.user.role);

}, 30000);


// DISCONNECT MONGODB

afterAll(async () => {

    await mongoose.disconnect();

    console.log("MongoDB Disconnected");

}, 10000);


// BASIC API TESTING

describe("Student API Testing", () => {

    test("Public API should return 200", async () => {

        const res = await request(app)
            .get("/api/student");

        expect(res.status).toBe(200);

        expect(res.body.message)
            .toBe("Student API Route");

    });

    test("Without login should return 401", async () => {

        const res = await request(app)
            .get("/api/students");

        expect(res.status).toBe(401);

    });

});


// CRUD OPERATIONS

describe("CRUD Testing", () => {


    // 1. POST - CREATE STUDENT

    test("POST - Add Student", async () => {

        const res = await agent
            .post("/api/students") // POST
            .send(testStudent);

        console.log("POST Status:", res.status);
        console.log("POST Message:", res.body.message);

        expect(res.status).toBe(201);

        studentId = res.body.student._id;

        expect(studentId).toBeDefined();

        // Verify created student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({ email: testStudent.email });

        expect(student).not.toBeNull();

        console.log("Student Created Successfully");
        console.log("Student ID:", studentId);

    }, 30000);


    // 2. GET - READ ALL STUDENTS
    test("GET - All Students", async () => {

        const res = await agent
            .get("/api/students"); // GET

        expect(res.status).toBe(200);

        expect(Array.isArray(res.body)).toBe(true);

        console.log("GET Status:", res.status);
        console.log("All Students Retrieved Successfully");

    });


    // 3. GET - READ STUDENT BY ID

    test("GET - Student By ID", async () => {

        expect(studentId).toBeDefined();

        const res = await agent
            .get(`/api/students/${studentId}`); // GET

        expect(res.status).toBe(200);

        console.log("GET By ID Status:", res.status);
        console.log("Student Retrieved Successfully");

    });


    // 4. PUT - UPDATE STUDENT

    test("PUT - Update Student", async () => {

        expect(studentId).toBeDefined();

        const res = await agent
            .put(`/api/students/${studentId}`) // PUT
            .send({
                name: "Updated Test Student",
                email: testStudent.email,
                department: "CSBS",
                age: 22
            });

        console.log("PUT Status:", res.status);
        console.log("PUT Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify updated student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({ email: testStudent.email });

        expect(student).not.toBeNull();

        expect(student.name).toBe("Updated Test Student");
        expect(student.department).toBe("CSBS");
        expect(student.age).toBe(22);

        console.log("Student Updated Successfully");

    });


    // 5. DELETE - DELETE STUDENT

    test("DELETE - Delete Student", async () => {

        expect(studentId).toBeDefined();

        const res = await agent
            .delete(`/api/students/${studentId}`); // DELETE

        console.log("DELETE Status:", res.status);
        console.log("DELETE Message:", res.body.message);

        expect(res.status).toBe(200);

        // Verify deleted student in MongoDB
        const student = await mongoose.connection
            .collection("students")
            .findOne({ email: testStudent.email });

        expect(student).toBeNull();

        console.log("Student Deleted Successfully");

    });

});