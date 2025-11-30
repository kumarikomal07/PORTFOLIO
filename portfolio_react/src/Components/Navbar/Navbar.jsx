import React from "react";
const Navbar = () => {
  return (
    <nav className="flex flex-wrap justify-between md:items-center text-white px-10 pt-6 md:px-20">
      <span className="text-xl font-bold tracking-wide">Portfolio</span>
      <ul className="mx-24 p-y2 mt-4 font-semibold md:mt-5 bg-black px-2 rounded-x1 bg-opacity-30 
      md:bg-transparent md:static md:mx-0 md:flex gap-6">
        <a href="#About">
          <li className="text-md transition-all duration-300 p-1 md:p-0">About</li>
        </a>
        <a href="#Experience">
          <li className="text-md transition-all duration-300 p-1 md:p-0">Experience</li>
        </a>

        <a href="#Projects">
          <li className="text-md transition-all duration-300 p-1 md:p-0">Projects</li>
        </a>

        <a href="#Con">
          <li className="text-md transition-all duration-300 p-1 md:p-0">Contact</li>
        </a>
        <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
          <li className="text-md font-semibold px-3 py-1 border border-white rounded-md hover:bg-white hover:text-black duration-300 cursor-pointer">
            Resume
          </li>
        </a>
      </ul>
    </nav>
  );
};

export default Navbar;



