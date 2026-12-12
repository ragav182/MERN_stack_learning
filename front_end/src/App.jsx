import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
          <Route index element={<Navigate to="dashboard" replace/>}/>
          <Route path='dashboard' element={<AdminDashboard/>}/>
          <Route path='userdetails' element={<UserDetails/>}/>
          <Route path='settings' element={<AdminSettings/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
