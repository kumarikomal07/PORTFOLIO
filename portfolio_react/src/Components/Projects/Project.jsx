import React from "react";
import { GoProjectSymlink } from "react-icons/go";

const Project = () => {
  return (
    <div
      id="Projects"
      className="pt-4 pb-16 md:pt-8 md:pb-20 px-10 md:px-24"
    >
      <h1 className="text-2xl md:text-4xl text-white font-bold text-center mb-10">
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Example Project Card */}
        <div className="bg-zinc-950 p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-3">
            <GoProjectSymlink size={24} />
            <h2 className="text-xl font-semibold text-white">Project 1:</h2>
          </div>
          <p className="text-sm text-gray-300">
            A responsive college website built using HTML and CSS, featuring multiple pages such as Home, 
            About, Courses, and Contact. The project focuses on clean layout, structured content, and 
            visually appealing design, providing users with easy navigation and a professional look.
          </p>
        </div>

        <div className="bg-zinc-950 p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-3">
            <GoProjectSymlink size={24} />
            <h2 className="text-xl font-semibold text-white">Project 2:</h2>
          </div>
          <p className="text-sm text-gray-300">
            An interactive astrology website built using HTML, CSS, and JavaScript, allowing users to check
             daily horoscopes, zodiac information, and personalized predictions. The project emphasizes 
             user-friendly navigation, responsive design, and engaging visuals for an enjoyable browsing experience.
          </p>
        </div>

        <div className="bg-zinc-950 p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-2 mb-3">
            <GoProjectSymlink size={24} />
            <h2 className="text-xl font-semibold text-white">Project 3:</h2>
          </div>
          <p className="text-sm text-gray-300">
            A society website developed using HTML, CSS, and basic JavaScript,
            designed to provide information about society events, member details,
            and announcements. The project focuses on clean layout, responsive design,
            and easy navigation to ensure a smooth user experience for all visitors.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Project;
