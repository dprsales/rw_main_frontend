import { Search, Layers, Send } from 'lucide-react'
import { HH_PROCESS } from '../../data/happening-hyderabad-content'

const ICONS = [Search, Layers, Send]

export default function HhProcess() {
  return (
    <section id="process" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-center">
          <p className="rw-hh-kicker">{HH_PROCESS.kicker}</p>
          <h2 className="rw-hh-display">
            {HH_PROCESS.heading} <em>{HH_PROCESS.headingAccent}</em>
          </h2>
        </div>
        <div className="rw-hh-process-grid">
          {HH_PROCESS.items.map((step, index) => {
            const Icon = ICONS[index] || Search
            return (
              <article key={step.title} className="rw-hh-process-card">
                <span className="rw-hh-process-num" aria-hidden>
                  {step.n}
                </span>
                <div className="rw-hh-process-icon" aria-hidden>
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
