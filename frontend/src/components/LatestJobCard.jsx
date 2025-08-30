import { Badge } from "./ui/badge";
import React from "react";

const LatestJobCard = ({job}) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <div className="mb-2">
        <h1 className="text-lg font-semibold text-gray-800">{job?.company?.name}</h1>
        <p className="text-sm text-gray-600">{job?.company?.location}</p>
      </div>
      <div className="mb-2">
        <h1 className="text-lg font-semibold text-gray-800">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <div className="flex space-x-2">
        <Badge className="bg-blue-700 text-white">{job?.position} Positions</Badge>
      <Badge className="bg-green-800 text-white">{job?.jobType}</Badge>
        <Badge className="bg-red-400 text-white">{job?.salary} lpa</Badge>
      </div> 
    </div>
  );
};

export default LatestJobCard;