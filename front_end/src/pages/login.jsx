import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
    const response = await API.post("/api/auth/login",logindata)
    if (response.data.success === true){
      localStorage.setItem("token", response.data.token)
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

export default Login
