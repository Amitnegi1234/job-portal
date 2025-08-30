import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/CompanySLice";

const Companies = () => {
  useGetAllCompanies()
  const [input,setInput]=useState("")
  const navigate = useNavigate();
  const dispatch=useDispatch();
  useEffect(()=>{
    dispatch(setSearchCompanyByText(input))
  },[input])

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Top bar with search + button */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
            <Input
              className="w-full sm:w-72 rounded-lg border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500"
              placeholder="Search by name"
              onChange={(e)=>setInput(e.target.value)}
            />
            <Button
              className="rounded-lg px-6 py-2 shadow-md hover:shadow-lg transition"
              onClick={() => navigate("/admin/companies/create")}
            >
              New Company
            </Button>
          </div>

          {/* Companies Table */}
          <div className="bg-white rounded-xl shadow-md p-4">
            <CompaniesTable />
          </div>
        </div>
      </div>
    </>
  );
};

export default Companies;