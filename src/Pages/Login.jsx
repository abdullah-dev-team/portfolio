import React, { useState, useEffect } from 'react'
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaSignInAlt, FaCheckCircle, FaShieldAlt, FaGoogle, FaGithub, FaLinkedin, FaQuoteLeft, FaStar, FaPaperPlane, FaTimes, FaTrash } from 'react-icons/fa'

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)

  // Load reviews from localStorage (or seed with one default review)
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_reviews_v2')
      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          name: 'Rehan Shah',
          role: 'Client',
          text: "Abdullah's portfolio is a perfect blend of clean code and stunning design. Every project feels polished and thoughtful.",
          rating: 5,
        },
        {
          id: 2,
          name: 'Zohaib',
          role: 'Client',
          text: "Great work and very professional. Abdullah delivered clean designs on time and was easy to work with. Highly recommended!",
          rating: 5,
        },
      ]
    } catch {
      return []
    }
  })

  // Form state for new review
  const [form, setForm] = useState({ name: '', role: 'Client', text: '', rating: 5 })
  const [error, setError] = useState('')

  // Persist reviews to localStorage on every change
  useEffect(() => {
    localStorage.setItem('portfolio_reviews_v2', JSON.stringify(reviews))
  }, [reviews])

  const handleSubmitReview = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.text.trim()) {
      setError('Please fill in your name and review.')
      return
    }
    const newReview = {
      id: Date.now(),
      name: form.name.trim(),
      role: form.role.trim() || 'Client',
      text: form.text.trim(),
      rating: form.rating,
    }
    setReviews([newReview, ...reviews])
    setForm({ name: '', role: 'Client', text: '', rating: 5 })
    setError('')
    setShowReviewForm(false)
  }

  const handleDeleteReview = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setReviews(reviews.filter((r) => r.id !== id))
    }
  }

  return (
    <div className='relative w-full py-16 px-4 text-white overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-20 -left-20 w-72 h-72 bg-[#ffb547]/20 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      <div className='relative max-w-[1240px] mx-auto'>

        <h1 className='md:text-4xl sm:text-3xl text-2xl font-black text-center bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_25px_rgba(255,181,71,0.4)] w-full'>
          Login
        </h1>

        <p className='text-center text-gray-400 max-w-[600px] mx-auto mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
          Welcome back! Sign in to continue exploring projects, insights, and new ideas.
        </p>

        <div className='mt-12 grid lg:grid-cols-2 gap-8 items-start max-w-[1100px] mx-auto'>

          {/* ===== LEFT: Live Reviews Panel ===== */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:border-[#ffb547]/60 hover:shadow-[0_20px_50px_rgba(255,181,71,0.25)] transition-all duration-500 group h-full'>

            <div className='flex items-center justify-between gap-3 mb-6'>
              <div className='flex items-center gap-3'>
                <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                  <FaQuoteLeft size={20} />
                </div>
                <h2 className='text-2xl font-bold text-gray-100 group-hover:text-[#ffb547] transition-colors duration-500'>
                  Client Reviews
                </h2>
              </div>
              <button
                onClick={() => { setShowReviewForm(!showReviewForm); setError('') }}
                className='flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg bg-[#ffb547]/15 text-[#ffb547] border border-[#ffb547]/40 hover:bg-[#ffb547] hover:text-black hover:scale-105 transition-all duration-300 active:scale-95'
              >
                {showReviewForm ? <><FaTimes size={12} /> Cancel</> : <><FaPaperPlane size={12} /> Write Review</>}
              </button>
            </div>

            {/* Review Form (slides open) */}
            <div className={`overflow-hidden transition-all duration-500 ${showReviewForm ? 'max-h-[520px] opacity-100 mb-6' : 'max-h-0 opacity-0 mb-0'}`}>
              <form onSubmit={handleSubmitReview} className='p-5 rounded-xl bg-white/5 border border-[#ffb547]/30 space-y-3'>

                <div className='grid grid-cols-2 gap-3'>
                  <input
                    type='text'
                    placeholder='Your name'
                    maxLength={50}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className='w-full p-2.5 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none text-sm transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_15px_rgba(255,181,71,0.4)]'
                  />
                  <input
                    type='text'
                    placeholder='Your role (e.g. Client)'
                    maxLength={30}
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className='w-full p-2.5 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none text-sm transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_15px_rgba(255,181,71,0.4)]'
                  />
                </div>

                <textarea
                  rows='3'
                  placeholder='Write your review...'
                  maxLength={500}
                  value={form.text}
                  onChange={(e) => setForm({ ...form, text: e.target.value })}
                  className='w-full p-2.5 rounded-lg text-white bg-white/5 border border-white/30 placeholder-gray-400 outline-none text-sm resize-none transition-all duration-300 focus:border-[#ffb547] focus:bg-white/10 focus:shadow-[0_0_15px_rgba(255,181,71,0.4)]'
                ></textarea>

                {/* Star rating picker */}
                <div className='flex items-center gap-2'>
                  <span className='text-xs text-gray-400'>Rating:</span>
                  <div className='flex gap-1'>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type='button'
                        onClick={() => setForm({ ...form, rating: star })}
                        className='transition-transform duration-200 hover:scale-125 active:scale-90'
                      >
                        <FaStar
                          size={16}
                          className={star <= form.rating ? 'text-yellow-400' : 'text-gray-600'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <p className='text-xs text-red-400 font-semibold animate-pulse'>{error}</p>
                )}

                <button
                  type='submit'
                  className='w-full text-black bg-green-300 py-2.5 rounded-lg font-bold text-sm transition-all duration-500 hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:shadow-[0_10px_25px_rgba(255,181,71,0.5)] active:scale-95'
                >
                  Submit Review
                </button>
              </form>
            </div>

            {/* Reviews List */}
            <div className='space-y-4 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar'>
              {reviews.length === 0 ? (
                <p className='text-center text-gray-500 text-sm py-8'>No reviews yet. Be the first to write one!</p>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review.id}
                    className='relative group/review p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#ffb547]/50 hover:-translate-y-0.5 transition-all duration-500 animate-[fadeIn_0.5s_ease-out]'
                  >
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      aria-label='Delete review'
                      className='absolute top-3 right-3 p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 opacity-0 group-hover/review:opacity-100 hover:bg-red-500 hover:text-white hover:border-red-500 hover:scale-110 transition-all duration-300 active:scale-90'
                    >
                      <FaTrash size={12} />
                    </button>

                    <p className='text-sm text-gray-300 italic leading-relaxed mb-4 pr-8'>
                      &quot;{review.text}&quot;
                    </p>
                    <div className='flex items-center gap-3'>
                      <div className='w-9 h-9 rounded-full bg-gradient-to-br from-[#ffb547] to-purple-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0'>
                        {review.name.charAt(0).toUpperCase()}
                      </div>
                      <div className='flex-1'>
                        <p className='text-sm font-bold text-gray-200 leading-tight'>{review.name}</p>
                        <p className='text-[11px] text-gray-500'>{review.role}</p>
                      </div>
                      <div className='flex gap-0.5'>
                        {[...Array(5)].map((_, s) => (
                          <FaStar key={s} size={11} className={s < review.rating ? 'text-yellow-400' : 'text-gray-600'} />
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Trust indicators */}
            <div className='space-y-3 mt-6 pt-5 border-t border-white/10'>
              {[
                { icon: FaShieldAlt, text: 'Bank-level security & encryption' },
                { icon: FaCheckCircle, text: 'Your data is never shared or sold' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className='flex items-center gap-3 text-xs text-gray-400 hover:text-gray-300 transition-colors duration-300'>
                    <Icon className='text-[#ffb547] flex-shrink-0' size={14} />
                    <span>{item.text}</span>
                  </div>
                )
              })}
            </div>

          </div>

          {/* ===== RIGHT: Login Form ===== */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:border-[#ffb547]/60 transition-all duration-500'>

            <div className='flex items-center justify-center gap-3 mb-8'>
              <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)]'>
                <FaSignInAlt size={22} />
              </div>
              <h2 className='text-2xl font-bold text-gray-100'>Welcome Back</h2>
            </div>

            <form className='space-y-5'>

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

              <div className='group'>
                <label className='block text-sm font-semibold text-gray-300 mb-2 group-focus-within:text-[#ffb547] transition-colors duration-300'>
                  Password
                </label>
                <div className='relative'>
                  <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#ffb547] transition-colors duration-300' size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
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

              <div className='flex items-center justify-between text-sm'>
                <label className='flex items-center gap-2 text-gray-300 cursor-pointer group/check'>
                  <input
                    type='checkbox'
                    className='accent-[#ffb547] w-4 h-4 cursor-pointer'
                  />
                  <span className='group-hover/check:text-[#ffb547] transition-colors duration-300'>
                    Remember me
                  </span>
                </label>
                <a href='#' className='text-[#ffb547] font-semibold hover:text-purple-400 transition-colors duration-300'>
                  Forgot Password?
                </a>
              </div>

              <button
                type='submit'
                className='w-full text-black bg-green-300 py-3 rounded-lg font-bold transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95'
              >
                Login
              </button>

            </form>

            <p className='text-center text-gray-400 text-sm mt-6'>
              Don&apos;t have an account?{' '}
              <a href='#registration' className='text-[#ffb547] font-semibold hover:text-purple-400 transition-colors duration-300'>
                Register here
              </a>
            </p>

            {/* Social login */}
            <div className='mt-6'>
              <div className='relative flex items-center justify-center'>
                <div className='absolute inset-0 flex items-center'>
                  <div className='w-full border-t border-white/10'></div>
                </div>
                <span className='relative px-3 bg-[#1a0d08] text-xs text-gray-400 uppercase tracking-wider'>
                  Or continue with
                </span>
              </div>

              <div className='grid grid-cols-3 gap-3 mt-4'>
                {[
                  { icon: FaGoogle, color: 'hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400' },
                  { icon: FaGithub, color: 'hover:bg-gray-500/20 hover:border-gray-500/50 hover:text-gray-200' },
                  { icon: FaLinkedin, color: 'hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400' },
                ].map((social, i) => {
                  const Icon = social.icon
                  return (
                    <button
                      key={i}
                      type='button'
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 text-gray-300 font-semibold text-sm transition-all duration-300 hover:-translate-y-1 active:scale-95 ${social.color}`}
                    >
                      <Icon size={16} />
                    </button>
                  )
                })}
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,181,71,0.4); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,181,71,0.7); }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Login