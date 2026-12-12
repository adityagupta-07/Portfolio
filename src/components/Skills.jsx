import { skills } from '../data/site.js'
import './Skills.css'

export default function Skills() {
  return (
    <div className="c-skills" style={{ display: 'contents' }}>
      <section id="skills">
        <div className="wrap">
          <p className="eyebrow reveal">Toolkit</p>
          <h2 className="h2 reveal" style={{ '--i': 1 }}>What I <span className="grad">work with</span></h2>
          <ul className="grid">
            {
              skills.map((s, i) => (
                <li key={s.key} className="card reveal" style={{ '--i': i }}>
                  <div className="top">
                    <span className="ico glass liquid">
                      <img src={`/logos/${s.key}.svg`} alt={`${s.name} logo`} width="30" height="30" loading="lazy" decoding="async" />
                    </span>
                    <span className="kind">{s.kind}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.note}</p>
                </li>
              ))
            }
          </ul>
        </div>
      </section>
    </div>
  )
}
