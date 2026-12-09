import StudentCard from '../components/StudentCard'
import StudentForm from '../components/StudentForm'
import {useEffect, useState} from 'react'
import Counter from '@/components/Counter'
import Userinput from '@/components/Userinput'
import socket from '../services/socket'

function DashBoard() {
  const [student, setstudent] = useState([]);

  useEffect(() => {
    document.title = 'Student count:' + student.length;
  }, [student.length]);

  const AddStudent = (newStudent) => {
    setstudent([...student, newStudent]);
  }

  useEffect(() => {

    const onConnect = () => {
      console.log("Connected to server", socket.id);
    }

    const onError = (error) => {
      console.log("Connection error", error.message);
    }

    socket.on("connect", onConnect);
    socket.on("connect_error", onError);

    if (socket.connected) {
      onConnect();
    } else {
      socket.connect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onError);
    }

  }, []);

  return (
    // <div className="flex-1 bg-gray-100 p-6">
    //   <h2 className="mb-5 text-2xl font-bold">Dashboard</h2>

    //   <div className="grid grid-rows-3 gap-4">
    //     <StudentCard Name="Dexter" RRollNo="12345" />
    //     <StudentCard Name="Harry" RRollNo="12346" />
    //   </div>
    //   <Counter/>
    //   <Userinput/>
    // </div>

    <>
      <h1>Dashboard</h1>
      <p>Student Count: {student.length}</p>

      <StudentForm addOn={AddStudent} />

      {student.map((s, index) => (
        <StudentCard key={index} {...s} />
      ))}
    </>
  )
}

export default DashBoard