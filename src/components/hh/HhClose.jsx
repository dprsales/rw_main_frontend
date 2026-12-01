import { HH_CLOSE } from '../../data/happening-hyderabad-content'

export default function HhClose({ onFeature }) {
  return (
    <section className="rw-hh-close">
      <div className="rw-hh-close-glow" aria-hidden />
      <div className="rw-hh-close-copy">
        <h2 className="rw-hh-close-title">
          {HH_CLOSE.heading}
          <br />
          <em className="rw-hh-accent">{HH_CLOSE.headingAccent}</em>
        </h2>
        <p className="rw-hh-close-lede">{HH_CLOSE.lede}</p>
        <div className="rw-hh-close-cta">
          <button type="button" className="rw-hh-btn rw-hh-btn--solid" onClick={onFeature}>
            {HH_CLOSE.cta}
          </button>
        </div>
      </div>
      <div className="rw-hh-stroke" aria-hidden>
        {HH_CLOSE.stroke}
      </div>
    </section>
  )
}
