import React from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "@radix-ui/react-label";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi", "Pune", "Mumbai", "Goa", "Noida"],
  },
  {
    filterType: "Industry",
    array: [
      "Web Development",
      "Data Science",
      "Cloud Engineer",
      "Java Developer",
    ],
  },
  {
    filterType: "Salary",
    array: ["0-14k", "20k-40k", "50k-90k"],
  },
];

const FilterCard = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-full md:w-64">
      <h1 className="text-lg font-bold mb-4">Filter Jobs</h1>
      {filterData.map((data, index) => (
        <div key={index} className="mb-6">
          <h2 className="text-sm font-semibold mb-2 capitalize text-gray-700">
            {data.filterType}
          </h2>
          <RadioGroup>
            {data.array.map((item, i) => (
              <div key={i} className="flex items-center space-x-2 mb-2">
                <RadioGroupItem value={item} id={item} />
                <Label htmlFor={item} className="text-sm text-gray-600 cursor-pointer">
                  {item}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      ))}
    </div>
  );
};

export default FilterCard;
