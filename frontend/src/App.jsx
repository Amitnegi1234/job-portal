//using shad cn ui

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Login from './components/auth/Login.jsx'
import Home from './components/Home.jsx'
import Signup from './components/auth/Signup.jsx'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CompaniesCreate from './components/admin/CompaniesCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from './components/admin/AdminJobs'
import PostJob from './components/admin/PostJob'
import Applicants from './components/admin/Applicants'

//defining the routes
const appRouter=createBrowserRouter([
  {
    path:'/',
    element:<Home></Home>
  },
  {
    path:'/login',
    element:<Login></Login>
  },
  {
    path:'/signup',
    element:<Signup></Signup>
  },
  {
    path:'/jobs',
    element:<Jobs></Jobs>
  },
  {
    path:'/description/:id',
    element:<JobDescription></JobDescription>
  },
  {
    path:'/browse',
    element:<Browse></Browse>
  },
  {
    path:'/profile',
    element:<Profile></Profile>
  },
  {
    path:'/admin/companies',
    element:<Companies></Companies>
  },
  {
    path:'/admin/companies/create',
    element:<CompaniesCreate></CompaniesCreate>
  },
  {
    path:'/admin/companies/:id',
    element:<CompanySetup></CompanySetup>
  },
  {
    path:'/admin/jobs',
    element:<AdminJobs></AdminJobs>
  },
  {
    path:'/admin/jobs/create',
    element:<PostJob></PostJob>
  },
  {
    path:'/admin/jobs/:id/applicants',
    element:<Applicants></Applicants>
  }
])

function App() {
  return (  
    <>
      {/* activate the routes for the whole app */}
      <RouterProvider router={appRouter} /> 
    </>
  )
}

export default App
