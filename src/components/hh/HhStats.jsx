import { HH_STATS } from '../../data/happening-hyderabad-content'

export default function HhStats() {
  return (
    <section className="rw-hh-stats" aria-label="Happening Hyderabad reach">
      <div className="rw-hh-shell">
        <div className="rw-hh-stats-grid">
          {HH_STATS.map((stat) => (
            <div key={stat.label} className={stat.accent ? 'rw-hh-stat rw-hh-stat--accent' : 'rw-hh-stat'}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
