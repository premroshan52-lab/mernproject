import React from 'react'

function StudentCard(props){
  return (
    <div className="bg-white p-5 rounded-lg shadow border">
      <h2 className="text-xl font-bold">Name: {props.Name}</h2>
      <p className="text-gray-600">Student ID: {props.RRollNo}</p>
    </div>
  )
}
export default StudentCard