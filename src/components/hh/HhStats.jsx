import CountUp from '../CountUp'
import { HH_STATS } from '../../data/happening-hyderabad-content'

export default function HhStats() {
  return (
    <section className="rw-hh-stats" aria-label="Happening Hyderabad reach">
      <div className="rw-hh-shell">
        <div className="rw-hh-stats-grid">
          {HH_STATS.map((stat) => (
            <div key={stat.label} className="rw-hh-stat">
              <strong>
                <CountUp to={stat.to} suffix={stat.suffix || ''} locale="en-US" duration={1600} />
              </strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
