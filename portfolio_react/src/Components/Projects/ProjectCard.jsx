import React from "react";

const ProjectCard = ({ title, main }) => {   // <-- Accept props here
  return (
    <div className="p-3 md:p-6 flex flex-col bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl w-72">
      <h3 className="px-2 text-xl md:text-2xl font-bold leading-normal">
        {title}
      </h3>

      <p className="px-2 text-sm md:text-md leading-tight py-2">{main}</p>
      <div className="mt-3 flex gap-3">
        <button className="text-white py-2 px-4 text-sm hover:opacity-85 hover:scale-105 duration-300 font-semibold rounded-3xl bg-[#465697]">
          Demo
        </button>
        <button className="text-white py-2 px-4 text-sm hover:opacity-85 hover:scale-105 duration-300 font-semibold rounded-3xl bg-[#465697]">
          Source Code
        </button>
      </div>

    </div>
  );
};

export default ProjectCard;

