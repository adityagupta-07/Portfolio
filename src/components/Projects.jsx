import { projects, site } from '../data/site.js'
import './Projects.css'

export default function Projects() {
  return (
    <div className="c-projects" style={{ display: 'contents' }}>
      <section id="projects">
        <div className="wrap">
          <p className="eyebrow reveal">Selected work</p>
          <h2 className="h2 reveal" style={{ '--i': 1 }}>Things I've <span className="grad">built</span></h2>
          <div className="grid">
            {
              projects.map((p, i) => (
                <article key={p.title} className="card reveal" style={{ '--i': i % 2 }}>
                  <div className="art" aria-hidden="true">
                    <span className="glyph">{p.glyph}</span>
                    <span className={`status s-${p.status.toLowerCase().replace(/\s/g, "")}`}>{p.status}</span>
                  </div>
                  <div className="info">
                    <h3>{p.title}</h3>
                    <p>{p.blurb}</p>
                    <ul className="stack">
                      {p.stack.map((s, k) => <li key={s} className="glass liquid float" style={{ '--d': k }}>{s}</li>)}
                    </ul>
                    <div className="links">
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="lnk">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.47 2 2 6.47 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.53-4.47-10-10-10z" />
                        </svg>
                        Code
                      </a>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="lnk">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))
            }
          </div>
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="btn glass liquid more reveal">
            More on GitHub
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>
        </div>
      </section>
    </div>
  )
}
