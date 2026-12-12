import React from 'react'
import { ReactTyped } from "react-typed"
import { FaArrowRight, FaEnvelope, FaPhoneAlt } from "react-icons/fa"
import myPic from '../Images/abdullah.jpg'

const Hero = () => {
  return (
    <div className='relative text-white overflow-hidden'>
      <div className='relative max-w-[1200px] mx-auto px-4 pt-12 pb-10 md:pt-16 grid md:grid-cols-[1fr_1.1fr] gap-14 items-center'>

        {/* Left: arch photo with offset frame */}
        <div className='relative mx-auto w-[270px] sm:w-[340px]'>
          <div className='absolute inset-0 translate-x-5 translate-y-5 rounded-t-[999px] rounded-b-[2rem] border-2 border-[#ffb547]/60'></div>
          <div className='absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b from-[#ff3d7f]/40 to-[#ffb547]/30 blur-2xl'></div>
          <div className='relative aspect-[4/5] rounded-t-[999px] rounded-b-[2rem] overflow-hidden border border-white/20'>
            <img src={myPic} alt='Abdullah Khan' className='w-full h-full object-cover' />
            <div className='absolute inset-0 bg-gradient-to-t from-[#140905]/70 via-transparent to-transparent'></div>
            <p className='absolute bottom-4 inset-x-0 text-center text-xs font-bold uppercase tracking-[0.35em] text-[#ffe1a8]'>Abdullah Khan</p>
          </div>
          <div className='absolute -left-8 top-24 px-4 py-2 rounded-2xl bg-[#140905]/90 border border-[#ffb547]/30 backdrop-blur animate-floaty text-sm font-bold'>🎨 Graphic Designer</div>
          <div className='absolute -right-8 bottom-24 px-4 py-2 rounded-2xl bg-[#140905]/90 border border-[#ff3d7f]/30 backdrop-blur animate-floaty text-sm font-bold' style={{ animationDelay: '1.5s' }}>💻 Python · C++ · C#</div>
        </div>

        {/* Right: text */}
        <div>
          <p className='text-[#ffb547] font-mono text-sm tracking-widest'>&lt;hello world /&gt;</p>
          <h1 className='mt-3 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.95]'>
            I’m <span className='bg-gradient-to-r from-[#ffb547] via-[#ff7a1a] to-[#ff3d7f] bg-clip-text text-transparent'>Abdullah Khan</span>
          </h1>
          <div className='mt-5 text-xl sm:text-2xl font-semibold'>
            <ReactTyped
              className='text-[#ffb547]'
              strings={["Graphic Designer", "MS Word Expert", "Python Programmer", "C++ Developer", "C# Developer", "MERN Stack Developer"]}
              typeSpeed={45}
              backSpeed={35}
              loop
            />
          </div>
          <p className='mt-6 max-w-[540px] text-[#ffe1a8]/70 leading-relaxed text-base sm:text-lg'>
            I design eye-catching visuals and build clean software. From polished MS Word documents to programs in Python, C++ and C#, to full-stack web apps with the MERN stack, I turn ideas into work that looks great and runs well.
          </p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <a href='#contact' className='group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#140905] bg-gradient-to-r from-[#ffb547] to-[#ff3d7f] hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,61,127,0.55)] transition-all duration-300'>
              Let’s Work Together <FaArrowRight className='group-hover:translate-x-1.5 transition-transform' />
            </a>
            <a href='mailto:abdullah.khan9april2004@gmail.com' className='inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold border border-white/20 hover:border-[#ffb547] hover:text-[#ffb547] transition-all'><FaEnvelope /> Email</a>
            <a href='tel:+923709622241' className='inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold border border-white/20 hover:border-[#ff3d7f] hover:text-[#ff6b9d] transition-all'><FaPhoneAlt /> Call</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
