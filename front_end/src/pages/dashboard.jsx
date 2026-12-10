import { useLocation } from "react-router-dom"

function Dashboard(){
    const location = useLocation();
    const userdata = location.state?.ldata ?? {};

    return(
    <>
    <div>{userdata.name}</div>
    <div>{userdata.email}</div></>
    ); 
}
export default Dashboard;
