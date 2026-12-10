import { useEffect, useState } from "react"
import API from "../../components/api"

function AdminDashboard() {
    const [userdata, setUserdata] = useState(null)
    useEffect(() => {
        const getdata = async () => {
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

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Admin workspace</p>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back{userdata?.name ? `, ${userdata.name}` : ""}.</h1>
                        <p className="mt-2 text-slate-500">Here’s your workspace at a glance.</p>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                            {userdata?.name?.[0]?.toUpperCase() || "A"}
                        </div>
                        <div>
                            <p className="font-semibold">{userdata?.name || "Administrator"}</p>
                            <p className="text-sm text-slate-500">Admin account</p>
                        </div>
                    </div>
                </header>

                <section className="mb-8 rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-7 text-white shadow-lg shadow-indigo-200 sm:p-10">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-200">Your overview</p>
                    <h2 className="text-2xl font-bold sm:text-3xl">Everything in one place.</h2>
                    <p className="mt-3 max-w-2xl leading-7 text-indigo-100">Manage your workspace and keep your account information up to date from your admin dashboard.</p>
                </section>

                <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Account overview">
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600" aria-hidden="true">✦</div>
                        <p className="text-sm font-medium text-slate-500">Account status</p>
                        <p className="mt-2 text-2xl font-bold">Active</p>
                        <p className="mt-2 text-sm text-slate-500">Your workspace account is ready to use.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600" aria-hidden="true">◎</div>
                        <p className="text-sm font-medium text-slate-500">Profile</p>
                        <p className="mt-2 text-2xl font-bold">{userdata?.name || "Administrator"}</p>
                        <p className="mt-2 truncate text-sm text-slate-500">{userdata?.email || "Your profile details"}</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2 lg:col-span-1">
                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600" aria-hidden="true">✓</div>
                        <p className="text-sm font-medium text-slate-500">Workspace access</p>
                        <p className="mt-2 text-2xl font-bold">Administrator</p>
                        <p className="mt-2 text-sm text-slate-500">You have access to admin tools.</p>
                    </article>
                </section>

                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold">Account details</h2>
                        <p className="mt-1 text-sm text-slate-500">Your information associated with this workspace.</p>
                    </div>
                    {userdata ? (
                        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Name</dt><dd className="mt-2 break-words font-medium">{userdata.name || "—"}</dd></div>
                            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</dt><dd className="mt-2 break-words font-medium">{userdata.email || "—"}</dd></div>
                            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Age</dt><dd className="mt-2 font-medium">{userdata.age ?? "—"}</dd></div>
                            <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">User ID</dt><dd className="mt-2 break-all font-mono text-sm font-medium">{userdata._id || "—"}</dd></div>
                        </dl>
                    ) : (
                        <p className="rounded-xl bg-slate-50 px-4 py-5 text-sm text-slate-500">Loading account details…</p>
                    )}
                </section>
            </div>
        </main>
    )
}

export default AdminDashboard
