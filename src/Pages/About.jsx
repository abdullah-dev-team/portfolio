import React from 'react'
import { FaGraduationCap, FaLaptopCode, FaPalette, FaAward, FaDownload, FaRocket, FaBrain, FaCode, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaArrowRight } from 'react-icons/fa'
import { SiTailwindcss, SiCplusplus, SiMongodb, SiExpress } from 'react-icons/si'

const About = () => {
  return (
    <div className='relative w-full py-16 px-4 text-white overflow-hidden'>

      {/* Animated background orbs */}
      <div className='absolute top-40 -left-20 w-72 h-72 bg-[#ffb547]/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>
      <div className='absolute bottom-40 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none'></div>

      <div className='relative max-w-[1240px] mx-auto'>

        <h1 className='md:text-4xl sm:text-3xl text-2xl font-black text-center bg-gradient-to-r from-[#ffb547] via-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-500 cursor-default inline-block drop-shadow-[0_0_25px_rgba(255,181,71,0.4)] w-full'>
          About
        </h1>

        <p className='text-center text-gray-400 max-w-[650px] mx-auto mt-4 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
          A passionate developer, designer, and AI student — here&apos;s a closer look at who I am and what I love to build.
        </p>

        <div className='mt-12 grid md:grid-cols-2 gap-8 items-start'>

          {/* Skills Card */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:-translate-y-2 hover:border-[#ffb547]/60 transition-all duration-500 group'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='p-2.5 rounded-lg bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_15px_rgba(255,181,71,0.4)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                <FaCode size={18} />
              </div>
              <p className='text-[#ffb547] font-bold text-2xl group-hover:tracking-wider transition-all duration-500'>
                My Skills
              </p>
            </div>

            <div className='space-y-5'>
              {[
                { name: 'MERN Stack', level: '90%' },
                { name: 'Graphic Designing', level: '85%' },
                { name: 'C++', level: '80%' },
                { name: 'Frontend Development', level: '88%' },
              ].map((skill) => (
                <div key={skill.name} className='group/skill'>
                  <div className='flex justify-between text-sm font-semibold mb-1'>
                    <span className='text-gray-200 group-hover/skill:text-[#ffb547] transition-colors duration-300'>
                      {skill.name}
                    </span>
                    <span className='text-[#ffb547]'>{skill.level}</span>
                  </div>
                  <div className='w-full h-2 rounded-full bg-white/10 overflow-hidden'>
                    <div
                      className='h-full rounded-full bg-gradient-to-r from-[#ffb547] to-purple-500 transition-all duration-1000 ease-out group-hover/skill:brightness-125'
                      style={{ width: skill.level }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Card */}
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:-translate-y-2 hover:border-[#ffb547]/60 transition-all duration-500 group'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='p-2.5 rounded-lg bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_15px_rgba(255,181,71,0.4)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                <FaAward size={18} />
              </div>
              <p className='text-[#ffb547] font-bold text-2xl group-hover:tracking-wider transition-all duration-500'>
                Experience
              </p>
            </div>

            <div className='relative border-l-2 border-[#ffb547]/40 pl-6 space-y-8'>
              {[
                {
                  role: 'Graphic Designer',
                  duration: '2 Years',
                  desc: 'Creative and visually appealing designs focused on detail and user engagement.',
                },
                {
                  role: 'MERN Stack Developer',
                  duration: 'Project Based',
                  desc: 'Built responsive, user-friendly, and interactive web applications.',
                },
                {
                  role: 'BS Artificial Intelligence',
                  duration: 'Student',
                  desc: 'Strong passion for technology, creativity, and innovation.',
                },
              ].map((exp) => (
                <div key={exp.role} className='relative group/exp'>
                  <span className='absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-gradient-to-r from-[#ffb547] to-purple-500 shadow-[0_0_15px_rgba(255,181,71,0.8)] group-hover/exp:scale-125 transition-transform duration-300'></span>
                  <div className='flex flex-wrap items-center gap-3'>
                    <h3 className='text-gray-100 font-bold text-lg group-hover/exp:text-[#ffb547] transition-colors duration-300'>
                      {exp.role}
                    </h3>
                    <span className='text-xs px-2 py-0.5 rounded-full bg-[#ffb547]/15 text-[#ffb547] border border-[#ffb547]/30 whitespace-nowrap'>
                      {exp.duration}
                    </span>
                  </div>
                  <p className='text-gray-400 text-sm mt-2 leading-relaxed group-hover/exp:text-gray-300 transition-colors duration-300'>
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ===== Professional Intro + Stats ===== */}
        <div className='mt-16'>
          <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 md:p-10 shadow-xl shadow-purple-900/30 hover:border-[#ffb547]/60 transition-all duration-500 group'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='p-3 rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.5)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500'>
                <FaRocket size={20} />
              </div>
              <h2 className='text-2xl font-bold text-gray-100 group-hover:text-[#ffb547] transition-colors duration-500'>
                A Little About Me
              </h2>
            </div>
            <p className='text-gray-400 leading-relaxed hover:text-gray-300 transition-colors duration-500'>
              I&apos;m a passionate BS Artificial Intelligence student and full-stack developer who loves turning ideas into
              polished, interactive digital experiences. With 2 years of graphic design experience and a strong MERN Stack
              foundation, I blend creativity with clean engineering to build products that are both beautiful and functional.
              I enjoy solving real-world problems, learning new technologies, and pushing my limits with every project.
            </p>

            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-8'>
              {[
                { icon: FaLaptopCode, label: 'Projects Built', value: '1' },
                { icon: FaPalette, label: 'Design Experience', value: '2+ Yrs' },
                { icon: FaGraduationCap, label: 'BS AI Student', value: 'Current' },
                { icon: FaAward, label: 'Dedication', value: '100%' },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className='bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 hover:-translate-y-1 hover:border-[#ffb547]/50 hover:shadow-[0_10px_25px_rgba(255,181,71,0.25)] transition-all duration-500 group/stat'
                  >
                    <Icon className='mx-auto text-[#ffb547] mb-2 text-xl group-hover/stat:scale-125 transition-transform duration-500' />
                    <p className='text-2xl font-black text-white'>{stat.value}</p>
                    <p className='text-xs text-gray-400 uppercase tracking-wider'>{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ===== Tech Stack ===== */}
        <div className='mt-16'>
          <h2 className='text-2xl md:text-3xl font-black text-center bg-gradient-to-r from-[#ffb547] to-purple-500 bg-clip-text text-transparent mb-3 hover:scale-105 transition-transform duration-500 cursor-default inline-block w-full'>
            My Tech Stack
          </h2>
          <p className='text-center text-gray-500 text-sm mb-8'>Tools and technologies I work with daily</p>

          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4'>
            {[
              { icon: FaReact, name: 'React', color: 'group-hover:text-[#61dafb]' },
              { icon: FaNodeJs, name: 'Node.js', color: 'group-hover:text-[#68a063]' },
              { icon: SiExpress, name: 'Express', color: 'group-hover:text-gray-200' },
              { icon: SiMongodb, name: 'MongoDB', color: 'group-hover:text-[#4db33d]' },
              { icon: SiTailwindcss, name: 'Tailwind', color: 'group-hover:text-[#38bdf8]' },
              { icon: SiCplusplus, name: 'C++', color: 'group-hover:text-[#00599c]' },
              { icon: FaDatabase, name: 'Databases', color: 'group-hover:text-[#ffb547]' },
              { icon: FaGitAlt, name: 'Git', color: 'group-hover:text-[#f1502f]' },
              { icon: FaBrain, name: 'AI / ML', color: 'group-hover:text-purple-400' },
              { icon: FaCode, name: 'JS / TS', color: 'group-hover:text-yellow-400' },
            ].map((tech) => {
              const Icon = tech.icon
              return (
                <div
                  key={tech.name}
                  className='group bg-white/5 backdrop-blur-lg border border-white/15 rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-default hover:bg-white/10 hover:-translate-y-2 hover:border-[#ffb547]/60 hover:shadow-[0_15px_35px_rgba(255,181,71,0.25)] transition-all duration-500'
                >
                  <Icon className={`text-3xl text-gray-300 transition-all duration-500 group-hover:scale-125 ${tech.color}`} />
                  <p className='text-sm font-semibold text-gray-300 group-hover:text-white transition-colors duration-300'>
                    {tech.name}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ===== What I Do ===== */}
        <div className='mt-16'>
          <h2 className='text-2xl md:text-3xl font-black text-center bg-gradient-to-r from-[#ffb547] to-purple-500 bg-clip-text text-transparent mb-3 hover:scale-105 transition-transform duration-500 cursor-default inline-block w-full'>
            What I Do
          </h2>
          <p className='text-center text-gray-500 text-sm mb-8'>Services and areas I specialize in</p>

          <div className='grid md:grid-cols-3 gap-6'>
            {[
              {
                icon: FaLaptopCode,
                title: 'Web Development',
                desc: 'Building responsive, fast, and interactive full-stack applications with the MERN Stack and modern frontend tooling.',
              },
              {
                icon: FaPalette,
                title: 'Graphic Design',
                desc: 'Designing clean, engaging visuals and brand assets with an eye for detail, color, and user-centered design.',
              },
              {
                icon: FaBrain,
                title: 'AI Exploration',
                desc: 'Studying Artificial Intelligence and applying machine learning concepts to solve real, meaningful problems.',
              },
            ].map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className='group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-7 shadow-xl shadow-purple-900/30 hover:shadow-[0_20px_50px_rgba(255,181,71,0.3)] hover:-translate-y-2 hover:border-[#ffb547]/60 transition-all duration-500'
                >
                  <div className='p-3 w-fit rounded-xl bg-gradient-to-br from-[#ffb547] to-purple-500 text-white shadow-[0_0_20px_rgba(255,181,71,0.4)] group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 mb-4'>
                    <Icon size={22} />
                  </div>
                  <h3 className='text-lg font-bold text-gray-100 mb-2 group-hover:text-[#ffb547] transition-colors duration-300'>
                    {service.title}
                  </h3>
                  <p className='text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300'>
                    {service.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ===== CTA ===== */}
        <div className='mt-16'>
          <div className='relative overflow-hidden bg-gradient-to-r from-[#ffb547]/15 via-purple-500/15 to-[#ffb547]/15 border border-[#ffb547]/30 rounded-2xl p-8 md:p-10 text-center hover:border-[#ffb547]/70 hover:shadow-[0_20px_60px_rgba(255,181,71,0.25)] transition-all duration-500 group'>
            <div className='absolute -top-10 -right-10 w-40 h-40 bg-[#ffb547]/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700'></div>
            <div className='absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700'></div>

            <h2 className='relative text-2xl md:text-3xl font-black text-white mb-3'>
              Let&apos;s Build Something Amazing
            </h2>
            <p className='relative text-gray-300 max-w-[600px] mx-auto mb-6 leading-relaxed'>
              Have a project in mind or want to collaborate? I&apos;m always excited to work on new ideas and challenges.
            </p>
            <div className='relative flex flex-col sm:flex-row items-center justify-center gap-4'>
              <a
                href='#contact'
                className='group/btn flex items-center gap-2 text-black bg-green-300 px-8 py-3 rounded-lg font-bold transition-all duration-500 ease-in-out hover:bg-gradient-to-r hover:from-[#ffb547] hover:to-purple-500 hover:text-white hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.5)] active:scale-95'
              >
                Get In Touch
                <FaArrowRight className='group-hover/btn:translate-x-1 transition-transform duration-300' size={14} />
              </a>
              <a
                href='#'
                className='group/btn flex items-center gap-2 border border-[#ffb547]/60 text-[#ffb547] px-8 py-3 rounded-lg font-bold transition-all duration-500 hover:bg-[#ffb547] hover:text-black hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,181,71,0.4)] active:scale-95'
              >
                <FaDownload className='group-hover/btn:translate-y-0.5 transition-transform duration-300' />
                Download CV
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default About