import React from "react";
import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact } from "react-icons/fa";

const Experience = () => {
  return (
    <div id="Experience" className="pt-10 pb-10 md:pt-16 md:pb-16 px-10 md:px-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold text-center mb-10">
        Experience
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
          <FaHtml5 color="#E34F26" size={50} />
        </span>

        <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
          <FaCss3 color="#1572b6" size={50} />
        </span>

        <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
          <FaReact color="#61DAFB" size={50} />
        </span>

        <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
          <FaJs color="#F7DF1E" size={50} />
        </span>

        <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
          <FaFigma color="#F24E1E" size={50} />
        </span>
      </div>
    </div>
  );
};

export default Experience;




