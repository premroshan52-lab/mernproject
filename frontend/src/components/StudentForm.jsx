import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import studentSchema from "../lib/studentSchema";

const StudentForm = ({ addOn }) => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(studentSchema)
    });

    const Submit = (data) => {
        addOn(data);
        reset();
    };

    return (
        <div className="bg-white text-black border p-4 rounded-lg">

            <form
                onSubmit={handleSubmit(Submit)}
                className="flex flex-col gap-4"
            >

                <div>
                    <div className="flex items-center gap-4">
                        <label className="w-36">Enter the name:</label>

                        <input
                            {...register("Name")}
                            placeholder="Enter the Name"
                            className="bg-gray-200 text-black border p-4 rounded-lg"
                        />
                    </div>

                    <p className="text-red-500 text-sm">
                        {errors.Name?.message}
                    </p>
                </div>

                <div>
                    <div className="flex items-center gap-4">
                        <label className="w-36">Enter the email:</label>

                        <input
                            {...register("Email")}
                            type="email"
                            placeholder="Enter the email"
                            className="bg-gray-200 text-black border p-4 rounded-lg"
                        />
                    </div>

                    <p className="text-red-500 text-sm">
                        {errors.Email?.message}
                    </p>
                </div>

                <div>
                    <div className="flex items-center gap-4">
                        <label className="w-36">Enter the age:</label>

                        <input
                            type="number"
                            {...register("Age", { valueAsNumber: true })}
                            placeholder="Enter the age"
                            className="bg-gray-200 text-black border p-4 rounded-lg"
                        />
                    </div>

                    <p className="text-red-500 text-sm">
                        {errors.Age?.message}
                    </p>
                </div>

                <div>
                    <div className="flex items-center gap-4">
                        <label className="w-36">Enter the course:</label>

                        <select
                            {...register("course")}
                            className="bg-gray-200 text-black border p-4 rounded-lg"
                        >
                            <option value="">Select a course</option>
                            <option value="MERN">MERN</option>
                            <option value="MEAN">MEAN</option>
                            <option value="Django">Django</option>
                            <option value="Flutter">Flutter</option>
                        </select>
                    </div>

                    <p className="text-red-500 text-sm">
                        {errors.course?.message}
                    </p>
                </div>

                <button
                    type="submit"
                    className="bg-black text-white border p-3 max-w-xs rounded-lg"
                >
                    Add Student
                </button>

            </form>
        </div>
    );
};

export default StudentForm;