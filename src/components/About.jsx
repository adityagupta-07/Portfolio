import { about, site } from '../data/site.js'
import './About.css'

export default function About() {
  return (
    <div className="c-about" style={{ display: 'contents' }}>
      <section id="about" className="tight">
        <div className="wrap">
          <div className="box reveal">
            <div className="avatar" aria-hidden="true">{site.initials}</div>
            <div className="body">
              <p className="eyebrow">About</p>
              {about.map((p) => <p key={p} className="txt">{p}</p>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
