import React from 'react'
import schoolPic from '../Images/School.png'
import { FaGithub, FaExternalLinkAlt, FaRobot, FaUserGraduate, FaPaperPlane } from 'react-icons/fa'

const ChatMock = () => (
  <div className='relative w-full rounded-2xl border border-white/10 bg-[#0d0604] overflow-hidden shadow-2xl -rotate-2'>
    <div className='flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-[#ff3d7f] to-[#ff7a1a]'>
      <span className='w-9 h-9 rounded-full bg-white/20 grid place-items-center text-white'><FaRobot /></span>
      <div className='leading-tight'><p className='font-bold text-sm text-white'>UniBot</p><p className='text-[10px] text-white/80'>● Online</p></div>
    </div>
    <div className='p-4 space-y-3 text-sm min-h-[230px]'>
      <p className='max-w-[75%] px-3 py-2 rounded-2xl rounded-tl-sm bg-white/10 text-[#ffe1a8]'>Hi! Ask me anything about the university 🎓</p>
      <p className='max-w-[75%] ml-auto px-3 py-2 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#ffb547] to-[#ff7a1a] text-[#140905] font-semibold'>When do admissions open?</p>
      <p className='max-w-[80%] px-3 py-2 rounded-2xl rounded-tl-sm bg-white/10 text-[#ffe1a8]'>Admissions open every semester. I can share the dates, fees and required documents.</p>
      <div className='flex items-center gap-2 pt-2'>
        <span className='flex-1 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/40'>Type your question…</span>
        <span className='w-9 h-9 rounded-full grid place-items-center bg-[#ff3d7f] text-white'><FaPaperPlane size={13} /></span>
      </div>
    </div>
  </div>
)

const projects = [
  {
    id: '01',
    title: 'School Management System',
    category: 'Software · C++',
    description: 'A School Management System built in C++ to organize student records, attendance and school tasks. It shows strong object-oriented programming and problem-solving, and it keeps important information structured and easy to manage.',
    tags: ['C++', 'OOP', 'File Handling', 'Data Management'],
    visual: <img src={schoolPic} alt='School Management System' className='w-full rounded-2xl border border-white/10 rotate-2' />,
  },
  {
    id: '02',
    title: 'University Chatbox',
    category: 'Chatbot · Student Support',
    description: 'A university chatbox that answers student questions instantly, such as admissions, fee details, departments and schedules. It gives students quick, friendly help through a clean and simple chat interface.',
    tags: ['Chatbot', 'Python', 'Automation', 'UI Design'],
    visual: <ChatMock />,
  },
]

const Main = () => {
  return (
    <div className='w-full py-16 px-4'>
      <div className='max-w-[1150px] mx-auto'>
        <div className='text-center mb-14'>
          <p className='text-[#ffb547] font-bold uppercase tracking-[0.3em] text-xs'>Selected Work</p>
          <h2 className='text-3xl md:text-5xl font-extrabold text-white mt-2'>
            My <span className='bg-gradient-to-r from-[#ffb547] via-[#ff7a1a] to-[#ff3d7f] bg-clip-text text-transparent'>Projects</span>
          </h2>
        </div>

        <div className='space-y-10'>
          {projects.map((p, i) => (
            <div key={p.id} className='rounded-[2rem] p-[1.5px] bg-gradient-to-br from-[#ffb547]/50 via-transparent to-[#ff3d7f]/50'>
              <div className='rounded-[2rem] bg-[#140905]/90 backdrop-blur-xl grid md:grid-cols-2 gap-10 items-center p-6 md:p-12'>
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <div className='flex items-center gap-3'>
                    <span className='text-6xl font-black text-transparent [-webkit-text-stroke:1.5px_#ffb547]'>{p.id}</span>
                    <span className='text-[#ff6b9d] font-bold uppercase tracking-[0.25em] text-xs'>{p.category}</span>
                  </div>
                  <h3 className='mt-3 text-3xl md:text-4xl font-extrabold text-white'>{p.title}</h3>
                  <p className='mt-4 text-[#ffe1a8]/70 leading-relaxed'>{p.description}</p>
                  <div className='mt-6 flex flex-wrap gap-2'>
                    {p.tags.map((t) => (
                      <span key={t} className='px-3 py-1 rounded-full text-xs font-semibold bg-[#ffb547]/10 text-[#ffb547] border border-[#ffb547]/30'>{t}</span>
                    ))}
                  </div>
                  <div className='mt-8 flex gap-3'>
                    <button className='inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-[#140905] bg-gradient-to-r from-[#ffb547] to-[#ff3d7f] hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,61,127,0.5)] transition-all'>View Project <FaExternalLinkAlt size={12} /></button>
                    <button className='inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/20 hover:border-[#ffb547] hover:text-[#ffb547] transition-all'><FaGithub /> Code</button>
                  </div>
                </div>
                <div className='relative'>
                  <div className='absolute -inset-4 bg-gradient-to-tr from-[#ff3d7f]/25 to-[#ffb547]/25 blur-3xl rounded-full'></div>
                  <div className='relative'>{p.visual}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Main
