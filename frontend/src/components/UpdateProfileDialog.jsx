import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import store from "@/redux/store";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constants";
import { setUser } from "@/redux/authSlice";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const {user}=useSelector(store=>store.auth)
  const [input,setInput]=useState({
    fullName:user?.fullName,
    email:user?.email,
    phoneNumber:user?.phoneNumber,
    bio:user?.profile?.bio,
    skills:user?.profile?.skills?.map(skill=>skill),
    file:user?.profile?.resume
  })
  const dispatch=useDispatch()

  const changeEventHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value});
  }
  const fileChangeHandler=(e)=>{
    const file=e.target.files?.[0];
    setInput({...input,file})
  }
  const submitHandler=async(e)=>{
    e.preventDefault();
    const formData=new FormData();
    formData.append('fullName',input.fullName)
    formData.append('email',input.email)
    formData.append('phoneNumber',input.phoneNumber)
    formData.append('bio',input.bio)
    formData.append('skills',input.skills)
    if(input.file){
      formData.append('file',input.file)
    }
    try {
      const res=await axios.post(`${USER_API_END_POINT}/profile/update`,formData,{
        headers:{
          'Content-Type':'multipart/form-data'
        },
        withCredentials:true 
      });
      if(res.data.success){
        dispatch(setUser(res.data.User))
        alert(res.data.message)
      }
    } catch (error) {
      console.log(error);
    }
    setOpen(false)
    console.log(input);
  }
  return (
    <>
      <div>
        <Dialog open={open}>
          <DialogContent onInteractOutside={()=>setOpen(false)}>
            <DialogHeader>
              <DialogTitle>update profile</DialogTitle>
            </DialogHeader>
            <form onSubmit={submitHandler}>
              <div>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={input.fullName}
                    onChange={changeEventHandler}
                    placeholder="Enter your name"
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={input.email}
                    onChange={changeEventHandler}
                    placeholder="Enter your email"
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                  <label
                    htmlFor="number"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Number
                  </label>
                  <input
                    type="number"
                    id="number"
                    name="number"
                    value={input.phoneNumber}
                    onChange={changeEventHandler}
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                  <label
                    htmlFor="bio"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Bio
                  </label>
                  <input
                    type="text"
                    id="bio"
                    name="bio"
                    value={input.bio}
                    onChange={changeEventHandler}
                    placeholder="Bio"
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                  <label
                    htmlFor="skills"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Skills
                  </label>
                  <input
                    type="text"
                    id="skills"
                    name="skills"
                    value={input.skills}
                    onChange={changeEventHandler}
                    placeholder="skills"
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                  <label
                    htmlFor="resume"
                    className="block text-sm font-medium text-gray-700"
                  >
                    resume
                  </label>
                  <input
                    type="file"
                    id="file"
                    name="file"
                    accept="application/pdf"
                    onChange={fileChangeHandler}
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                </div>
              </div>
              <Button type="submit">Update</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default UpdateProfileDialog;
