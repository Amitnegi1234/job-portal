import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constants'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/CompanySLice'

const CompaniesCreate = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch();
    const [companyName,setCompanyName]=useState()

  const registerNewCompany=async()=>{
    try {
        const res=await axios.post(`${COMPANY_API_END_POINT}/register`,{companyName},{
          headers:{
            'Content-Type':'application/json',
          },
          withCredentials:true
        })
        if(res?.data?.success){
          dispatch(setSingleCompany(res.data.company))
          alert(res.data.message);
          const companyId=res?.data?.company?._id;
          navigate(`/admin/companies/${companyId}`)
        }
    } catch (error) {
        console.log(error);
    }
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h1 className="text-2xl font-semibold text-gray-900">Write your company name</h1>
          <p className="text-gray-500 mt-1">You can change your company name later</p>
          <div className="mt-6">
            <Label className="text-sm font-medium text-gray-700">Company Name</Label>
            <Input type="text" className="my-2 w-full rounded-lg border-gray-300 shadow-sm" placeholder="write here" onChange={(e) => setCompanyName(e.target.value)} />
          </div> 
        </div>
        <div className="mt-6 flex justify-end gap-4">
          <Button variant="outline" onClick={() => navigate("/admin/companies")} className="rounded-lg px-4 py-2">
            Cancel
          </Button>
          <Button className="rounded-lg px-4 py-2" onClick={registerNewCompany}>Continue</Button>
        </div>
      </div>
    </div>
  )
}

export default CompaniesCreate