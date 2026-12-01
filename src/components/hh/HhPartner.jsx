import { HH_PARTNER } from '../../data/happening-hyderabad-content'

export default function HhPartner({ onEnquire }) {
  return (
    <section id="partner" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-split">
          <div>
            <p className="rw-hh-kicker">{HH_PARTNER.kicker}</p>
            <h2 className="rw-hh-display">
              {HH_PARTNER.heading} <em>{HH_PARTNER.headingAccent}</em>
            </h2>
          </div>
          <p className="rw-hh-lede">{HH_PARTNER.lede}</p>
        </div>
        <div className="rw-hh-tier-grid">
          {HH_PARTNER.items.map((tier) => (
            <article key={tier.name} className={tier.featured ? 'rw-hh-tier rw-hh-tier--on' : 'rw-hh-tier'}>
              <div className="rw-hh-tier-top">
                <h3>{tier.name}</h3>
                <span className="rw-hh-tier-badge">{tier.badge}</span>
              </div>
              <div className="rw-hh-tier-price">{tier.price}</div>
              <p>{tier.text}</p>
              <button type="button" className="rw-hh-btn rw-hh-btn--sm" onClick={onEnquire}>
                {HH_PARTNER.enquire}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
