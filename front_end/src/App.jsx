<<<<<<< HEAD
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Projects from './pages/projects'
import Task from './pages/task'
import Calendar from './pages/calendar'
import Clients from './pages/clients'
import Dashboard from './pages/dashboard'
import Settings from './pages/settings'
import Team from './pages/team'
import Register from "./pages/register";
import Admin from "./pages/Admin/admin";
import UserDetails from './pages/Admin/userdetails';
import AdminSettings from './pages/Admin/settings'
import AdminDashboard from './pages/Admin/dashboard'
import Login from "./pages/login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/tasks' element={<Task/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/calendar' element={<Calendar/>}/>
        <Route path='/clients' element={<Clients/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/settings' element={<Settings/>}/>
        <Route path='/team' element={<Team/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/admin' element={<Admin/>}>
          <Route path='dashboard' element={<AdminDashboard/>}/>
          <Route path='userdetails' element={<UserDetails/>}/>
          <Route path='settings' element={<AdminSettings/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

=======
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from './pages/login'
import Projects from './pages/projects'
import Task from './pages/task'
import Calendar from './pages/calendar'
import Clients from './pages/clients'
import Dashboard from './pages/dashboard'
import Settings from './pages/settings'
import Team from './pages/team'
import Register from "./pages/register";
import Admin from "./pages/Admin/admin";
import UserDetails from './pages/Admin/userdetails';
import AdminSettings from './pages/Admin/settings'
import AdminDashboard from './pages/Admin/dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<LoginForm/>}/>
        <Route path='/tasks' element={<Task/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/calendar' element={<Calendar/>}/>
        <Route path='/clients' element={<Clients/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/settings' element={<Settings/>}/>
        <Route path='/team' element={<Team/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/admin' element={<Admin/>}>
          <Route path='dashboard' element={<AdminDashboard/>}/>
          <Route path='userdetails' element={<UserDetails/>}/>
          <Route path='settings' element={<AdminSettings/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
export default App