import { Link } from 'react-router-dom'
import { postedText } from './options'

/** One live requirement as a line on the board. Shows only what our team approved. */
export default function RequirementRow({ item, as: Title = 'h3' }) {
  const to = `/requirements/${item.ref.toLowerCase()}`
  return (
    <li className="rw-rq-row">
      <div className="rw-rq-row-main">
        <Title className="rw-rq-row-title"><Link to={to}>{item.title}</Link></Title>
        <p className="rw-rq-row-place">{item.areas.join(', ')}</p>
        <p className="rw-rq-row-ref">{item.ref} · {postedText(item.publishedAt)}</p>
      </div>
      <dl className="rw-rq-facts">
        <div><dt>Size</dt><dd>{item.size || 'Any'}</dd></div>
        <div><dt>Budget</dt><dd>{item.budget || 'On request'}</dd></div>
        <div><dt>When</dt><dd>{item.when || 'No fixed date'}</dd></div>
      </dl>
      <Link className="rw-rq-have" to={`${to}#reply`} aria-label={`I have this property: ${item.title}, ${item.ref}`}>I have this property</Link>
    </li>
  )
}
