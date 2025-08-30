import { setSearchedQuery } from "@/redux/jobSlice";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query,setQuery]=useState(""); 
  const dispatch=useDispatch();
  const navigate=useNavigate()
  const searchJobHandler=()=>{
    dispatch(setSearchedQuery(query))
    navigate("/browse")
  }
  return (
    <>
      <div className="text-center">
        <div className="flex flex-col gap-5 my-10">
          <span className="mx-auto px-4 py-2 rounded-full bg-gray-100 font-medium">
            Search Online Jobs Here
          </span>
          <h1 className="text-5xl font-bold">
            Search for yours Dream's Job Here
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            quidem tempora dicta, impedit deleniti minima.
          </p>
          
        </div>
      </div>
    </>
  );
};

export default HeroSection;
