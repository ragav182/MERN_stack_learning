<<<<<<< HEAD
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";


function Login() {
  const navigate = useNavigate();
   const[logindata,setLogindata]=useState({
    email:"",
    password:""
  });
  
  const handlesubmit = async (event)=>{

  event.preventDefault()
  try{
    const response = await API.post("/api/user/login",logindata)
    if (response.data.success === true){
      alert("Login successful")
      navigate("/dashboard",{state:response.data})
    }
  }catch(error){
    console.log(error.response.data)
  }
  }
  function handlechange(e){setLogindata({
    ...logindata,
    [e.target.name]:e.target.value
  })}

  return ( 
     <>
    
    <form onSubmit={handlesubmit}>
      <input type='text' required placeholder="Enter your username" name="email" onChange={handlechange}/>
      <input type='password' required placeholder="Enter your password" name="password" onChange={handlechange}/>
      <button type="submit">Submit</button>
    </form>
    </>
  )
}

=======
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


function Login() {
  const navigate = useNavigate();
  const location =useLocation();
   const[logindata,setLogindata]=useState({
    username:"",
    password:""
  })

  function handlechange(e){setLogindata({
    ...logindata,
    [e.target.name]:e.target.value
  })}

  const handleSubmit = (e) => {
    e.preventDefault();
    const registerdata = location.state || {};
    console.log("login page",logindata)
    if (logindata.username === registerdata.name && logindata.password === registerdata.password){
      console.log("if success",logindata)
      navigate("/dashboard",{state:logindata});
    } else {
      console.log("Credentialerrror")
  }
}

  return ( 
     <>
    
    <form onSubmit={handleSubmit}>
      <input type='text' required placeholder="Enter your username" name="username" onChange={handlechange}/>
      <input type='password' required placeholder="Enter your password" name="password" onChange={handlechange}/>
      <button type="submit">Submit</button>
    </form>
    </>
  )
}

>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
export default Login