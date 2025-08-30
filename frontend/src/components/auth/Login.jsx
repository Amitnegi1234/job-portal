import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { RadioGroup } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constants";
import { setUser } from "@/redux/authSlice";
import { useDispatch } from "react-redux";

const Login = () => {
  const [input,setInput]=useState({
    email:"",
    password:"",
    role:"",
  })

  const changeEventHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value})
  }

  const dispatch = useDispatch();
  const navigate=useNavigate()
  const submitHandler=async(e)=>{
      e.preventDefault()
      try {
          const res=await axios.post(`${USER_API_END_POINT}/login`,input,{
              Headers:{
                  "Content-Type":"application/json"
              },
              withCredentials:true,
              validateStatus: () => true  // accept all HTTP status codes
          })
          if(res.data.success){
              alert(res.data.message)
              dispatch(setUser(res.data.user))
              navigate("/")
          }else{
            alert(res.data.message);
          }
      } catch (error) {
          console.log(error);
      }
    }

  return (
    <>
      <div>
        <Navbar></Navbar>
      </div>
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-md bg-white shadow-md rounded-lg p-6"
        >
          <h1 className="font-bold text-2xl text-center mb-6">Login</h1>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-center mb-4">
            <RadioGroup className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === 'student'}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label>Student</Label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  checked={input.role === 'recruiter'}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label>Recruiter</Label>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" className="w-full py-2 text-lg mt-2">
            Login
          </Button>

          <p className="text-sm text-center mt-4">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-medium hover:underline"
            >
              Signup
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
