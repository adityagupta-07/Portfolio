import { useEffect, useState } from 'react'
import { nav, site } from '../data/site.js'
import './Nav.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Scroll-spy: highlight the link of the section on screen
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => {
      const section = document.querySelector(n.href)
      if (section) spy.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      spy.disconnect()
    }
  }, [])

  return (
    <div className="c-nav" style={{ display: 'contents' }}>
      <header className="nav-shell">
        <nav id="nav" className={`glass${scrolled ? ' scrolled' : ''}`} aria-label="Primary">
          <a href="#home" className="brand" aria-label="Home">
            <span className="mark liquid">{site.initials}</span>
          </a>
          <ul>
            {
              nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={`liquid${active === n.href ? ' active' : ''}`}>
                    {n.label}
                  </a>
                </li>
              ))
            }
          </ul>
          <a href="#contact" className="cta liquid">Let's talk</a>
        </nav>
      </header>
    </div>
  )
}
