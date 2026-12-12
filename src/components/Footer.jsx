import { site, spotify } from '../data/site.js'
import './Footer.css'

const embed =
  spotify.url.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0] +
  '?utm_source=generator&theme=0'
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <div className="c-footer" style={{ display: 'contents' }}>
      <footer>
        <div className="wrap">
          <div className="spot reveal">
            <div className="spot-copy">
              <p className="eyebrow">On repeat</p>
              <p className="spot-t">What I'm listening to while I build.</p>
            </div>
            <div className="player glass">
              <iframe
                title="Spotify player"
                src={embed}
                width="100%"
                height="152"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"></iframe>
            </div>
          </div>
        </div>
        <div className="wrap row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="soc">
            <a className="glass liquid" href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.53-4.47-10-10-10z" /></svg>
            </a>
            <a className="glass liquid" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
            </a>
            <a className="glass liquid" href={`mailto:${site.email}`} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
            </a>
          </div>
          <p className="made">Crafted with <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React</a> · Based on the <a href="https://github.com/themewagon/dark-minimal" target="_blank" rel="noopener noreferrer">Dark Minimal</a> template (MIT)</p>
        </div>
      </footer>
    </div>
  )
}
