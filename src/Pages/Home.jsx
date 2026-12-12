import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Main from '../Components/Main'
import Newslatter from '../Components/Newslatter'
import Cards from '../Components/Cards'
import Footer from '../Components/Footer'
import Contact from './Contact'
import About from './About'
import Registration from './Registration'
import Login from './Login'
import Skills from '../Components/Skills'
import ExtraFX from '../Components/ExtraFX'

const Home = () => {
  return (
    <>
      <ExtraFX />
      <Navbar />

      <section id="home">
        <Hero />
        <Skills />
        <Main />
        <Newslatter />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="registration">
        <Registration />
      </section>

      <section id="login">
        <Login />
      </section>

      <Footer />
    </>
  )
}

export default Home