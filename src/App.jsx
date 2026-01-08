import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Essential from './components/Essential'
import Wellness from './components/Wellness'
import Careabout from './components/Careabout'

export default function App() {
  return (
    <>
      <Header />
      <HeroSection/>
      <Essential/>
      <Wellness/>
      <Careabout/>
    </>
  )
}
