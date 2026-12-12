import React from 'react'
import { FaGithub, FaExternalLinkAlt, FaArrowRight, FaCode, FaPalette, FaBrain, FaReact, FaNodeJs, FaDatabase, FaCss3Alt, FaHtml5, FaJs } from 'react-icons/fa'
import { SiMongodb, SiTailwindcss, SiExpress, SiCplusplus, SiFigma } from 'react-icons/si'

const Cards = () => {
  const projects = [
    {
      id: 1,
      title: 'School Management System',
      description:
        'A full-featured management system built with C++ that streamlines student records, attendance, and grading. Demonstrates strong OOP fundamentals and clean architecture.',
      icon: FaCode,
      gradient: 'from-[#ffb547] to-blue-500',
      tech: [SiCplusplus, FaDatabase],
      techNames: ['C++', 'OOP'],
      category: 'Software',
      live: '#',
      github: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'MERN E-Commerce Platform',
      description:
        'A responsive full-stack shopping experience with authentication, cart management, and secure checkout. Built with the complete MERN stack and modern UI patterns.',
      icon: FaReact,
      gradient: 'from-purple-500 to-pink-500',
      tech: [FaReact, FaNodeJs, SiMongodb, SiExpress],
      techNames: ['React', 'Node', 'MongoDB', 'Express'],
      category: 'Web App',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 3,
      title: 'Graphic Design Portfolio',
      description:
        'A curated collection of brand identities, social media creatives, and logo designs. Focused on visual storytelling and user-centered design principles.',
      icon: FaPalette,
      gradient: 'from-amber-400 to-orange-500',
      tech: [SiFigma, FaCss3Alt],
      techNames: ['Figma', 'CSS'],
      category: 'Design',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'AI Chat Assistant',
      description:
        'An AI-powered chatbot interface exploring natural language processing concepts. Built as part of my BS Artificial Intelligence coursework with a clean, modern UI.',
      icon: FaBrain,
      gradient: 'from-emerald-400 to-teal-500',
      tech: [FaJs, SiTailwindcss, FaBrain],
      techNames: ['JavaScript', 'Tailwind', 'AI'],
      category: 'AI / ML',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description:
        'This very portfolio — designed and built from scratch with React, Tailwind CSS, and a focus on smooth animations, glassmorphism, and a premium dark theme.',
      icon: FaCode,
      gradient: 'from-[#ffb547] to-purple-500',
      tech: [FaReact, SiTailwindcss, FaHtml5],
      techNames: ['React', 'Tailwind', 'HTML'],
      category: 'Web App',
      live: '#',
      github: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Weather Dashboard',
      description:
        'A clean weather app that fetches real-time data from a public API, with animated weather icons, location search, and a responsive layout for all devices.',
      icon: FaJs,
      gradient: 'from-sky-400 to-blue-600',
      tech: [FaJs, FaCss3Alt, FaHtml5],
      techNames: ['JavaScript', 'CSS', 'HTML'],
      category: 'Web App',
      live: '#',
      github: '#',
      featured: false,
    },
  ]

  return (
    <div className='relative w-full py-16 px-4 text-white overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-20 -left-20 w-72 h-72 bg-[#ffb547]/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-20 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      <div className='relative max-w-[1240px] mx-auto'>

        {/* Header */}
        <div className='text-center'>
          <span className='inline-block px-4 py-1.5 rounded-full bg-[#ffb547]/15 border border-[#ffb547]/40 text-[#ffb547] text-xs font-bold uppercase tracking-widest mb-5'>
            My Work
          </span>
          <h1 className='md:text-5xl sm:text-4xl text-3xl font-black text-center bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_25px_rgba(255,181,71,0.4)] w-full'>
            Featured Projects
          </h1>
          <p className='text-gray-400 max-w-[650px] mx-auto mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
            A selection of projects that showcase my skills in full-stack development, design, and AI — each built with care,
            clean code, and attention to detail.
          </p>
        </div>

        {/* Cards Grid */}
        <div className='mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className='group relative bg-white/5 backdrop-blur-lg border border-white/15 rounded-2xl p-6 shadow-xl shadow-purple-900/30 hover:shadow-[0_25px_60px_rgba(255,181,71,0.3)] hover:-translate-y-2 hover:border-[#ffb547]/60 transition-all duration-500 overflow-hidden'
              >

                {/* Gradient glow on hover */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 rounded-full blur-3xl transition-opacity duration-700 pointer-events-none`}></div>

                {/* Featured badge */}
                {project.featured && (
                  <span className='absolute top-4 right-4 px-2.5 py-1 rounded-full bg-[#ffb547]/20 border border-[#ffb547]/50 text-[#ffb547] text-[10px] font-bold uppercase tracking-wider'>
                    Featured
                  </span>
                )}

                {/* Icon */}
                <div className={`relative p-3 w-fit rounded-xl bg-gradient-to-br ${project.gradient} text-white shadow-[0_0_20px_rgba(255,181,71,0.4)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 mb-5`}>
                  <Icon size={22} />
                </div>

                {/* Category */}
                <p className='relative text-[10px] uppercase tracking-widest text-[#ffb547] font-bold mb-2'>
                  {project.category}
                </p>

                {/* Title */}
                <h3 className='relative text-xl font-bold text-gray-100 mb-3 group-hover:text-[#ffb547] transition-colors duration-300'>
                  {project.title}
                </h3>

                {/* Description */}
                <p className='relative text-sm text-gray-400 leading-relaxed mb-5 group-hover:text-gray-300 transition-colors duration-300'>
                  {project.description}
                </p>

                {/* Tech stack icons */}
                <div className='relative flex items-center gap-2 mb-5'>
                  {project.tech.map((TechIcon, i) => (
                    <div
                      key={i}
                      title={project.techNames[i]}
                      className='p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-[#ffb547] hover:border-[#ffb547]/50 hover:scale-110 transition-all duration-300'
                    >
                      <TechIcon size={14} />
                    </div>
                  ))}
                  <span className='text-xs text-gray-500 ml-1'>{project.techNames.join(' · ')}</span>
                </div>

                {/* Action buttons */}
                <div className='relative flex items-center justify-between pt-4 border-t border-white/10'>
                  <a
                    href={project.github}
                    aria-label={`View ${project.title} source code`}
                    className='flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-[#ffb547] transition-colors duration-300'
                  >
                    <FaGithub size={14} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    aria-label={`View ${project.title} live`}
                    className='group/link flex items-center gap-1.5 text-xs font-bold text-[#ffb547] hover:text-purple-400 transition-colors duration-300'
                  >
                    View Project
                    <FaArrowRight size={12} className='group-hover/link:translate-x-1 transition-transform duration-300' />
                  </a>
                </div>

              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className='mt-14 text-center'>
          <a
            href='/contact'
            className='group/btn inline-flex items-center gap-2 text-black bg-green-300 px-8 py-3 rounded-lg font-bold transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95'
          >
            Have a Project in Mind?
            <FaExternalLinkAlt size={12} className='group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300' />
          </a>
        </div>

      </div>
    </div>
  )
}

export default Cards