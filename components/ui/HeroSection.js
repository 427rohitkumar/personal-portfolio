import React from 'react'
import downArrow from '@/app/assets/site-images/down-arrow.png'
import heroImage from '@/app/assets/site-images/hero-section-image.png'
import Image from 'next/image'
import { Instagram,Github,Linkedin,ArrowRight  } from "@deemlol/next-icons";
import Link from 'next/link';



export const HeroSection = () => {
  return (
    <div className='w-full grid lg:grid-cols-2 lg:justify-items-end relative px-4 lg:px-40 border-b-2'>
        <div className='flex flex-col gap-2 lg:py-24 pt-12'>
            <hr className='border-t-4 border-white w-1/9'/>
            <h1 className='text-5xl lg:text-6xl font-extrabold leading-18 lg:leading-19 lg:w-full'>I’m Rohit, a <br/>Back-end Develper</h1>
            <p className='lg:w-10/12 lg:text-xs text-secondary'>Backend-focused developer skilled in building fast, secure, and scalable systems. I create reliable APIs, optimize databases, and deliver clean, efficient architecture for real-world applications.</p>
            <Image src={downArrow} width={60} className='mt-2' alt="Hero-Section-Down-Arrow" />
        </div>

        <Image src={heroImage} className='relative lg:absolute w-[600px] lg:w-[45%] mt-14 2xl:mt-[-150px] lg:mt-[-120px] lg:mr-[280px] z-[-1] rotate-6 border' alt='Hero-Section-Image'/>

        <div className='flex flex-col gap-12 lg:w-1/2 bg-bg-secondary lg:bg-transparent p-4 lg:py-18 mt-[-50px] lg:mt-0'>
            <div>
                <h3 className='text-gray-300 text-xl lg:text-lg font-semibold'>About-me</h3>
                <p className='text-secondary font-semibold text-sm lg:text-xs mt-2'>I am a backend developer specializing in Laravel and Spring Boot, with strong experience in building secure, scalable, and high-performance web applications. </p>
            </div>

            <div>
                <h3 className='text-gray-300 text-xl font-semibold'>My-Work</h3>
                <p className='text-secondary font-semibold text-sm lg:text-xs mt-2'>I have built a Library Management System using Laravel, a fast and modern business portfolio website using Next.js, and a complete e-commerce platform with WordPress. I also designed all project UIs in Figma, focusing on clean layouts and user-friendly flows.</p>
            </div>

            <div>
                <h3 className='text-gray-300 text-sm lg:text-xs font-semibold'>Follow-Me</h3>
                <div className='flex gap-4 mt-4'>
                   <Link href={"#"}>
                       <Instagram size={24} className='text-secondary' />
                   </Link>
                   <Link href={"#"}>
                       <Github size={24} className='text-secondary' />
                   </Link>
                   <Link href={"#"}>
                        <Linkedin size={24} className='text-secondary' />
                   </Link>  
                </div>
            </div>
        </div>
    </div>
  )
}
