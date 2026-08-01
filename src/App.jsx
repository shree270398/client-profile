import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useTheme from './hooks/useTheme'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import Hero from './sections/Hero'

const About = lazy(() => import('./sections/About'))
const Experience = lazy(() => import('./sections/Experience'))
const FocusAreas = lazy(() => import('./sections/FocusAreas'))
const Projects = lazy(() => import('./sections/Projects'))
const Impact = lazy(() => import('./sections/Impact'))
const Journey = lazy(() => import('./sections/Journey'))
const Organizations = lazy(() => import('./sections/Organizations'))
const Awards = lazy(() => import('./sections/Awards'))
const Certifications = lazy(() => import('./sections/Certifications'))
const Skills = lazy(() => import('./sections/Skills'))
const Gallery = lazy(() => import('./sections/Gallery'))
const Resume = lazy(() => import('./sections/Resume'))
const Contact = lazy(() => import('./sections/Contact'))

function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-24" aria-hidden>
      <motion.span
        className="h-8 w-8 rounded-full border-2 border-forest-500 border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
      />
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useTheme()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2300)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="relative">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      <ScrollProgress />
      <Navbar theme={theme} setTheme={setTheme} />

      <main id="main">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Experience />
          <FocusAreas />
          <Projects />
          <Impact />
          <Journey />
          <Organizations />
          <Awards />
          <Certifications />
          <Skills />
          <Gallery />
          <Resume />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
