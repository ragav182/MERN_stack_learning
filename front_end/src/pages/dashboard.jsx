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
export default Dashboard;