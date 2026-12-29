import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { FOOTER_LINKS, serif } from '../theme'
import { ctaCopper } from '../styles'
import { useRequirements } from './api'
import { AREAS, NEEDS, areaSlug } from './options'
import RequirementRow from './RequirementRow'
import './requirements.css'

const STEPS = [
  ['Tell us what you need', 'A short form. No signup.'],
  ['We call you and check it', 'It goes on this page only if you agree, without your name or number.'],
  ['Owners reply to our team', 'We check the property and then connect you.'],
]
const FAQS = [
  ['Can people see my name or number?', 'No. This page shows the property you want, the area, size and budget. Only our team sees who you are.'],
  ['I have a property that matches. What do I do?', 'Open the requirement and press I have this property. Your reply comes to our team, not to the website.'],
  ['How long does a requirement stay here?', 'Up to 45 days. We take it down sooner when the person finds a property or asks us to.'],
  ['Can I post and keep it private?', 'Yes. Leave the website box empty in the form. We look for you and nothing is shown here.'],
]

/** What people are looking for now. The same page works for one area: /requirements/kokapet. */
export default function RequirementsPage({ place = '' }) {
  const { items, error } = useRequirements()
  const [params, setParams] = useSearchParams()
  const need = params.get('need') || ''
  const area = place || params.get('area') || ''

  const areas = useMemo(() => {
    const seen = new Map()
    for (const r of items || []) for (const a of r.areas) seen.set(areaSlug(a), a)
    return [...seen].sort((a, b) => a[1].localeCompare(b[1]))
  }, [items])
  const areaName = areas.find(([slug]) => slug === area)?.[1]
    || AREAS.find((a) => areaSlug(a) === area)
    || area.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

  const inArea = (items || []).filter((r) => !area || r.areas.some((a) => areaSlug(a) === area))
  const shown = inArea.filter((r) => !need || r.want === need)
  const needs = NEEDS.filter((n) => inArea.some((r) => r.want === n.v))

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const where = place ? areaName : 'Hyderabad'
  const post = '/enquire?src=requirements'
  return (
    <>
      <Seo
        route="/requirements"
        {...(place ? { title: `Property requirements in ${areaName}, Hyderabad`, description: `See what plots, homes and commercial space people are looking for in ${areaName}, Hyderabad.`, noindex: true } : {})}
      />
      <Header />
      <main className="rw-rq">
        <section className="rw-rq-wrap rw-rq-hero">
          {place && <Link className="rw-rq-back" to="/requirements">All requirements</Link>}
          <h1 style={{ fontFamily: serif }}>Property requirements in {where}</h1>
          <p>See what plots, land and homes people need. If you have one, tell our team. If you need one, post it here.</p>
          <Link to={post} className="rw-cta" style={ctaCopper}>Post your requirement</Link>
        </section>

        <section className="rw-rq-wrap rw-rq-board" aria-label="Live requirements">
          {error ? (
            <p className="rw-rq-note" role="alert">We could not load the list. Please refresh the page.</p>
          ) : !items ? (
            <p className="rw-rq-note" role="status">Loading requirements...</p>
          ) : (
            <>
              {inArea.length > 0 && (
                <div className="rw-rq-filters">
                  <div className="rw-rq-needs" role="group" aria-label="What they need">
                    {[{ v: '', label: 'All' }, ...needs].map((n) => (
                      <button key={n.v} type="button" aria-pressed={need === n.v} onClick={() => set('need', n.v)}>{n.label}</button>
                    ))}
                  </div>
                  {!place && areas.length > 1 && (
                    <label className="rw-rq-area">
                      <span>Location</span>
                      <select value={area} onChange={(e) => set('area', e.target.value)}>
                        <option value="">All areas</option>
                        {areas.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
                      </select>
                    </label>
                  )}
                </div>
              )}
              {shown.length > 0 ? (
                <ul className="rw-rq-list">{shown.map((r) => <RequirementRow key={r.ref} item={r} as="h2" />)}</ul>
              ) : inArea.length > 0 ? (
                <p className="rw-rq-note">
                  Nothing matches these choices.{' '}
                  <button type="button" className="rw-rq-textbtn" onClick={() => setParams({}, { replace: true })}>Show all</button>
                </p>
              ) : (
                <div className="rw-rq-empty">
                  <h2>No requirement is shown {place ? `for ${areaName}` : 'here'} yet</h2>
                  <p>Be the first. Tell us what you need and our team will look for it, even if you keep it off this page.</p>
                </div>
              )}
            </>
          )}
        </section>

        <section className="rw-rq-wrap rw-rq-how" aria-labelledby="rq-how">
          <h2 id="rq-how" style={{ fontFamily: serif }}>How it works</h2>
          <ol>
            {STEPS.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </section>

        <section className="rw-rq-wrap rw-rq-faq" aria-labelledby="rq-faq">
          <h2 id="rq-faq" style={{ fontFamily: serif }}>Questions</h2>
          <div>
            {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            <p className="rw-rq-more">
              Want to see what is for sale or rent? <Link to="/listings#listings">See listed properties</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  )
}
