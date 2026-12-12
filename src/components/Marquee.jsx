import { skills } from '../data/site.js'
import './Marquee.css'

const loop = [...skills, ...skills, ...skills, ...skills]

export default function Marquee() {
  return (
    <div className="c-marquee" style={{ display: 'contents' }}>
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {
            loop.map((s, i) => (
              <div key={i} className="item glass liquid">
                <img src={`/logos/${s.key}.svg`} alt="" width="30" height="30" loading="eager" decoding="async" />
                <span>{s.name}</span>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
