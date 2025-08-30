import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({job}) => {
  const navigate=useNavigate();
  // const jobId='amit'
  const daysAgoFunction=(mongodbTime)=>{
    const createdAt=new Date(mongodbTime);
    const currentTime=new Date();
    const timeDifferece=currentTime-createdAt;
    return Math.floor(timeDifferece/(1000*24*60*60))
  }
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col gap-4 hover:shadow-lg transition-shadow">
      {/* Top Row */}
      <div className="flex justify-between items-center">
        <p className="text-gray-500 text-sm">{daysAgoFunction(job?.createdAt) ===0 ? "today"  : `${daysAgoFunction(job?.createdAt)} days ago`} </p>
        <Button variant="outline" className="rounded-full" size="icon">
          <Bookmark className="w-4 h-4" />
        </Button>
      </div>

      {/* Company Info */}
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src="https://imgs.search.brave.com/DRDJ251yd6aRHkO229AqWSE4na_G0WMwXd88f06i48M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bG9nb2pveS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjMx/MjAxMTM0ODEwL3dl/Yi1sb2dvYnlpbmR1/c3RyeS53ZWJw" />
        </Avatar>
        <div>
          <h1 className="text-lg font-semibold">{job?.company?.name}</h1>
          <p className="text-gray-500 text-sm">{job?.company?.location}</p>
        </div>
      </div>

      {/* Job Title & Description (moved down) */}
      <div>
        <h1 className="text-base font-semibold">{job?.title}</h1>
        <p className="text-gray-600 text-sm">
          {job?.description}
        </p>
      </div>
      <div className="flex space-x-2">
        <Badge className="bg-blue-700 text-white">{job?.position} Position</Badge>
        <Badge className="bg-green-800 text-white">{job?.jobType}</Badge>
        <Badge className="bg-red-400 text-white">{job?.salary} lpa</Badge>
      </div>
      <div className="flex gap-3 mt-4">
        <Button onClick={()=>navigate(`/description/${job?._id}`)} className="bg-emerald-800 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
          Details
        </Button>
      </div>
    </div>
  );
};

export default Job;
