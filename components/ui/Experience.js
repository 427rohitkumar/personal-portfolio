import React from 'react'

export const Experience = () => {
  return (
    <div className='w-full flex flex-col px-4 lg:px-40 bg-bg-secondary py-24 gap-8'>
     <div className='w-full grid lg:grid-cols-2 justify-items-end py-4 gap-8 lg:gap-0'>
        <div className='w-full'>
            <p className='text-sm'>Experience</p>
            <h3 className='text-4xl lg:text-6xl font-bold lg:leading-16 mt-4'>I’ve been developing website and back-end since 2021 </h3>
        </div>
        <div className='lg:w-[80%]'>
            <div className='flex justify-between px-1'> 
                <h3 className='text-5xl font-extrabold'>12<span className='text-lg text-secondary'>&nbsp;web-stites</span></h3>
                <h3 className='text-5xl font-extrabold'>5<span className='text-lg text-secondary'>&nbsp;Rest-API</span></h3>
            </div>
            <p className='text-secondary mt-3'>Since 2021, I’ve been actively working in web development and have built multiple real-world projects across Laravel, Next.js, and WordPress. I’ve gained strong hands-on experience by creating complete systems end-to-end, and I’m still learning every day to sharpen my skills and build more advanced applications.</p>
        </div>
     </div>
     <hr className='border-t border-gray-400 w-full'/>
    </div>
  )
}
