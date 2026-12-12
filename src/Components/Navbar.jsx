import React, { useState, useEffect } from 'react'
import { HiMenuAlt4 } from "react-icons/hi"
import { IoClose } from "react-icons/io5"
import face from '../Images/abdullah-small.jpg'

const Navbar = () => {
  const [menu, openMenu] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const changeState = () => openMenu(!menu)

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    openMenu(false)
  }

  useEffect(() => {
    const sectionIds = ['home', 'about', 'contact', 'registration', 'login']
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const scrollPos = window.scrollY + 150
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'Contact', id: 'contact' },
    { label: 'About', id: 'about' },
    { label: 'Registration', id: 'registration' },
    { label: 'Login', id: 'login' },
  ]

  return (
    <div className={`sticky z-50 w-full px-3 transition-all duration-500 ${scrolled ? 'top-3' : 'top-0 pt-4'}`}>
      <div className={`relative mx-auto max-w-[1100px] flex items-center justify-between h-16 pl-3 pr-2 rounded-full border transition-all duration-500 ${scrolled ? 'bg-[#140905]/85 backdrop-blur-xl border-[#ffb547]/25 shadow-[0_15px_40px_-15px_rgba(255,61,127,0.5)]' : 'bg-white/[0.03] backdrop-blur-md border-white/10'}`}>

        {/* Logo monogram */}
        <button onClick={() => scrollToSection('home')} className='flex items-center gap-3 group'>
          <span className='w-11 h-11 rounded-full p-[2px] bg-gradient-to-br from-[#ffb547] via-[#ff7a1a] to-[#ff3d7f] group-hover:rotate-[360deg] transition-transform duration-700'>
            <img src={face} alt='AK' className='w-full h-full rounded-full object-cover' />
          </span>
          <span className='hidden sm:block text-left leading-tight'>
            <span className='block text-white font-extrabold tracking-wide'>Abdullah Khan</span>
            <span className='block text-[10px] uppercase tracking-[0.3em] text-[#ffb547]'>Designer & Coder</span>
          </span>
        </button>

        {/* Desktop links */}
        <ul className='hidden md:flex items-center gap-1 p-1 rounded-full bg-black/30'>
          {links.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${isActive ? 'bg-gradient-to-r from-[#ffb547] to-[#ff3d7f] text-[#140905] shadow-[0_5px_20px_rgba(255,61,127,0.45)]' : 'text-[#ffe1a8]/80 hover:text-white hover:bg-white/10'}`}
                >
                  {link.label}
                </button>
              </li>
            )
          })}
        </ul>

        <button onClick={() => scrollToSection('contact')} className='hidden md:block px-5 py-2.5 rounded-full text-sm font-bold text-white border border-[#ff3d7f]/60 hover:bg-[#ff3d7f] transition-all duration-300'>
          Hire Me
        </button>

        {/* Mobile toggle */}
        <button onClick={changeState} className='md:hidden w-11 h-11 rounded-full grid place-items-center bg-gradient-to-br from-[#ffb547] to-[#ff3d7f] text-[#140905]'>
          {menu ? <IoClose size={24} /> : <HiMenuAlt4 size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`md:hidden mx-auto max-w-[1100px] mt-2 rounded-3xl overflow-hidden bg-[#140905]/95 backdrop-blur-xl border border-[#ffb547]/20 transition-all duration-500 ${menu ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-transparent'}`}>
        <ul className='p-3 grid gap-1'>
          {links.map((link, i) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-left font-semibold transition-all ${isActive ? 'bg-gradient-to-r from-[#ffb547]/25 to-[#ff3d7f]/25 text-white' : 'text-[#ffe1a8]/80 hover:bg-white/5'}`}
                >
                  <span className='text-xs text-[#ff3d7f] font-mono'>0{i + 1}</span>
                  {link.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default Navbar
