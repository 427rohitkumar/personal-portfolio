"use client"
import React, { useRef, useState } from 'react'
import leftBack from '@/app/assets/site-images/black-arrow-toggle.svg'
import rightBack from '@/app/assets/site-images/blue-arrow-toggle.svg'
import Image from 'next/image'
import { ArrowRight } from "@deemlol/next-icons";
import pr_library from '@/app/assets/site-images/Library-managent.png'


export const ProjectSection = () => {

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  // --- Drag State ---
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftPos(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2; // drag speed
    scrollRef.current.scrollLeft = scrollLeftPos - walk;
  };

  const cards = [1,2,3,4,5,6];

  return (
    <div className='w-full px-4 lg:px-40 py-40 mb-10'>
        
      <div className='w-full flex justify-between items-center'>
        <h3 className='text-sm text-secondary px-1'>My Projects</h3>

        <div className='flex gap-5'>
          <button onClick={scrollLeft}>
            <Image src={leftBack} alt='left' className='w-10 lg:w-12' />
          </button>
          <button onClick={scrollRight}>
            <Image src={rightBack} alt='right' className='w-8 lg:w-10' />
          </button>
        </div>
      </div>

      <h1 className='text-6xl font-extrabold mt-4'>Digital Solutions I’ve Created</h1>

      {/* Scrollable + Draggable Gallery */}
      <section
        ref={scrollRef}
        className='w-full mt-12 flex gap-4 overflow-x-scroll scroll-smooth no-scrollbar cursor-grab active:cursor-grabbing'
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      > 
        {cards.map((item, i) => (
          <div
            key={i}
            className='min-w-[200px] w-[280px] lg:w-[400px] bg-bg-secondary rounded-md flex-shrink-0'
          >
            <div className='w-full overflow-hidden rounded-tl-md rounded-tr-md flex'>
                <Image src={pr_library} className='w-full' alt='libarary-management-project-image' />
            </div>
            <div className='w-full p-4'>
                <h1 className='text-2xl font-bold mt-4'>Library management application in react</h1>
                <p className='text-xs py-2 mt-2'>Backend-focused developer skilled in building fast, secure, and scalable systems. I create reliable </p>
            </div>
            <div className='w-full p-4'>
                <button className='border border-dotted border-gray-500 cursor-pointer bg-none w-fit flex gap-4 py-1 text-sm items-center pr-8 pl-4'>Take a Look <ArrowRight size={24} color="#FFFFFF" /></button>
            </div>
            
          </div>
        ))}
      </section>

    </div>
  )
}
