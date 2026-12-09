import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    },

    department: {
        type: String
    },

    age: {
        type: Number
    },

    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },

    imageUrl: {
        type: String
    },

    imagePublicId: {
        type: String
    }

}, { timestamps: true });

export default mongoose.model("Student", studentSchema);