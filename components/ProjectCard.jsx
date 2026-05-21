/** @format */

import React from "react";
import { MiniTechCard } from "./";

const ProjectCard = ({ imageUri, title, desc, techs }) => {
  return (
    <div className="flex flex-col items-center w-5/6 h-full bg-gray-600 border-2 rounded-md">
      <img
        src={`${imageUri}`}
        alt=""
        className="object-cover w-full h-full rounded-t-md"
      />

      <div className="flex flex-col items-center justify-start w-full px-6">
        <span className="my-2 text-xl font-bold text-center md:my-4 md:text-3xl text-gray-50">
          {title}
        </span>

        <span className="mb-2 text-sm font-semibold text-center md:text-md md:mb-4 text-gray-50">
          {desc}
        </span>

        <div className="grid w-full grid-cols-3 gap-1 my-4 lg:gap-2 xl:grid-cols-4">
          {techs.map((elem, index) => {
            return <MiniTechCard key={index} tech={elem} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
