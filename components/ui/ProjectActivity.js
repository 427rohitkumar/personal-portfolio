import Image from 'next/image'
import { ExternalLink } from "@deemlol/next-icons";
import React from 'react'
import pr_library from '@/app/assets/site-images/Library-managent.png'

export const ProjectActivity = () => {
    return (
        <div className='w-full flex flex-col gap-32 lg:gap-56 lg:px-40 bg-bg-secondary mb-0 lg:mb-56 py-12 lg:py-0'>
            {/* =============== Row-1 ============== */}
            <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-0'>
                <div className='flex flex-col gap-4 pt-8 px-4'>
                    <h5 className='text-xs text-secondary'>Last-Projects</h5>
                    <h1 className='text-5xl lg:text-6xl font-extrabold lg:w-[90%] leading-14 lg:leading-18'>Take a look at the last project I’ve done</h1>
                    <a href='#' className='flex gap-2 items-center border-b-2 border-gray-600 w-fit'>Documentation Link <ExternalLink size={18} color="gray" /></a>
                </div>
                <div className='w-full flex justify-center px-4'>
                    <div className='w-full lg:w-[380px] h-[450px] bg-[#2D3341] grid grid-rows-2 rounded-md lg:mt-[-100px]'>
                        <div className='w-full p-4'>
                            <h1 className='text-2xl font-bold mt-4'>Library management application in react</h1>
                            <p className='text-xs py-2 mt-2'>Backend-focused developer skilled in building fast, secure, and scalable systems. I create reliable </p>
                        </div>
                        <div className='w-full overflow-hidden rounded-bl-md rounded-br-md'>
                            <Image src={pr_library} className='w-full object-contain' alt='libarary-management-project-image' />
                        </div>
                    </div>
                </div>
            </div>


            {/* =============== Row-2 ============== */}
            <div className='w-full flex flex-col lg:flex-row'>
                <div className='w-full flex align-top px-4 order-2 lg:order-1'>
                    <div className='w-full lg:w-[380px] h-[450px] bg-[#2D3341] grid grid-rows-2 rounded-md lg:mb-[-100px] lg:mt-12'>
                        <div className='w-full overflow-hidden rounded-tl-md rounded-tr-md flex'>
                            <Image src={pr_library} className='w-full' alt='libarary-management-project-image' />
                        </div>
                        <div className='w-full p-4'>
                            <h1 className='text-2xl font-bold mt-4'>Library management application in react</h1>
                            <p className='text-xs py-2 mt-2'>Backend-focused developer skilled in building fast, secure, and scalable systems. I create reliable </p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 mt-12 lg:mt-0 pb-20 px-4 order-1 lg:order-2'>
                    <h5 className='text-xs text-secondary'>Last-Projects</h5>
                    <h1 className='text-5xl lg:text-6xl font-extrabold lg:w-[90%] leading-14 lg:leading-18'>Take a look at the last project I’ve done</h1>
                    <a href='#' className='flex gap-2 items-center border-b-2 border-gray-600 w-fit'>Documentation Link <ExternalLink size={18} color="gray" /></a>
                </div>
            </div>
        </div>
    )
}
