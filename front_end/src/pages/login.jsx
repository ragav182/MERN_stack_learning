import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../components/api";


function Login() {
  const navigate = useNavigate();
   const[logindata,setLogindata]=useState({
    email:"",
    password:""
  });
  
  const handlesubmit = async (event)=>{

  event.preventDefault()
  try{
    const response = await API.post("/api/auth/login",logindata)
    if (response.data.success === true){
      localStorage.setItem("token", response.data.token)
      alert("Login successful")
      navigate(response.data.ldata?.role === "admin" ? "/admin/dashboard" : "/dashboard",{state:response.data})
    }
  }catch(error){
    console.log(error.response.data)
  }
  }
  function handlechange(e){setLogindata({
    ...logindata,
    [e.target.name]:e.target.value
  })}

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 py-10 text-zinc-100 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -bottom-48 -right-24 h-[30rem] w-[30rem] rounded-full bg-indigo-500/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.055)_1px,transparent_0)] bg-[size:32px_32px]" />
      </div>

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/40 backdrop-blur-xl md:grid-cols-2">
        <div className="hidden flex-col justify-between border-r border-white/10 bg-gradient-to-br from-violet-500/15 via-zinc-900/30 to-indigo-500/10 p-10 md:flex lg:p-14">
          <div>
            <div className="mb-16 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500 text-lg font-bold text-white shadow-lg shadow-violet-950/40">W</span>
              <span className="text-sm font-semibold tracking-wide text-white">WORKSPACE</span>
            </div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">Your work, in focus</p>
            <h1 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight text-white lg:text-5xl">Make room for your best work.</h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-zinc-400">Sign in to pick up where you left off and keep your projects moving.</p>
          </div>
          <p className="text-xs text-zinc-500">A calmer place to plan, build, and get things done.</p>
        </div>

        <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="mb-10 md:hidden">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500 text-lg font-bold text-white">W</span>
              <span className="text-sm font-semibold tracking-wide text-white">WORKSPACE</span>
            </div>
            <p className="text-sm text-zinc-400">Your work, in focus.</p>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-violet-300">Welcome back</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Sign in to your account</h2>
            <p className="mt-2 text-sm text-zinc-400">Enter your details to continue.</p>
          </div>

          <form onSubmit={handlesubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">Email address</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                name="email"
                value={logindata.email}
                onChange={handlechange}
                className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/70 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">Password</label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                name="password"
                value={logindata.password}
                onChange={handlechange}
                className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/70 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>
            <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400 focus:outline-none focus:ring-4 focus:ring-violet-400/30 active:scale-[0.99]">
              Sign in
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-zinc-400">
            Don’t have an account? <Link to="/register" className="font-medium text-violet-300 transition hover:text-violet-200">Create one</Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Login
