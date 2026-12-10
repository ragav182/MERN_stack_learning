import { useEffect, useState } from "react"
import API from "../../components/api"


function AdminDashboard(){
    const [userdata, setUserdata]= useState(null)
    useEffect(()=>{
        const getdata = async()=>{
            try {
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getuserbyid", {
                    headers: { Authorization: `Bearer ${token}` }
                })
                setUserdata(response.data.data)
            } catch (error) {
                console.error(error.response?.data ?? error.message)
            }
        }
        getdata()
    }, [])
    return(
        <div className="w-full">
            <h1>AdminDashboard</h1>
            {userdata && <div>
                <p>User ID: {userdata._id}</p>
                <p>Name: {userdata.name}</p>
                <p>Email: {userdata.email}</p>
                <p>Age: {userdata.age}</p>
            </div>}
        </div>
    )
}
export default AdminDashboard