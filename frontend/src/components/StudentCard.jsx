function StudentCard({ Name, Email, Age, course }) {
    return (
        <div className="bg-white text-black border p-4 rounded-lg">

            <h2 className="text-xl font-bold">{Name}</h2>
            <p>Email: {Email}</p>
            <p>Age: {Age}</p>
            <p>Course: {course}</p>

        </div>
    )
}

export default StudentCard;