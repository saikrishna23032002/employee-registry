import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewEmployee = () => {
  let [employee,setemployee]=useState(null)
  let {id}=useParams()
  
  let fetchdata= async ()=>{
    let {data}=await axios.get(`http://localhost:3000/employee/${id}`)
    setemployee(data)
    // console.log(data)
  }
  useEffect(()=>{
    fetchdata()
  },[])
  return (
    <div>
      {employee==null?'loading':<article>
        <img
                src={employee.photo}
                alt={employee.name}
               
              />
              <h1 className="text-lg font-semibold">{employee.name}</h1>
              <p className="text-gray-600">{employee.email}</p>
              <p className="text-gray-600">{employee.dob}</p>
              <p className="text-gray-600">{employee.phone}</p>
              <p className="text-blue-700 font-medium">{employee.designation}</p>

        </article>}

    </div>
  )
}

export default ViewEmployee
