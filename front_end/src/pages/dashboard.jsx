<<<<<<< HEAD
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"
import API from '../components/api'

function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState("");
    
    useEffect(()=>{
       setUserdata(location.state)
    },[]) 
    
    const checkendpoint = async ()=>{
        //const response = await API.post("/api/user/register");
        //console.log(response.data,response.message);
    }

    return(
    <>
    <div>{userdata.email}</div>
    <div>{userdata.password}</div>
    <button onClick={checkendpoint}>button</button></>
    ); 
}
=======
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"
import API from '../components/api'

function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState("");
    const [count, setCount] = useState(0);
    
    useEffect(()=>{
       setUserdata(location.state);
       console.log(userdata);
       
    }) 
    const checkendpoint = async ()=>{
        const response = await API.post("/api/user/register");
        console.log(response.data,response.message);
    }

    return(
    <><button onClick={checkendpoint}>button</button></>
    ); 
}
>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
export default Dashboard;