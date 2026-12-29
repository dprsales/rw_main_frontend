import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { FOOTER_LINKS, serif } from '../theme'
import { ctaCopper } from '../styles'
import { getRequirement } from './api'
import { areaSlug, postedText } from './options'
import ReplyForm from './ReplyForm'
import RequirementRow from './RequirementRow'
import RequirementsPage from './RequirementsPage'
import './requirements.css'

/** /requirements/w-1024 is one requirement. /requirements/kokapet is every requirement in that area. */
export default function RequirementRoute() {
  const { slug = '' } = useParams()
  return /^w-\d+$/i.test(slug) ? <RequirementPage key={slug} refNo={slug} /> : <RequirementsPage key={slug} place={areaSlug(slug)} />
}

function ShareButton({ item }) {
  const [copied, setCopied] = useState(false)
  const url = `${window.location.origin}/requirements/${item.ref.toLowerCase()}`
  const share = async () => {
    const title = `${item.title} in ${item.areas.join(', ')}`
    try {
      if (navigator.share) return await navigator.share({ title, url })
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch { /* The visitor closed the share menu. */ }
  }
  return <button type="button" className="rw-rq-textbtn" onClick={share} aria-live="polite">{copied ? 'Link copied' : 'Share this requirement'}</button>
}

function RequirementPage({ refNo }) {
  const [state, setState] = useState({})
  const { hash } = useLocation()
  useEffect(() => {
    let on = true
    getRequirement(refNo)
      .then((item) => { if (on) setState({ item }) })
      .catch((err) => { if (on) setState({ error: err?.status === 404 ? 'missing' : 'failed' }) })
    return () => { on = false }
  }, [refNo])
  const { item, error } = state
  const live = item?.status === 'live'
  // "I have this property" on the board opens this page at the reply form.
  useEffect(() => {
    if (live && hash === '#reply') document.getElementById('reply')?.scrollIntoView({ block: 'start' })
  }, [live, hash])

  return (
    <>
      <Seo
        title={item ? `${item.title} in ${item.areas.join(', ')}` : 'Property requirement in Hyderabad'}
        description="A property someone is looking for in Hyderabad. If you have it, tell our team."
        noindex
      />
      <Header />
      <main className="rw-rq">
        <div className="rw-rq-wrap rw-rq-detail">
          <Link className="rw-rq-back" to="/requirements">All requirements</Link>
          {!item && !error && <p className="rw-rq-note" role="status">Loading...</p>}
          {error && (
            <div className="rw-rq-empty">
              <h1>{error === 'missing' ? 'We could not find this requirement' : 'We could not load this page'}</h1>
              <p>{error === 'missing' ? 'The link may be old. See what people are looking for now.' : 'Please check your connection and refresh the page.'}</p>
              <Link to="/requirements" className="rw-cta" style={ctaCopper}>See requirements</Link>
            </div>
          )}
          {item && (
            <div className={live ? 'rw-rq-split' : ''}>
              <article>
                {!live && <p className="rw-rq-closed">No longer needed</p>}
                <h1 style={{ fontFamily: serif }}>{item.title}</h1>
                <p className="rw-rq-place">{item.areas.join(', ')}</p>
                {live && (
                  <dl className="rw-rq-sheet">
                    <div><dt>Size</dt><dd>{item.size || 'Any'}</dd></div>
                    <div><dt>Budget</dt><dd>{item.budget || 'On request'}</dd></div>
                    <div><dt>When</dt><dd>{item.when || 'No fixed date'}</dd></div>
                    {item.details && <div><dt>Also</dt><dd>{item.details}</dd></div>}
                    <div><dt>Number</dt><dd>{item.ref}, {postedText(item.publishedAt).toLowerCase()}</dd></div>
                  </dl>
                )}
                {live ? <ShareButton item={item} /> : (
                  <p className="rw-rq-note">This one is closed. {item.similar?.length ? 'These are still open.' : ''}</p>
                )}
                <p className="rw-rq-more">
                  Looking for a property yourself? <Link to="/enquire?src=requirements">Post your requirement</Link>
                </p>
              </article>
              {live && <ReplyForm item={item} />}
            </div>
          )}
          {item?.similar?.length > 0 && (
            <section className="rw-rq-similar" aria-labelledby="rq-similar">
              <h2 id="rq-similar" style={{ fontFamily: serif }}>People also need</h2>
              <ul className="rw-rq-list">{item.similar.map((r) => <RequirementRow key={r.ref} item={r} />)}</ul>
            </section>
          )}
        </div>
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  )
}
