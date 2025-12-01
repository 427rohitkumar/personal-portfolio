"use client"
import React from 'react'
import { Instagram,Github,Linkedin,ArrowRight  } from "@deemlol/next-icons";
import { usePathname } from "next/navigation";
import Image from 'next/image';
import profileimg from '@/app/assets/site-images/profile_pick.png'
import Link from 'next/link';

const Footer = () => {
   const navItems = [
    { name: "About-Me", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blogs" },
  ];

 const pathname = usePathname();
  
  return (
    <div className='w-full flex flex-col py-10'>
      <div className='w-full flex flex-col lg:flex-row py-10 justify-between gap-8'>
         <div className='flex flex-col lg:flex-row gap-2 justify-center items-center'>
            <div className='w-40 h-40 bg-bg-primary rounded-full overflow-hidden'>
              <Image src={profileimg} alt='footer-profile-image' />
            </div>
            <div className='flex flex-col'>
                <h1 className='text-4xl font-extrabold text-center lg:text-start'>Rohit kumar</h1>
                <h5 className='text-lg mt-2 text-center lg:text-start'>Open for work - as a full stack <br/>web-developer</h5>
                <div className='flex gap-4 mt-6 justify-center lg:justify-start'>
                   <Link href={""}>
                       <Instagram size={24} color="#FFFFFF" />
                   </Link>
                   <Link href={""}>
                       <Github size={24} color="#FFFFFF" />
                   </Link>
                   <Link href={""}>
                        <Linkedin size={24} color="#FFFFFF" />
                   </Link>
                    
                   
                </div>
            </div>
         </div>

         <div className='flex flex-col justify-center items-center lg:items-start'>
            <div className='lg:flex gap-4 items-center'>
                <h1 className='text-4xl font-extrabold'>Get in touch</h1>
                <ArrowRight size={50} className='hidden lg:block text-primary'/>
            </div>
            <div className='mt-5 lg:p-2'>
                <h5 className='lg:text-start text-center'>Email Me</h5>
                <h3 className='text-3xl font-bold'>admin@gmail.com</h3>
            </div>
         </div>
      </div>

      <div className='w-full flex flex-col justify-center items-center gap-4 border-t border-gray-600 pt-4'>
       {/* Desktop Menu */}
        <ul className="flex gap-6 text-lg lg:text-[1.4rem] items-center">
          {navItems.map((item) => (
            <li
              key={item.path}
              className={`cursor-pointer transition
              ${
                pathname === item.path
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "hover:text-blue-600"
              }`}
            >
              {item.name}
            </li>
          ))}
        </ul>
        <p className='text-secondary'>Copy write @ 2025</p>
      </div>
    </div>
  )
}

export default Footer