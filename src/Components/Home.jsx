import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  let navigate = useNavigate()
  let [details, setdetails] = useState(null)

  let fetchdata = async () => {
    let { data } = await axios.get('http://localhost:3000/employee')
    console.log(data)
    setdetails(data)
  }

  useEffect(() => {
    fetchdata()
  }, [])

  let handledelete=(id)=>{
    axios.delete(`http://localhost:3000/employee/${id}`)
    location.reload()
  }

  return (
    <section className="p-6">
      
      <nav className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Employee Registry</h1>
        <button
          onClick={() => navigate("/CreateEmployee")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Create Employee
        </button>
      </nav>

      {/* Employee Grid */}
      <main 
        id="main" 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10" 
        
      >
        {details == null ? (
          <p className="text-gray-500">Loading....</p>
        ) : (
          details.map((employee) => (
            <article
              key={employee.id}
              className="employee-card bg-white shadow-lg rounded-xl flex flex-col items-center p-3 text-center 
              transform transition duration-300 hover:scale-105 hover:shadow-2xl w-64" 
             
            >
              <img
                src={employee.photo}
                alt={employee.name}
                className="h-24 w-24 object-cover rounded-full border-4 border-blue-500 mb-3 transition duration-300 hover:rotate-3" 
                
              />
              <h1 className="text-base font-semibold">{employee.name}</h1> 
            
              <p className="text-sm text-gray-600">{employee.email}</p>
              <p className="text-sm text-gray-600">{employee.dob}</p>
              <p className="text-sm text-gray-600">{employee.phone}</p>
              <p className="text-sm text-blue-700 font-medium">{employee.designation}</p>

              
              <div className="flex space-x-2 mt-3">
                <button
                  onClick={() => navigate(`/ViewEmployee/${employee.id}`)}
                  className="px-2 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
               
                >
                  View
                </button>
                <button
                  onClick={() => navigate(`/UpdateEmployee/${employee.id}`)}
                  className="px-2 py-1 text-sm bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                >
                  Update
                </button>

                <button
                  className="px-2 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  onClick={()=>{handledelete(employee.id)}}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </main>
    </section>
  )
}

export default Home
