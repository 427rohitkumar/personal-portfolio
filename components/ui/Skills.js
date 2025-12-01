"use client"



import React, { useRef, useState } from 'react'
import leftBack from '@/app/assets/site-images/black-arrow-toggle.svg'
import rightBack from '@/app/assets/site-images/blue-arrow-toggle.svg'
import js from '@/app/assets/site-images/JS.svg'
import java from '@/app/assets/site-images/Java.svg'
import php from '@/app/assets/site-images/php.svg'
import design from '@/app/assets/site-images/design.svg'

import Image from 'next/image'

export const Skills = () => {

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
    <div className='w-full px-4 lg:px-40 py-24 lg:py-40 mb-40'>
        
      <div className='w-full flex justify-between items-center'>
        <h3 className='text-sm text-secondary px-1'>My Skills</h3>

        <div className='flex gap-5'>
          <button onClick={scrollLeft}>
            <Image src={leftBack} alt='left' className='w-10 lg:w-12' />
          </button>
          <button onClick={scrollRight}>
            <Image src={rightBack} alt='right' className='w-8 lg:w-10' />
          </button>
        </div>
      </div>

      <h1 className='text-5xl font-extrabold mt-4'>My extensive list of skills</h1>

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
            className='min-w-[250px] max-w-[280px] h-80 bg-bg-secondary rounded-md flex-shrink-0 p-8'
          >
            <Image src={js} className='w-14' alt='skill-icon-JS' />
            <h1 className='text-2xl font-bold mt-2 line-clamp-2'>JavaScript & Next.js</h1>
            <p className='text-md text-secondary mt-2 line-clamp-4'>
              Backend-focused developer skilled in building fast, secure, and scalable systems.
            </p>
            <h3 className='mt-2'>Read more..</h3>
          </div>
        ))}
      </section>

    </div>
  )
}
