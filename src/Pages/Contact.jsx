import React, { useState } from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaPaperPlane, FaCheckCircle, FaClock, FaGlobe, FaHandshake, FaLightbulb, FaRocket, FaComments } from 'react-icons/fa'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in all required fields.')
      return
    }
    setError('')
    setSuccess(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <>
      <div className='relative w-full py-16 px-4 text-white overflow-hidden'>

        {/* Animated background orbs */}
        <div className='absolute top-40 -left-20 w-72 h-72 bg-[#ffb547]/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
        <div className='absolute bottom-40 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

        <div className='relative max-w-[1240px] mx-auto'>

          {/* Hero-style heading */}
          <div className='text-center'>
            <span className='inline-block px-4 py-1.5 rounded-full bg-[#ffb547]/15 border border-[#ffb547]/40 text-[#ffb547] text-xs font-bold uppercase tracking-widest mb-5 animate-[fadeIn_0.6s_ease-out]'>
              Get In Touch
            </span>
            <h1 className='md:text-5xl sm:text-4xl text-3xl font-black text-center bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_25px_rgba(255,181,71,0.4)] w-full'>
              Let&apos;s Work Together
            </h1>
            <p className='text-center text-gray-400 max-w-[650px] mx-auto mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
              Have a project in mind, need a collaborator, or just want to say hi? I&apos;d love to hear from you — drop a message below.
            </p>
          </div>

          {/* Quick stats bar */}
          <div className='mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[900px] mx-auto'>
            {[
              { icon: FaClock, label: 'Response Time', value: '< 24 hrs' },
              { icon: FaGlobe, label: 'Availability', value: 'Worldwide' },
              { icon: FaHandshake, label: 'Projects Done', value: '1+' },
              { icon: FaComments, label: 'Languages', value: 'EN / UR / PA' },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  style={{ animationDelay: `${i * 80}ms` }}
                  className='group bg-white/5 backdrop-blur-lg border border-white/15 rounded-xl p-4 text-center hover:bg-white/10 hover:-translate-y-1 hover:border-[#ffb547]/60 hover:shadow-[0_10px_25px_rgba(255,181,71,0.25)] transition-all duration-500 animate-[fadeIn_0.6s_ease-out]'
                >
                  <Icon className='mx-auto text-[#ffb547] mb-2 text-lg group-hover:scale-125 transition-transform duration-500' />
                  <p className='text-sm font-black text-white'>{stat.value}</p>
                  <p className='text-[10px] text-gray-400 uppercase tracking-wider mt-0.5'>{stat.label}</p>
                </div>
              )
            })}
          </div>

          <div className='mt-14 grid lg:grid-cols-2 gap-8 items-start'>

            {/* Contact Info + Socials */}
            <div className='space-y-6'>

              <div className='flex items-center gap-3 mb-2'>
                <div className='p-2.5 m-3 rounded-lg bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_15px_rgba(255,181,71,0.4)]'>
                  <FaHandshake size={18} />
                </div>
                <h2 className='text-xl font-bold text-gray-100'>
                  Contact Information
                </h2>
                <br />
              </div>

              {[
                { icon: FaEnvelope, title: 'Email', value: 'abdullah.khan9april2004@gmail.com', href: 'mailto:abdullah.khan9april2004@gmail.com' },
                { icon: FaPhoneAlt, title: 'Phone', value: '0370 9622241', href: 'tel:+923709622241' },
                { icon: FaMapMarkerAlt, title: 'Location', value: 'Pakistan', href: null },
              ].map((item) => {
                const Icon = item.icon
                const Wrapper = item.href ? 'a' : 'div'
                return (
                  <Wrapper
                    key={item.title}
                    {...(item.href ? { href: item.href } : {})}
                    className='flex items-center gap-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-5 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:-translate-y-1 hover:border-[#ffb547]/60 transition-all duration-500 group cursor-pointer'
                  >
                    <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 flex-shrink-0'>
                      <Icon size={20} />
                    </div>
                    <div className='min-w-0'>
                      <p className='text-[#ffb547] font-bold text-sm uppercase tracking-wider'>{item.title}</p>
                      <p className='text-gray-200 font-semibold group-hover:text-white transition-colors duration-300 break-words'>{item.value}</p>
                    </div>
                  </Wrapper>
                )
              })}

              {/* Socials */}
              <div className='pt-2'>
                <p className='text-xs uppercase tracking-widest text-gray-500 mb-3 font-bold'>Follow Me</p>
                <div className='flex items-center gap-3'>
                  {[
                    { icon: FaGithub, label: 'GitHub' },
                    { icon: FaLinkedin, label: 'LinkedIn' },
                    { icon: FaTwitter, label: 'Twitter' },
                  ].map((social, i) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={i}
                        href='#'
                        aria-label={social.label}
                        className='p-3 rounded-xl bg-white/5 border border-white/20 text-gray-300 hover:text-white hover:bg-gradient-to-br hover:from-[#ffb547] hover:to-purple-500 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(255,181,71,0.6)] transition-all duration-300 active:scale-95'
                      >
                        <Icon size={20} />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Why work with me */}
              <div className='mt-2 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:border-[#ffb547]/60 transition-all duration-500 group'>
                <div className='flex items-center gap-2 mb-4'>
                  <FaLightbulb className='text-[#ffb547] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500' size={18} />
                  <h3 className='text-sm font-bold text-gray-100 uppercase tracking-wider'>Why Work With Me</h3>
                </div>
                <ul className='space-y-3'>
                  {[
                    'Clean, maintainable, and scalable code',
                    'Design-first mindset with pixel-perfect UI',
                    'Fast communication & on-time delivery',
                    'Free revisions until you are 100% satisfied',
                  ].map((point, i) => (
                    <li key={i} className='flex items-start gap-2 text-xs text-gray-400 hover:text-gray-300 transition-colors duration-300'>
                      <FaCheckCircle className='text-[#ffb547] flex-shrink-0 mt-0.5' size={12} />
                      <span className='leading-relaxed'>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Contact Form */}
            <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:border-[#ffb547]/60 transition-all duration-500'>

              <div className='flex items-center gap-3 mb-6'>
                <div className='p-2.5 rounded-lg bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_15px_rgba(255,181,71,0.4)]'>
                  <FaPaperPlane size={18} />
                </div>
                <h2 className='text-xl font-bold text-gray-100'>Send a Message</h2>
              </div>

              <form className='space-y-5' onSubmit={handleSubmit}>

                <div className='grid sm:grid-cols-2 gap-5'>
                  <div className='group'>
                    <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                      Your Name <span className='text-red-400'>*</span>
                    </label>
                    <input
                      type='text'
                      placeholder='John Doe'
                      maxLength={60}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className='w-full p-3 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                    />
                  </div>

                  <div className='group'>
                    <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                      Your Email <span className='text-red-400'>*</span>
                    </label>
                    <input
                      type='email'
                      placeholder='john@example.com'
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className='w-full p-3 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                    />
                  </div>
                </div>

                <div className='group'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                    Subject
                  </label>
                  <input
                    type='text'
                    placeholder='Project inquiry, collaboration, etc.'
                    maxLength={100}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className='w-full p-3 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  />
                </div>

                <div className='group'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                    Message <span className='text-red-400'>*</span>
                  </label>
                  <textarea
                    rows='5'
                    placeholder='Tell me about your project...'
                    maxLength={800}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className='w-full p-3 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-500 outline-none resize-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  ></textarea>
                  <p className='text-[10px] text-gray-500 text-right mt-1'>{form.message.length}/800</p>
                </div>

                {error && (
                  <p className='text-xs text-red-400 font-semibold animate-pulse'>{error}</p>
                )}

                {success && (
                  <div className='flex items-center gap-2 p-3 rounded-lg bg-green-500/15 border border-green-500/40 text-green-300 text-sm animate-[fadeIn_0.4s_ease-out]'>
                    <FaCheckCircle />
                    <span>Message sent successfully! I&apos;ll get back to you within 24 hours.</span>
                  </div>
                )}

                <button
                  type='submit'
                  className='w-full text-black bg-green-300 py-3 rounded-lg font-bold transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95 flex items-center justify-center gap-2 group/btn'
                >
                  <FaPaperPlane size={14} className='group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300' />
                  Send Message
                </button>

                <p className='text-center text-[11px] text-gray-500'>
                  Your information is safe and will never be shared.
                </p>
              </form>

            </div>

          </div>

          {/* Bottom CTA strip */}
          <div className='mt-16 relative overflow-hidden bg-gradient-to-r from-[#ffb547]/15 via-purple-500/15 to-[#ffb547]/15 border border-[#ffb547]/30 rounded-2xl p-8 text-center hover:border-[#ffb547]/70 hover:shadow-[0_20px_60px_rgba(255,181,71,0.25)] transition-all duration-500 group'>
            <div className='absolute -top-10 -right-10 w-40 h-40 bg-[#ffb547]/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700'></div>
            <div className='absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700'></div>

            <div className='relative flex items-center justify-center gap-3 mb-2'>
              <FaRocket className='text-[#ffb547] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500' />
              <h3 className='text-xl md:text-2xl font-black text-white'>Prefer a Quick Chat?</h3>
            </div>
            <p className='relative text-gray-300 max-w-[600px] mx-auto mb-5 leading-relaxed'>
              Skip the form and reach out directly — I&apos;m just one message away.
            </p>
            <div className='relative flex flex-col sm:flex-row items-center justify-center gap-3'>
              <a
                href='mailto:abdullah.khan9april2004@gmail.com'
                className='flex items-center gap-2 text-black bg-green-300 px-6 py-2.5 rounded-lg font-bold transition-all duration-500 hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95'
              >
                <FaEnvelope size={14} />
                Email Me
              </a>
              <a
                href='tel:+923709622241'
                className='flex items-center gap-2 border border-[#ffb547]/60 text-[#ffb547] px-6 py-2.5 rounded-lg font-bold transition-all duration-500 hover:bg-[#ffb547] hover:text-black hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.4)] active:scale-95'
              >
                <FaPhoneAlt size={14} />
                Call Me
              </a>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}

export default Contact