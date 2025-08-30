import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJob";

// const skills = ["Html", "CSS", "JavaScript", "Node.js", "Java"];
const isResume = true;

const Profile = () => {
  useGetAppliedJobs()
  const [open,setOpen]=useState(false);
  const {user}=useSelector(store=>store.auth)
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Profile Header */}
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="https://imgs.search.brave.com/DRDJ251yd6aRHkO229AqWSE4na_G0WMwXd88f06i48M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bG9nb2pveS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjMx/MjAxMTM0ODEwL3dl/Yi1sb2dvYnlpbmR1/c3RyeS53ZWJw" />
            </Avatar>
            <div>
              <h1 className="text-2xl font-semibold">{user?.fullName}</h1>
              <p className="text-gray-600">
                {user?.profile?.bio}
              </p>
            </div>
          </div>
          <Button onClick={()=>setOpen(true)} variant="outline" size="icon">
            <Pen className="h-4 w-4" />
          </Button>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-center gap-2 text-gray-700">
            <Mail className="h-5 w-5 text-gray-500" />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Contact className="h-5 w-5 text-gray-500" />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, index) => (
                <Badge key={index} className="px-3 py-1">
                  {item}
                </Badge>
              ))
            ) : (
              <span className="text-gray-500">NA</span>
            )}
          </div>
        </div>

        {/* Resume */}
        <div>
          <Label className="block mb-1">Resume</Label>
          {isResume ? (
            <a
              target="blank"
              href={user?.profile?.resume}
              className="text-blue-600 hover:underline"
            >
              {user?.profile?.resumeOriginalName}
            </a>
          ) : (
            <span className="text-gray-500">NA</span>
          )}
        </div>

        {/* Applied Jobs */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Applied Jobs</h2>
          <AppliedJobTable />
        </div>
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen}></UpdateProfileDialog>
    </div>
  );
};

export default Profile;
