<<<<<<< HEAD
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
=======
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
>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
export default Admin