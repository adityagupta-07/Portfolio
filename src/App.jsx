import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    // Keep links such as /#projects working: sections exist only after React renders
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

    // Cursor spotlight on cards and buttons
    const spot = (e) => {
      for (let el = e.target; el instanceof Element; el = el.parentElement) {
        if (!el.matches('.card, .glass, .liquid')) continue
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    document.addEventListener('pointermove', spot)

    return () => {
      io.disconnect()
      document.removeEventListener('pointermove', spot)
    }
  }, [])

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="orb a"></div>
        <div className="orb b"></div>
        <div className="grain"></div>
      </div>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="liquid" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.011 0.018" numOctaves="2" seed="7" result="noise">
              <animate attributeName="baseFrequency" dur="14s" values="0.011 0.018;0.017 0.011;0.011 0.018" repeatCount="indefinite" />
            </feTurbulence>
            <feGaussianBlur in="noise" stdDeviation="1.6" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
