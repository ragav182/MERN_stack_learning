import { Link, Outlet } from "react-router-dom";

function Admin() {
    return(
        <div>
            <h1>Admin page</h1>
            <nav>
                <Link to={"/admin/dashboard"}>Dashboard</Link>
                <Link to={"/admin/userdetails"}>User details</Link>
                <Link to={"/admin/settings"}>settings</Link>                
            </nav>
            <Outlet/>
        </div>
    )    
}
export default Admin