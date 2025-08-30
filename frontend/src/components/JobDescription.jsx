import React, { useEffect } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constants";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

const JobDescription = () => {
  const params = useParams();
  const jobId = params.id;
  const {singleJob}=useSelector(store=>store.job)
  const {user}=useSelector(store=>store.auth)

  const isInitiallyApplied=singleJob?.applications?.some(application=>application.applicant === user?._id) || false;
  const [isApplied,setIsApplied]=useState(isInitiallyApplied)

  const dispatch=useDispatch()

  const applyJobHandler=async()=>{
    try {
        const res=await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`,{
          withCredentials:true
        });
        if(res.data.success){
          setIsApplied(true)  
          const updateSingleJob={...singleJob,applications:[...singleJob.applications,{applicant:user?._id}]}
          dispatch(setSingleJob(updateSingleJob))
          alert(res.data.message);
        }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(res.data.job.applications.some(application=>application.applicant===user?._id))
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId,dispatch,user?._id]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{singleJob?.title}</h1>
        <Button onClick={isApplied?null:applyJobHandler} disabled={isApplied}>
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>

      <div className="flex space-x-2 mb-4">
        <Badge className="bg-blue-700 text-white">{singleJob?.position}</Badge>
        <Badge className="bg-green-800 text-white">{singleJob?.jobType}</Badge>
        <Badge className="bg-red-400 text-white">{singleJob?.salary} lpa</Badge>
      </div>

      <h1 className="text-xl font-semibold mb-2">Job Description</h1>
      <hr className="mb-4 border-gray-300" />

      <div className="space-y-2">
        <h1>
          <span className="font-semibold">Role:</span>{singleJob?.role}
        </h1>
        <h1>
          <span className="font-semibold">Location:</span> {singleJob?.location}
        </h1>
        <h1>
          <span className="font-semibold">Description:</span>{singleJob?.description}
        </h1>
        <h1>
          <span className="font-semibold">Experience:</span> {singleJob?.experience}
        </h1>
        <h1>
          <span className="font-semibold">Salary:</span> {singleJob?.salary} lpa
        </h1>
        <h1>
          <span className="font-semibold">Total Applicants :</span> {singleJob?.applications?.length}
        </h1>
        <h1>
          <span className="font-semibold">Posted date:</span>{singleJob?.createdAt.split("T")[0]}
        </h1>
      </div>
    </div>
  );
};

export default JobDescription;
