import { HH_BEATS } from '../../data/happening-hyderabad-content'

export default function HhBeats() {
  return (
    <section id="beats" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-split rw-hh-split--beats">
          <div>
            <p className="rw-hh-kicker">{HH_BEATS.kicker}</p>
            <h2 className="rw-hh-display">
              {HH_BEATS.heading}
              <br />
              <em>{HH_BEATS.headingAccent}</em>
            </h2>
            <p className="rw-hh-lede">{HH_BEATS.lede}</p>
          </div>
          <div>
            {HH_BEATS.items.map((beat) => (
              <div key={beat.n} className="rw-hh-beat">
                <span className="rw-hh-beat-n">{beat.n}</span>
                <h3>{beat.title}</h3>
                <p>{beat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
