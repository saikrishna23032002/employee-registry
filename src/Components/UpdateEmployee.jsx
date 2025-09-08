import React from 'react'
import { useFormik } from 'formik'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ToastContainer,toast } from 'react-toastify'
import axios from 'axios'

const UpdateEmployee = () => {
  let {id}=useParams()
  let navigate=useNavigate()
let formik= useFormik({
    initialValues:{
        name:'',
      email:'',
      phone:'',
      dob:'',
      designation:'',
      photo:''
    },
    onSubmit:(details,{resetForm})=>{
      axios.put(`http://localhost:3000/employee/${id}`,details)
      resetForm()
      toast.success('updated Employee successfully')
      setTimeout(()=>{
        navigate('/')
      },4000)
    }
  })
  let handleImageChange=(e)=>{
    let file=e.target.files[0]
    console.log(file)
    if (file){
      let reader=new FileReader()
      reader.onload=()=>{
        formik.setFieldValue('photo',reader.result)

      }
      reader.readAsDataURL(file)
    }
  }

  let fetchdata=async ()=>{
    let {data}=await axios.get(`http://localhost:3000/employee/${id}`)
    formik.setValues(data)
    // console.log(data)

  }
  useEffect(()=>{
    fetchdata()
  },[])
  let {name,email,phone,dob,designation}=formik.values
  let {handleChange,handleSubmit}=formik
  return <>
  <form onSubmit={handleSubmit}>
      
        <label htmlFor="name">Name: </label>
        <input type="text" name="name" id="name" placeholder="Enter your name" onChange={handleChange} value={name}/>
        <br /><br />

        <label htmlFor="email">Email: </label>
        <input type="email" name="email" id="email" placeholder="Enter your email" onChange={handleChange} value={email}/>
        <br /><br />

        <label htmlFor="dob">DOB: </label>
        <input type="date" name="dob" id="dob" onChange={handleChange} value={dob}/>
        <br /><br />

        <label htmlFor="phone">Phone: </label>
        <input type="tel" name="phone" id="phone" placeholder="Enter your mobileNo" onChange={handleChange} value={phone} />
        <br /><br />

        <label htmlFor="designation">Designation: </label>
        <input type="text" name="designation" id="designation" placeholder="Enter your designation" onChange={handleChange} value={designation}/>
        <br /><br />

        <label htmlFor="photo">Photo: </label>
        <input type="file" name="photo" id="photo" onChange={handleImageChange} />
        <br /><br />
        <input type="submit"  />
      
    </form>
    <ToastContainer></ToastContainer>
      <br />
    <button onClick={()=>navigate("/")}>Go to Home page</button>
  </>
}

export default UpdateEmployee
