import React from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { useSelector } from "react-redux";

const randomJobs = [1, 2, 3, 4];

const Browse = () => {
  const {allJobs}=useSelector(store=>store.job)
  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Heading */}
        <h1 className="text-2xl font-bold mb-6">
          Search Results ({allJobs.length})
        </h1>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allJobs.map((job) => {
            return (
              <Job key={job._id} job={job}></Job>
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default Browse;
