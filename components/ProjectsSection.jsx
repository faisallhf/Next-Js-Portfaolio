/** @format */

import React from "react";
import { ProjectCard } from "./";
import {
  techsForweeklyPlanner,
  techsForSaloonBookingApp,
  techsForTullo,
  techsForMVAccountancy,
} from "../config/techs";

const ProjectsSection = () => {
  return (
    <div className="flex flex-col items-center justify-start h-auto py-10 bg-gray-700">
      <span className="text-3xl md:text-4xl font-bold border-b-[#0be779] border-b-4 py-4 text-white">
        Projects
      </span>
      <div className="grid grid-cols-1 gap-4 px-2 mt-10 lg:gap-10 md:grid-cols-2 place-items-center md:px-10 lg:px-28">
        <ProjectCard
          imageUri="weeklyplanner.png"
          title="Weekly Planner App"
          desc="A simple web app to manage your weekly tasks and events, built using Flutter and Firebase."
          techs={techsForweeklyPlanner}
        />
        <ProjectCard
          imageUri="mvaccountacny.png"
          title="MV Accountancy"
          desc="Income and expense tracker web app built with flutter and firebase, designed to help users manage their finances effectively."
          techs={techsForMVAccountancy}
        />
        <ProjectCard
          imageUri="tullo.png"
          title="Tullo Ride Booking App"
          desc="A ride booking app built with Flutter and Firebase, featuring real-time tracking, Google Maps integration, and Stripe payment processing for a seamless user experience."
          techs={techsForTullo}
        />
        <ProjectCard
          imageUri="saloon.png"
          title="Saloon Booking App"
          desc="A saloon booking app built with Flutter and Firebase, designed to provide users with a seamless experience for scheduling appointments and managing their beauty services."
          techs={techsForSaloonBookingApp}
        />
      </div>
    </div>
  );
};

export default ProjectsSection;
