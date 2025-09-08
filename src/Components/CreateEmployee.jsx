import axios from "axios"
import { useFormik } from "formik"
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';

const CreateEmployee = () => {
  let navigate=useNavigate()
  let formik=useFormik({
    initialValues:{
      name:"",
      email:"",
      dob:"",
      phone:"",
      designation:"",
      photo:""
    },
    onSubmit:(details,{resetForm})=>{
      console.log(details)
      axios.post('http://localhost:3000/employee',details)
      resetForm()
      toast.success('employee data is created successfully ❤️')
      setTimeout(()=>{
        navigate('/')
      },5000)


    }
  })
let handleImageChange=(e)=>{
  let file=e.target.files[0]
  console.log(file)
  if(file){
    let reader=new FileReader()
    reader.onload=()=>{
      formik.setFieldValue("photo",reader.result)
    }
    reader.readAsDataURL(file)
  }
}

  let {name,email,dob,phone,designation,photo}=formik.values
  let {handleChange,handleSubmit}=formik
  return (
    <>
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
  )
}

export default CreateEmployee
