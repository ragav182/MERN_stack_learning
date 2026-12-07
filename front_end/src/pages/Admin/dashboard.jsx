<<<<<<< HEAD
import { useEffect, useState } from "react"
import API from "../../components/api"


function AdminDashboard(){
    const [userdata, setUserdata]= useState("")
    useEffect(()=>{
        const getdata = async()=>{const response = await API.get("/api/users/getuser")}
        try{
        if (response.data.success === true){
            setUserdata(response.data.data)
        }else{
            console.log(response.data.message)
        }
        }catch{
            console.log(error.response.data)
        }
    },[])  
    return(
        <div className="bg-maber-200 hscreen w-full">
            <h1>AdminDashboard</h1>
            <table>
                <thead>
                    <th>S.No</th>
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age</th>
                </thead>
                <tbody>
                    {userdata.map((user, index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.username}</td>
                            <td>{}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
=======
function AdminDashboard(){
    return(
        <div>Dashboard</div>
    )
}
>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
export default AdminDashboard