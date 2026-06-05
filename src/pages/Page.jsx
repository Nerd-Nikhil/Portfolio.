import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ProjectsSection from '../components/Project'
import SkillsSection from '../components/Skills'
import Footer from '../components/Footer'

const Page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <ProjectsSection/>
      <SkillsSection/>
      <Footer/>
    </div>
  )
}

export default Page
