import React from 'react'

const About = () => {
  return (
    <div className="text-white bg-black bg-opacity-30 shadow-xl rounded-lg p-12 mx-0 md:mx-20">
      <h2 className="text-2xl md:text-4xl font-bold text-center pb-6">About</h2>
      <div className="flex flex-col md:flex-row justify-center gap-10">
        <div className="w-80">
          <h1 className="text-xl md:text-2xl font-semibold">Frontend Developer</h1>
          <p className="text-sm md:text-md leading-tight mt-2">
            I’m a passionate Front-End Developer skilled in React, JavaScript, HTML, and CSS. I create responsive, interactive, 
            and user-friendly websites that look great on all devices. I focus on clean code, fast performance, and modern
             designs, while continuously learning new tools and frameworks to deliver high-quality web experiences.
          </p>
        </div>
        <div className="w-80">
          <h1 className="text-xl md:text-2xl font-semibold">Backend Developer</h1>
          <p className="text-sm md:text-md leading-tight mt-2">
           I am a Backend Developer skilled in building robust, scalable, and secure server-side applications. 
           I work with Node.js, Express, and MongoDB to design efficient APIs and manage databases.
          My focus is on data integrity, performance optimization, and seamless integration with front-end
          interfaces. I enjoy solving complex problems and ensuring applications run smoothly behind the scenes.
          </p>
        </div>
        <div className="w-80">
          <h1 className="text-xl md:text-2xl font-semibold">Web Developer</h1>
          <p className="text-sm md:text-md leading-tight mt-2">
            I am a Web Developer passionate about creating dynamic and
            responsive websites. I combine front-end technologies 
            (HTML, CSS, JavaScript, React) with back-end skills
             (Node.js, Express, MongoDB) to build complete web solutions.
              I focus on clean code, user-friendly interfaces, and 
              seamless performance, delivering websites that are both
               functional and visually appealing.
          </p>
        </div>

      </div>
    </div>
  )
}

export default About;
