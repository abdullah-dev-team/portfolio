import React, { useEffect, useState } from 'react'

// Added effects: scroll progress bar, cursor glow, floating blobs
const ExtraFX = () => {
  const [progress, setProgress] = useState(0)
  const [pos, setPos] = useState({ x: -500, y: -500 })

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('scroll', onScroll)
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div className='fixed top-0 left-0 h-1 z-[100] bg-gradient-to-r from-[#ffb547] via-[#ff7a1a] to-[#ff3d7f] shadow-[0_0_12px_rgba(255,61,127,0.8)]' style={{ width: `${progress}%` }} />
      <div
        className='fixed pointer-events-none z-0 w-[420px] h-[420px] rounded-full hidden md:block'
        style={{
          left: pos.x - 210,
          top: pos.y - 210,
          background: 'radial-gradient(circle, rgba(255,181,71,0.12), transparent 65%)',
          transition: 'left .15s ease-out, top .15s ease-out',
        }}
      />
      <div className='fixed -z-10 inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-1/4 left-[8%] w-40 h-40 rounded-[40%] border border-[#ffb547]/20 animate-spin-slow' />
        <div className='absolute bottom-[15%] right-[10%] w-56 h-56 rounded-full bg-[#ff3d7f]/10 blur-3xl animate-floaty' />
      </div>
    </>
  )
}

export default ExtraFX
