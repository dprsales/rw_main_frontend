import { Link } from 'react-router-dom'
import { useRequirements } from './api'
import RequirementRow from './RequirementRow'
import './requirements.css'

/** The three newest requirements, for owners on the listing pages. Shows nothing when none are live. */
export default function WantedStrip({ title = 'People want these now' }) {
  const { items } = useRequirements()
  if (!items?.length) return null
  return (
    <section className="rw-rq rw-rq-strip" aria-labelledby="rq-strip">
      <div className="rw-rq-wrap">
        <div className="rw-rq-strip-head">
          <h2 id="rq-strip">{title}</h2>
          <Link to="/requirements">See all requirements</Link>
        </div>
        <ul className="rw-rq-list">{items.slice(0, 3).map((r) => <RequirementRow key={r.ref} item={r} />)}</ul>
      </div>
    </section>
  )
}
