import React from 'react'
import { useState,useEffect} from 'react'

export const Userinput = () => {
    const[Name,SetName]=useState("")
    useEffect(()=>{
        console.log("changing",Name)
    },[Name])
  return (
    <div>
        <input
        type="text"
        value={Name}
        onChange={(t)=>{SetName(t.target.value)}}
        placeholder='plese enter value'/>
        <p>Welcome {Name}</p>
    </div>
  )
}
export default Userinput