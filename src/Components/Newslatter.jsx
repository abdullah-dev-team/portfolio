import React, { useState } from 'react'
import { FaEnvelope, FaCheckCircle, FaBell, FaRocket, FaGift } from 'react-icons/fa'

const Newslatter = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSuccess(true)
    setEmail('')
    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <div className='relative w-full py-16 text-white px-4 overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-10 -left-20 w-72 h-72 bg-[#ffb547]/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-10 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      <div className='relative max-w-[1240px] mx-auto'>

        <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 md:p-10 shadow-xl shadow-purple-900/30 hover:border-[#ffb547]/60 hover:shadow-[0_20px_50px_rgba(255,181,71,0.2)] transition-all duration-500 group'>

          <div className='grid lg:grid-cols-3 gap-8 items-center'>

            <div className='lg:col-span-2'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='p-2.5 rounded-lg bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_15px_rgba(255,181,71,0.4)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                  <FaBell size={18} />
                </div>
                <span className='text-xs font-bold uppercase tracking-widest text-[#ffb547]'>
                  Newsletter
                </span>
              </div>

              <h1 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2 bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_20px_rgba(255,181,71,0.3)]'>
                Sign up For Free
              </h1>
              <p className='text-gray-300 font-semibold text-lg hover:text-[#ffb547] transition-colors duration-500'>
                Stay in the loop — no noise, just the good stuff.
              </p>
              <p className='text-gray-400 mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
                Join my newsletter to get a behind-the-scenes look at what I&apos;m building, designing, and learning.
                Every issue includes fresh project breakdowns, design tips, MERN Stack insights, and curated resources
                I genuinely find useful — delivered straight to your inbox. Whether you&apos;re a fellow developer,
                a designer, or just curious about AI and tech, there&apos;s something here for you. No spam, no fluff,
                just honest updates from one builder to another.
              </p>

              {/* Perks row */}
              <div className='flex flex-wrap gap-4 mt-6'>
                {[
                  { icon: FaRocket, text: 'Weekly updates' },
                  { icon: FaGift, text: 'Free resources' },
                  { icon: FaCheckCircle, text: 'No spam, ever' },
                ].map((perk, i) => {
                  const Icon = perk.icon
                  return (
                    <div key={i} className='flex items-center gap-2 text-xs text-gray-400 hover:text-[#ffb547] transition-colors duration-300'>
                      <Icon className='text-[#ffb547] flex-shrink-0' size={12} />
                      <span>{perk.text}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className='flex flex-col items-center justify-center gap-4'>
              <form onSubmit={handleSubmit} className='w-full space-y-3'>
                <div className='relative w-full'>
                  <FaEnvelope className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm' />
                  <input
                    className='p-3 pl-9 w-full rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                    type="email"
                    placeholder='Enter your E-mail'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {error && (
                  <p className='text-xs text-red-400 font-semibold animate-pulse'>{error}</p>
                )}

                {success && (
                  <div className='flex items-center gap-2 p-2.5 rounded-lg bg-green-500/15 border border-green-500/40 text-green-300 text-xs animate-[fadeIn_0.4s_ease-out]'>
                    <FaCheckCircle size={12} />
                    <span>Subscribed! Check your inbox soon.</span>
                  </div>
                )}

                <button
                  type='submit'
                  className='group/btn bg-green-300 text-black rounded-lg font-bold w-full px-6 py-3 transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95 flex items-center justify-center gap-2'
                >
                  <FaBell size={14} className='group-hover/btn:rotate-12 transition-transform duration-300' />
                  Notification
                </button>

                <p className='text-center text-[10px] text-gray-500'>
                  Join 100+ subscribers. Unsubscribe anytime.
                </p>
              </form>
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
    </div>
  )
}

export default Newslatter