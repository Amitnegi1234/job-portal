import React from "react";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const category = [
  "Fullstack Developer",
  "Data Science",
  "Digital Marketing",
  "Graphic Designing",
  "Cloud Engineer",
  "WordPress Developer",
  "SalesMan",
  "Java Developer"
];



const CategoryCarousel = () => {
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const searchJobHandler=(query)=>{
    dispatch(setSearchedQuery(query))
    navigate("/browse")
  }
  return (
    <div className="max-w-2xl mx-auto">
      <Carousel className="relative">
        {/* Carousel Items */}
        <CarouselContent className="-ml-2">
          {category.map((cat, index) => (
            <CarouselItem
              key={index}
              className="pl-2 basis-1/3" //  shows 3 at a time and pl is padding left
            >
              <Button
                
                variant="outline"
                className="w-full rounded-full shadow-md hover:bg-blue-500 hover:text-white"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Prev/Next Buttons */}
        <CarouselPrevious/>
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
