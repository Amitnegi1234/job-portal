import React from "react";
import LatestJobCard from "./LatestJobCard";
import { useSelector } from "react-redux";

// const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const LatestJobs = () => {
  const {allJobs}=useSelector(store=>store.job)
  return (
    <div className="px-6 py-8">
      {/* Bigger heading */}
      <h1 className="text-3xl font-bold text-center mb-8">
        Here are the current Job Openings
      </h1>

      {/* Responsive grid for job cards */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl">
          {allJobs.length<=0 ? <span> No jobs available </span> : allJobs?.slice(0, 6).map((job) => (
            <LatestJobCard key={job._id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestJobs;
