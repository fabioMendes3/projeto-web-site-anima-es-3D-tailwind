import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import NavBar from './Components/NavBar'
import Features from './Components/Features'
import Footer from './Components/Footer'

const App = () => {
  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden bg-zinc-600'>
      <Hero/>
      <About/>
      <NavBar/>
      <Features/>
      <Footer/>
    </main>
  )
}

export default App
