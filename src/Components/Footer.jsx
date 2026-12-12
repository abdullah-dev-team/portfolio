import React, { useState, useEffect } from 'react'
import { FaCode, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaHeart, FaArrowUp, FaReact } from 'react-icons/fa'

const Footer = () => {
  const [activeSection, setActiveSection] = useState('home')

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Track which section is in view (same logic as Navbar)
  useEffect(() => {
    const sectionIds = ['home', 'about', 'contact', 'registration', 'login']

    const handleScroll = () => {
      const scrollPos = window.scrollY + 150
      let current = 'home'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) {
          current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <footer className='relative w-full text-white overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-0 -left-20 w-72 h-72 bg-[#ffb547]/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-0 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      {/* Top gradient divider */}
      <div className='h-px w-full bg-gradient-to-r from-transparent via-[#ffb547]/40 to-transparent'></div>

      <div className='relative max-w-[1240px] mx-auto px-4 pt-14 pb-8'>

        {/* Main footer grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10'>

          {/* Brand column */}
          <div className='lg:col-span-1'>
            <button
              onClick={() => scrollToSection('home')}
              className='inline-flex items-center gap-2 text-2xl font-bold text-[#ffb547] hover:text-white transition-all duration-500 group mb-4'
            >
              <FaCode className='transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_#ffb547]' />
              <span className='group-hover:drop-shadow-[0_0_10px_#ffb547]'>PortFolio</span>
            </button>

            <p className='text-sm text-gray-400 leading-relaxed mt-2 hover:text-gray-300 transition-colors duration-500'>
              A passionate developer, designer, and AI student building clean, functional, and beautiful digital experiences.
              Let&apos;s create something amazing together.
            </p>

            {/* Socials */}
            <div className='flex items-center gap-2 mt-5'>
              {[
                { icon: FaGithub, label: 'GitHub', href: 'https://github.com/reehanshah33-collab/My-Portfolio' },
                { icon: FaLinkedin, label: 'LinkedIn', href: '#' },
                { icon: FaTwitter, label: 'Twitter', href: '#' },
              ].map((social, i) => {
                const Icon = social.icon
                return (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className='p-2.5 rounded-lg bg-white/5 border border-white/15 text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#ffb547] hover:to-purple-500 hover:border-transparent hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,181,71,0.5)] transition-all duration-300 active:scale-95'
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className='text-sm font-bold uppercase tracking-widest text-[#ffb547] mb-4'>
              Quick Links
            </h3>
            <ul className='space-y-2.5'>
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
                { id: 'registration', label: 'Registration' },
                { id: 'login', label: 'Login' },
              ].map((link) => {
                const isActive = activeSection === link.id
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className={`group inline-flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${isActive ? 'text-[#ffb547] font-semibold' : 'text-gray-400 hover:text-[#ffb547]'}`}
                    >
                      <span className='w-1 h-1 rounded-full bg-[#ffb547] opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
                      {link.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Services / What I Do */}
          <div>
            <h3 className='text-sm font-bold uppercase tracking-widest text-[#ffb547] mb-4'>
              What I Do
            </h3>
            <ul className='space-y-2.5'>
              {[
                'Graphic Designing',
                'MS Word Documents',
                'Python Programming',
                'C++ Programming',
                'C# Development',
              'MERN Stack Development',
              ].map((service, i) => (
                <li
                  key={i}
                  className='text-sm text-gray-400 hover:text-[#ffb547] hover:translate-x-1 transition-all duration-300 cursor-default'
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className='text-sm font-bold uppercase tracking-widest text-[#ffb547] mb-4'>
              Get In Touch
            </h3>
            <ul className='space-y-3'>
              {[
                { icon: FaEnvelope, text: 'abdullah.khan9april2004@gmail.com', href: 'mailto:abdullah.khan9april2004@gmail.com' },
                { icon: FaPhoneAlt, text: '0370 9622241', href: 'tel:+923709622241' },
                { icon: FaMapMarkerAlt, text: 'Pakistan', href: null },
              ].map((item, i) => {
                const Icon = item.icon
                const Wrapper = item.href ? 'a' : 'div'
                return (
                  <li key={i}>
                    <Wrapper
                      {...(item.href ? { href: item.href } : {})}
                      className='group flex items-center gap-3 text-sm text-gray-400 hover:text-[#ffb547] transition-colors duration-300'
                    >
                      <span className='p-1.5 rounded-md bg-white/5 border border-white/10 text-[#ffb547] group-hover:scale-110 group-hover:bg-[#ffb547]/15 transition-all duration-300 flex-shrink-0'>
                        <Icon size={12} />
                      </span>
                      <span className='break-words'>{item.text}</span>
                    </Wrapper>
                  </li>
                )
              })}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className='mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4'>

          <p className='text-xs text-gray-500 text-center sm:text-left flex items-center gap-1.5 flex-wrap justify-center sm:justify-start'>
            © {currentYear} Abdullah Khan. Built with
            <FaHeart className='text-red-500 animate-pulse' size={10} />
            using React
            <FaReact className='text-[#61dafb] animate-[spin_2s_linear_infinite]' size={12} />
            &amp; Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            aria-label='Back to top'
            className='group flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#ffb547] transition-colors duration-300'
          >
            Back to Top
            <span className='p-2 rounded-lg bg-white/5 border border-white/15 group-hover:bg-gradient-to-br group-hover:from-[#ffb547] group-hover:to-purple-500 group-hover:text-white group-hover:border-transparent group-hover:-translate-y-1 group-hover:shadow-[0_0_15px_rgba(255,181,71,0.5)] transition-all duration-300'>
              <FaArrowUp size={12} />
            </span>
          </button>

        </div>

      </div>
    </footer>
  )
}

export default Footer