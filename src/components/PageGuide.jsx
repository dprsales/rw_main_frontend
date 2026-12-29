/**
 * The content writer's guide section for a page: a heading, question-and-answer rows,
 * the doc's button, a related link and its sources. Copy lives in data/page-guides.js.
 * Renders nothing for a route that has no guide yet.
 */
import { Link } from 'react-router-dom'
import { BookButton } from './BookingModal'
import { PAGE_GUIDES } from '../data/page-guides'
import { ROUTE_H1, ROUTE_SEO } from '../data/seo-config'
import './page-guide.css'

/** Link text for a related page: its visible heading, else its Google title. */
function linkLabel(path) {
  return ROUTE_H1[path] || ROUTE_SEO[path]?.title?.split(' | ')[0] || path
}

function GuideTable({ table }) {
  return (
    <div className="rw-guide-tablewrap">
      <table className="rw-guide-table">
        <thead>
          <tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function PageGuide({ route, source }) {
  const guide = PAGE_GUIDES[route]
  if (!guide) return null
  return (
    <section id="guide" className="rw-guide" aria-labelledby="rw-guide-title">
      <div className="rw-guide-wrap">
        <h2 id="rw-guide-title" className="rw-guide-title">{guide.heading}</h2>
        <div className="rw-guide-list">
          {guide.blocks.map((b) => (
            <article key={b.q} className="rw-guide-item">
              <h3 className="rw-guide-q">{b.q}</h3>
              <div className="rw-guide-a">
                {b.example && <p className="rw-guide-example">Illustrative example</p>}
                {b.items.map((it, i) => (it.table
                  ? <GuideTable key={i} table={it.table} />
                  : <p key={i}>{it.p}</p>))}
              </div>
            </article>
          ))}
        </div>
        <div className="rw-guide-foot">
          <BookButton specular interest={guide.button} source={source ? `${source}-guide` : 'page-guide'}>
            {guide.button}
          </BookButton>
          {guide.related && (
            <Link to={guide.related} className="rw-guide-link">{linkLabel(guide.related)}{'\u00a0'}<span aria-hidden>→</span></Link>
          )}
        </div>
        {guide.sources && <p className="rw-guide-sources">Sources: {guide.sources}</p>}
      </div>
    </section>
  )
}
