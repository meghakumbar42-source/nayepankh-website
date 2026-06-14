// App.jsx - Main application shell
import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useDarkMode } from './hooks/useDarkMode'

import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Impact from './components/Impact'
import Certifications from './components/Certifications'
import Volunteer from './components/Volunteer'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useDarkMode()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar isDark={isDark} toggleDark={() => setIsDark(d => !d)} />
          <main>
            <Hero />
            <About />
            <Programs />
            <Impact />
            <Certifications />
            <Volunteer />
            <Testimonials />
            <Gallery />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </>
  )
}
