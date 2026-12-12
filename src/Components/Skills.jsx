import React, { useEffect, useRef, useState } from 'react'
import { FaPaintBrush, FaFileWord, FaPython, FaReact } from 'react-icons/fa'
import { TbBrandCpp, TbBrandCSharp } from 'react-icons/tb'

const skills = [
  { name: 'Graphic Designer', level: 92, icon: FaPaintBrush, from: '#ff3d7f', to: '#ffb547' },
  { name: 'MS Word', level: 95, icon: FaFileWord, from: '#ff7a1a', to: '#ffd166' },
  { name: 'Python', level: 80, icon: FaPython, from: '#ffb547', to: '#ff3d7f' },
  { name: 'C++', level: 85, icon: TbBrandCpp, from: '#ff3d7f', to: '#ff7a1a' },
  { name: 'C#', level: 75, icon: TbBrandCSharp, from: '#ffd166', to: '#ff3d7f' },
  { name: 'MERN Stack', level: 78, icon: FaReact, from: '#ff7a1a', to: '#ff3d7f' },
]

const Skills = () => {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.2 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className='relative w-full py-16 px-4'>
      <div className='max-w-[1100px] mx-auto text-center'>
        <p className='text-[#ffb547] font-bold uppercase tracking-[0.3em] text-xs'>What I’m good at</p>
        <h2 className='text-3xl md:text-5xl font-extrabold text-white mt-2'>
          My <span className='bg-gradient-to-r from-[#ffb547] via-[#ff7a1a] to-[#ff3d7f] bg-clip-text text-transparent'>Skills</span>
        </h2>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10'>
          {skills.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.name}
                className='group relative p-[1.5px] rounded-2xl transition-all duration-500 hover:-translate-y-2'
                style={{
                  background: `linear-gradient(135deg, ${s.from}, transparent 60%, ${s.to})`,
                  opacity: show ? 1 : 0,
                  transform: show ? 'none' : 'translateY(30px)',
                  transition: `all .7s cubic-bezier(.2,.8,.2,1) ${i * 0.12}s`,
                }}
              >
                <div className='h-full rounded-2xl bg-[#140905]/90 backdrop-blur-xl p-6 flex flex-col items-center gap-4 group-hover:bg-[#1f0d07]/90 transition-colors'>
                  <div
                    className='w-16 h-16 rounded-2xl grid place-items-center text-white text-3xl shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500'
                    style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})`, boxShadow: `0 10px 30px -8px ${s.from}` }}
                  >
                    <Icon />
                  </div>
                  <h3 className='text-white font-bold text-lg'>{s.name}</h3>
                  <div className='w-full h-2 rounded-full bg-white/10 overflow-hidden'>
                    <div
                      className='h-full rounded-full'
                      style={{
                        width: show ? `${s.level}%` : '0%',
                        background: `linear-gradient(90deg, ${s.from}, ${s.to})`,
                        transition: `width 1.4s cubic-bezier(.2,.8,.2,1) ${0.3 + i * 0.15}s`,
                      }}
                    />
                  </div>
                  <span className='text-sm font-semibold text-[#ffe1a8]'>{s.level}%</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Skills
