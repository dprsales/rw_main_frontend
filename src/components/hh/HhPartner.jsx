import { HH_PARTNER } from '../../data/happening-hyderabad-content'

export default function HhPartner({ onEnquire }) {
  return (
    <section id="partner" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-partner">
          <div className="rw-hh-partner-copy">
            <p className="rw-hh-kicker">{HH_PARTNER.kicker}</p>
            <h2 className="rw-hh-display">
              {HH_PARTNER.heading} <em>{HH_PARTNER.headingAccent}</em>
            </h2>
            <p className="rw-hh-lede rw-hh-partner-lede">{HH_PARTNER.lede}</p>
            <button type="button" className="rw-hh-btn rw-hh-btn--solid rw-hh-partner-cta" onClick={onEnquire}>
              {HH_PARTNER.cta}
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <div className="rw-hh-partner-grid">
            {HH_PARTNER.items.map((item) => (
              <article key={item.title} className="rw-hh-partner-card">
                <span className="rw-hh-partner-n">{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
