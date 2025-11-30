import React from 'react'
import { CiLinkedin } from 'react-icons/ci'
import { FaGithub } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
const Footer = () => {
  return (
    <div 
      id="Footer"
      className="flex flex-col md:flex-row justify-around bg-[#465697] text-white p-10 md:p-12 items-center">
      <div className="mb-6 md:mb-0">
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">Feel Free to reach!</h3>
      </div>
      <ul className="text-sm md:text-xl space-y-4">
        <li className='flex items-center gap-2'>
          <MdOutlineEmail size={22} />
          <a 
            href="mailto:kumarikomal0701@gmail.com" 
            className="hover:underline"
          >
            kumarikomal0701@gmail.com
          </a>
        </li>
        <li className='flex items-center gap-2'>
          <CiLinkedin size={22} />
          <a 
            href="https://www.linkedin.com/in/kumari-komal-28317931a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:underline"
          >
            linkedin.com/in/kumari-komal-28317931a
          </a>
        </li>
        <li className='flex items-center gap-2'>
          <FaGithub size={22} />
          <a 
            href="https://github.com/kumarikomal07" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:underline"
          >
            github.com/kumarikomal07
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Footer

