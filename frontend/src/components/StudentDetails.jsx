import React from 'react'

export const StudentDetails = ({name, email, age, course}) => {
  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </div>
  )
}
export default StudentDetails
