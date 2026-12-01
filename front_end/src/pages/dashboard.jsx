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
export default Dashboard;