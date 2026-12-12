import { experience } from '../data/site.js'
import './Experience.css'

export default function Experience() {
  return (
    <div className="c-experience" style={{ display: 'contents' }}>
      <section id="experience">
        <div className="wrap">
          <p className="eyebrow reveal">Journey</p>
          <h2 className="h2 reveal" style={{ '--i': 1 }}>Where I've <span className="grad">been</span></h2>
          <ol className="timeline">
            {
              experience.map((e, i) => (
                <li key={e.role} className="item reveal" style={{ '--i': i }}>
                  <span className="node"></span>
                  <div className="card body">
                    <div className="head">
                      <h3>{e.role}</h3>
                      <span className="org">{e.org}</span>
                    </div>
                    <p>{e.text}</p>
                    <ul className="tags">
                      {e.tags.map((t, k) => <li key={t} className="glass liquid float" style={{ '--d': k }}>{t}</li>)}
                    </ul>
                  </div>
                </li>
              ))
            }
          </ol>
        </div>
      </section>
    </div>
  )
}
