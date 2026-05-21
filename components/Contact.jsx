/** @format */

import React from "react";
import githubIcon from "../public/github.png";
import instaIcon from "../public/instagram.png";
import linkedInIcon from "../public/linkedin.png";

const Contact = () => {
  const openSocials = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full mt-10 text-gray-50">
      <span className="text-2xl font-bold md:text-4xl border-b-[#0be779] border-b-4 pb-4">
        Contact
      </span>

      <div className="flex flex-row mt-4">
        <span className="flex mr-3 text-xl font-semibold text-gray-50">
          Email :{" "}
        </span>
        <span className="text-[#0be779] text-xl font-semibold">
          faisallogical@gmail.com
        </span>
      </div>

      <div className="flex flex-row items-center justify-center h-auto gap-4 my-4">
        <img
          src={githubIcon.src}
          alt=""
          className="w-[10%] h-[10%] md:w-[3%] cursor-pointer"
          onClick={() => {
            openSocials("https://github.com/faisallhf");
          }}
        />
        <img
          src={instaIcon.src}
          alt=""
          className="w-[10%] h-[10%] md:w-[3%] cursor-pointer"
          onClick={() => {
            openSocials("https://www.instagram.com/faisal.lhf");
          }}
        />
        <img
          src={linkedInIcon.src}
          alt=""
          className="w-[10%] h-[10%] md:w-[3%] cursor-pointer"
          onClick={() => {
            openSocials("https://www.linkedin.com/in/faisal-ishaq-dev/");
          }}
        />
      </div>

      <span className="mb-4 font-semibold text-gray-50">
        Made by Faisal Ishaq
      </span>
    </div>
  );
};

export default Contact;
