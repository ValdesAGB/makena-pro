import React from 'react'
import Services from '../components/Services'
import ApkClientAndPro from '../components/ApkClientAndPro'
import Testimonial from '../components/Testimonial'
import Ready from '../components/Ready'
import Hero from '../components/Hero'

function Home() {
  return (
    <React.Fragment>
      <Hero />
      <Services />
      <ApkClientAndPro />
      <Testimonial />
      <Ready />
      {/*
       */}
    </React.Fragment>
  )
}

export default Home
