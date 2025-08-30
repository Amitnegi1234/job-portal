import React, { useEffect } from 'react'
import Navbar from './shared/Navbar.jsx'
import HeroSection from './HeroSection.jsx'
import CategoryCarousel from './CategoryCarousel.jsx'
import LatestJobs from './LatestJobs.jsx'
import Footer from './shared/Footer.jsx'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import UsergetAllJobs from '@/hooks/userGetAllJobs.jsx'


const Home = () => {
  UsergetAllJobs()
  const {user}=useSelector(store=>store.auth)
  const navigate=useNavigate()
  useEffect(()=>{
    if(user?.role==='recruiter'){
      navigate("/admin/companies")
    }
  },[])
  return (
    <div>
        <Navbar></Navbar>
        <HeroSection></HeroSection>
        <CategoryCarousel></CategoryCarousel>
        <LatestJobs></LatestJobs>
        <Footer></Footer>
    </div>
  )
}

export default Home