import React from "react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const {allAppliedJobs}=useSelector(store=>store.job)
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <Table>
        <TableCaption className="text-gray-600 font-medium">
          List of your applied jobs
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="font-semibold">Job Role</TableHead>
            <TableHead className="font-semibold">Company</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allAppliedJobs.length<=0 ? <span>You haven't applied for any jobs</span> : allAppliedJobs.map((appliedJob) => (
            <TableRow key={appliedJob._id} className="hover:bg-gray-50">
              <TableCell>{appliedJob.createdAt.split("T")[0]}</TableCell>
              <TableCell>{appliedJob.job.title}</TableCell>
              <TableCell>{appliedJob.job.company.name}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-700 border-green-300"
                >
                  {appliedJob.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;