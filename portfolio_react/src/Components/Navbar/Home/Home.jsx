import React from 'react';

const Home = () => {
  return (
    <div className="text-white flex flex-col md:flex-row w-full justify-between items-center p-10 md:p-20">
      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-3xl md:text-6xl font-bold leading-normal tracking-tighter">
          Hello, I am Komal
        </h1>
        <p className="text-sm md:text-2xl tracking-tight mt-4">
          I am an MCA student with a passion for creating engaging and interactive web experiences. 
          I specialize in Front-End Development, building responsive and visually appealing websites 
          using technologies like React, JavaScript, HTML, and CSS. I enjoy transforming ideas into 
          seamless digital experiences and continuously learning new tools and frameworks to stay updated 
          with the latest in web development.
        </p>
        <button className="mt-5 text-white py-2 px-3 text-sm md:text-lg md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Contact Me
        </button>
      </div>
      <div className="md:w-2/4 mt-8 md:mt-0 flex justify-center">
        <img 
          src="https://resumespice.com/wp-content/uploads/2022/10/1.png" 
          alt="Komal Profile" 
          className="w-64 h-64 md:w-80 md:h-80 rounded-lg object-cover shadow-lg"
        />
      </div>

    </div>
  )
}

export default Home;
