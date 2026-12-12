import React, { useState } from 'react'
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUserPlus, FaCheckCircle, FaShieldAlt, FaRocket, FaStar } from 'react-icons/fa'

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  return (
    <div className='relative w-full py-16 px-4 text-white overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-20 -left-20 w-72 h-72 bg-[#ffb547]/20 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      <div className='relative max-w-[1240px] mx-auto'>

        <h1 className='md:text-4xl sm:text-3xl text-2xl font-black text-center bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_25px_rgba(255,181,71,0.4)] w-full'>
          Registration
        </h1>

        <p className='text-center text-gray-400 max-w-[600px] mx-auto mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
          Join a growing community of creators, developers, and AI enthusiasts. Create your free account and start exploring today.
        </p>

        <div className='mt-12 grid lg:grid-cols-2 gap-8 items-start max-w-[1100px] mx-auto'>

          {/* ===== LEFT: Benefits Panel ===== */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:border-[#ffb547]/60 hover:shadow-[0_20px_50px_rgba(255,181,71,0.25)] transition-all duration-500 group h-full'>

            <div className='flex items-center gap-3 mb-6'>
              <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                <FaRocket size={22} />
              </div>
              <h2 className='text-2xl font-bold text-gray-100 group-hover:text-[#ffb547] transition-colors duration-500'>
                Join the Journey
              </h2>
            </div>

            <p className='text-gray-400 leading-relaxed mb-8 hover:text-gray-300 transition-colors duration-500'>
              Create your free account to unlock exclusive content, project updates, and connect directly with me.
            </p>

            <div className='space-y-5'>
              {[
                {
                  icon: FaCheckCircle,
                  title: 'Free Forever',
                  desc: 'No credit card required. Sign up in seconds.',
                },
                {
                  icon: FaShieldAlt,
                  title: 'Secure & Private',
                  desc: 'Your data is encrypted and never shared.',
                },
                {
                  icon: FaStar,
                  title: 'Exclusive Access',
                  desc: 'Get early access to projects, blogs, and resources.',
                },
              ].map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div
                    key={benefit.title}
                    className='flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#ffb547]/50 hover:translate-x-1 transition-all duration-300 group/item'
                  >
                    <div className='p-2 rounded-lg bg-[#ffb547]/15 text-[#ffb547] group-hover/item:scale-110 group-hover/item:bg-[#ffb547]/25 transition-all duration-300'>
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className='font-bold text-gray-200 text-sm group-hover/item:text-[#ffb547] transition-colors duration-300'>
                        {benefit.title}
                      </h3>
                      <p className='text-xs text-gray-400 mt-1 leading-relaxed'>
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Trust badge */}
            <div className='mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-gray-400'>
              <FaCheckCircle className='text-[#ffb547]' />
              <span>Trusted by 100+ users worldwide</span>
            </div>

          </div>

          {/* ===== RIGHT: Registration Form ===== */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:border-[#ffb547]/60 transition-all duration-500'>

            <div className='flex items-center justify-center gap-3 mb-8'>
              <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)]'>
                <FaUserPlus size={22} />
              </div>
              <h2 className='text-2xl font-bold text-gray-100'>Create Account</h2>
            </div>

            <form className='space-y-5'>

              {/* Full Name */}
              <div className='group'>
                <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                  Full Name
                </label>
                <div className='relative'>
                  <FaUser className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ffb547] transition-colors duration-300' size={16} />
                  <input
                    type='text'
                    placeholder='Enter your full name'
                    className='w-full p-3 pl-10 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  />
                </div>
              </div>

              {/* Email */}
              <div className='group'>
                <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                  Email Address
                </label>
                <div className='relative'>
                  <FaEnvelope className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ffb547] transition-colors duration-300' size={16} />
                  <input
                    type='email'
                    placeholder='Enter your email'
                    className='w-full p-3 pl-10 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  />
                </div>
              </div>

              {/* Password */}
              <div className='group'>
                <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                  Password
                </label>
                <div className='relative'>
                  <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ffb547] transition-colors duration-300' size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Create a password'
                    className='w-full p-3 pl-10 pr-10 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ffb547] transition-colors duration-300'
                  >
                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className='group'>
                <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                  Confirm Password
                </label>
                <div className='relative'>
                  <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ffb547] transition-colors duration-300' size={16} />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder='Confirm your password'
                    className='w-full p-3 pl-10 pr-10 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_20px_rgba(255,181,71,0.4)] focus:scale-[1.02] hover:border-[#ffb547]/70'
                  />
                  <button
                    type='button'
                    onClick={() => setShowConfirm(!showConfirm)}
                    className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ffb547] transition-colors duration-300'
                  >
                    {showConfirm ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                  </button>
                </div>
              </div>

              {/* Terms checkbox */}
              <label className='flex items-center gap-2 text-sm text-gray-300 cursor-pointer group/check'>
                <input
                  type='checkbox'
                  className='accent-[#ffb547] w-4 h-4 cursor-pointer'
                />
                <span className='group-hover/check:text-[#ffb547] transition-colors duration-300'>
                  I agree to the Terms &amp; Conditions
                </span>
              </label>

              {/* Submit */}
              <button
                type='submit'
                className='w-full text-black bg-green-300 py-3 rounded-lg font-bold transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95'
              >
                Register Now
              </button>

            </form>

            <p className='text-center text-gray-400 text-sm mt-6'>
              Already have an account?{' '}
              <a href='#login' className='text-[#ffb547] font-semibold hover:text-purple-400 transition-colors duration-300'>
                Login here
              </a>
            </p>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Registration