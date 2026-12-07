import { useState } from 'react'
import { HH_FAQ } from '../../data/happening-hyderabad-content'

export default function HhFaq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="rw-hh-section rw-hh-faq">
      <div className="rw-hh-shell rw-hh-faq-shell">
        <div className="rw-hh-center">
          <p className="rw-hh-kicker">{HH_FAQ.kicker}</p>
          <h2 className="rw-hh-display">
            {HH_FAQ.heading} <em>{HH_FAQ.headingAccent}</em>
          </h2>
        </div>
        <div className="rw-hh-faq-list">
          {HH_FAQ.items.map((item, index) => {
            const isOpen = open === index
            return (
              <div key={item.q} className={isOpen ? 'rw-hh-faq-item is-open' : 'rw-hh-faq-item'}>
                <button
                  type="button"
                  className="rw-hh-faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <span className="rw-hh-faq-sign" aria-hidden>
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen ? <p className="rw-hh-faq-a">{item.a}</p> : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
