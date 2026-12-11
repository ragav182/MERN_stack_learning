import { useEffect, useState } from "react"
import API from "../../components/api"

function AdminDashboard() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const getUsers = async () => {
            try {
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getusers", {
                    headers: { Authorization: `Bearer ${token}` }
                })
                setUsers(response.data.data || [])
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Could not load user details.")
            } finally {
                setLoading(false)
            }
        }
        getUsers()
    }, [])

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8 lg:px-12">
            <section className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">User details</h1>
                <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                                <th scope="col" className="px-4 py-3 font-semibold">S. No.</th>
                                <th scope="col" className="px-4 py-3 font-semibold">User ID</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Name</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Email</th>
                                <th scope="col" className="px-4 py-3 font-semibold">Age</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="px-4 py-6 text-center text-slate-500">Loading users…</td></tr>
                            ) : error ? (
                                <tr><td colSpan="5" role="alert" className="px-4 py-6 text-center text-red-600">{error}</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan="5" className="px-4 py-6 text-center text-slate-500">No users found.</td></tr>
                            ) : users.map((user, index) => (
                                <tr key={user._id} className="border-b border-slate-100 last:border-0">
                                    <td className="px-4 py-3">{index + 1}</td>
                                    <td className="px-4 py-3 font-mono text-xs">{user._id}</td>
                                    <td className="px-4 py-3">{user.name}</td>
                                    <td className="px-4 py-3">{user.email}</td>
                                    <td className="px-4 py-3">{user.age}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    )
}

export default AdminDashboard
