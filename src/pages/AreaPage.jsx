/**
 * Area page template (wireframe: /areas/kokapet). Copy lives in data/areas.js; the project
 * list, counts and filters come live from the projects API. Poppins only, dark and copper.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { AREA_NEARBY } from '../data/areas'
import { SITE } from '../data/seo-config'
import { fetchPhotos, fetchProjectIndex, formatBhk, formatSqft, projectsInArea } from '../data/area-projects'
import { FOOTER_LINKS, WHATSAPP } from '../theme'
import skyline from '../assets/site/kokapet-night-skyline.jpg'
import './area-page.css'

const TYPE_OPTIONS = [['', 'All types'], ['Villas', 'Villas'], ['Apartments', 'Apartments']]
const BHK_OPTIONS = [['', 'Any BHK'], ['2', '2 BHK'], ['3', '3 BHK'], ['4', '4 BHK'], ['5', '5 BHK'], ['6', '6 BHK']]
const STATUS_OPTIONS = [['', 'Any status'], ['ready', 'Ready to move'], ['construction', 'Under construction']]

function whatsappHref(text) {
  return `${WHATSAPP}?text=${encodeURIComponent(text)}`
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.89.9-3-.2-.31a8.1 8.1 0 1 1 6.8 3.73Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.94-1.2 7.3 7.3 0 0 1-1.34-1.67c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}

/** Real map centred on the area. Google's keyless embed, loaded only when it scrolls into view. */
function AreaMap({ area }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(area.map.query)}&z=${area.map.zoom}&hl=en&output=embed`
  return (
    <iframe
      className="rw-area-map"
      title={`Map of ${area.name}, Hyderabad`}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}

function ProjectCard({ p }) {
  const meta = [formatBhk(p.bhk), formatSqft(p.sqft)].filter(Boolean).join(' · ')
  const { pathname, search } = useLocation()
  return (
    <Link to={`/projects/${p.slug}`} state={{ fromArea: pathname + search }} className="rw-area-card">
      <span className="rw-area-card-img">
        {p.image ? (
          <img src={p.image} alt={`${p.title}, ${p.location}`} loading="lazy" decoding="async" />
        ) : (
          <span className="rw-area-card-ph" aria-hidden>{p.title.charAt(0)}</span>
        )}
        <span className="rw-area-card-tags">
          {p.type && <span className="rw-area-tag">{p.type === 'Villas' ? 'Villas' : 'Apartments'}</span>}
          {p.ready && <span className="rw-area-tag is-ready">Ready to move</span>}
        </span>
      </span>
      <span className="rw-area-card-body">
        <span className="rw-area-card-title">{p.title}</span>
        <span className="rw-area-card-loc">{p.location}</span>
        {meta && <span className="rw-area-card-meta">{meta}</span>}
        {p.possession && <span className="rw-area-card-meta">Possession {p.possession.label}</span>}
      </span>
    </Link>
  )
}

function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`rw-area-section ${className}`}>
      <div className="rw-area-wrap">
        {kicker && <p className="rw-area-kicker">{kicker}</p>}
        <h2 className="rw-area-h2">{title}</h2>
        {children}
      </div>
    </section>
  )
}

function SelectBox({ label, value, onChange, options }) {
  return (
    <label className="rw-area-select">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  )
}

export default function AreaPage({ area }) {
  const [index, setIndex] = useState(null) // null = loading
  const [params, setParams] = useSearchParams()

  useEffect(() => {
    let live = true
    fetchProjectIndex()
      .then((rows) => {
        if (!live) return
        setIndex(rows)
        fetchPhotos(projectsInArea(rows, area.match)).then((photos) => {
          if (live) setIndex((cur) => cur && cur.map((r) => (photos[r.slug] ? { ...r, image: photos[r.slug] } : r)))
        })
      })
      .catch(() => { if (live) setIndex([]) })
    return () => { live = false }
  }, [area])

  const all = useMemo(() => (index ? projectsInArea(index, area.match) : []), [index, area])
  const loading = index === null

  const filters = {
    q: params.get('q') || '',
    type: params.get('type') || '',
    bhk: params.get('bhk') || '',
    status: params.get('status') || '',
    location: params.get('location') || '',
  }
  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const clearFilters = () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })
  const showFiltered = (patch) => {
    const next = new URLSearchParams()
    Object.entries(patch).forEach(([k, v]) => v && next.set(k, v))
    setParams(next, { replace: true, preventScrollReset: true })
    window.setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30)
  }

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase()
    return all.filter((p) => {
      if (q && !`${p.title} ${p.location}`.toLowerCase().includes(q)) return false
      if (filters.type && p.type !== filters.type) return false
      if (filters.bhk && !p.bhk.some((b) => Math.floor(b) === Number(filters.bhk))) return false
      if (filters.status === 'ready' && !p.ready) return false
      if (filters.status === 'construction' && p.ready) return false
      if (filters.location && p.zone !== filters.location) return false
      return true
    })
  }, [all, filters.q, filters.type, filters.bhk, filters.status, filters.location])
  const hasFilter = Object.values(filters).some(Boolean)

  const villas = all.filter((p) => p.type === 'Villas').slice(0, 3)
  const apartments = all.filter((p) => p.type === 'Apartments').slice(0, 4)
  const ready = all.filter((p) => p.ready).slice(0, 4)
  const hasNeopolis = all.some((p) => p.zone === 'neopolis')

  const nearby = useMemo(
    () => (index ? AREA_NEARBY.map((n) => ({ ...n, count: projectsInArea(index, n.match).length })).filter((n) => n.route !== area.route) : []),
    [index, area],
  )

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Areas', item: `${SITE.url}/areas` },
        { '@type': 'ListItem', position: 3, name: area.name, item: `${SITE.url}${area.route}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]), [area])

  const wa = whatsappHref(area.whatsapp)
  const count = all.length

  return (
    <div className="rw-area">
      <Seo route={area.route} jsonLd={jsonLd} />
      <Header />

      <main>
        <section className="rw-area-hero">
          <div className="rw-area-wrap rw-area-hero-grid">
            <div className="rw-area-hero-copy">
              <nav className="rw-area-crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link><span aria-hidden>›</span>
                <Link to="/areas">Areas</Link><span aria-hidden>›</span>
                <span aria-current="page">{area.name}</span>
              </nav>
              <p className="rw-area-kicker">{area.kicker}</p>
              <h1 className="rw-area-h1">{area.h1}</h1>
              {area.intro.map((p) => <p key={p} className="rw-area-lede">{p}</p>)}
              <p className="rw-area-lede">{area.introCount(count)}</p>
              <ul className="rw-area-facts">
                {area.facts.map((f) => <li key={f}>{f}</li>)}
                {count > 0 && <li>{count} projects</li>}
              </ul>
              <div className="rw-area-actions">
                <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                  <WhatsAppIcon /> Get the {area.name} shortlist
                </CtaButton>
                <BookButton specular interest={`${area.name} site visit`} source={area.slug}>
                  Book a site visit
                </BookButton>
              </div>
            </div>
            <div className="rw-area-hero-art">
              <img className="rw-area-hero-img" src={skyline} alt="" width="1600" height="1000" decoding="async" />
              {area.reach && (
                <div className="rw-area-reach">
                  <p className="rw-area-reach-title">From {area.name}</p>
                  <ul>
                    {area.reach.map(([place, time]) => (
                      <li key={place}><span>{place}</span><span>{time}</span></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <Section id="projects" kicker={area.projects.kicker} title={area.projects.title} className="rw-area-projects">
          <p className="rw-area-lede">{area.projects.lede}</p>

          <div className="rw-area-filters" role="search">
            <label className="rw-area-search">
              <span className="sr-only">Search project, developer or landmark</span>
              <input
                type="search"
                placeholder="Search project or landmark"
                value={filters.q}
                onChange={(e) => setFilter('q', e.target.value)}
              />
            </label>
            <SelectBox label="Villa or apartment" value={filters.type} onChange={(v) => setFilter('type', v)} options={TYPE_OPTIONS} />
            <SelectBox label="Bedrooms" value={filters.bhk} onChange={(v) => setFilter('bhk', v)} options={BHK_OPTIONS} />
            <SelectBox label="Status" value={filters.status} onChange={(v) => setFilter('status', v)} options={STATUS_OPTIONS} />
            {hasNeopolis && (
              <SelectBox
                label="Part of Kokapet"
                value={filters.location}
                onChange={(v) => setFilter('location', v)}
                options={[['', 'All parts'], ['neopolis', 'Neopolis'], ['main', 'Kokapet main road']]}
              />
            )}
          </div>

          <p className="rw-area-count" role="status" aria-live="polite">
            {loading ? 'Loading projects' : `${filtered.length} of ${count} projects`}
            {hasFilter && <button type="button" className="rw-area-linkbtn" onClick={clearFilters}>Clear filters</button>}
          </p>

          {loading ? (
            <div className="rw-area-grid" aria-hidden>
              {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="rw-area-card is-skeleton" />)}
            </div>
          ) : filtered.length ? (
            <div className="rw-area-grid">
              {filtered.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          ) : (
            <div className="rw-area-empty">
              <p>{count ? 'No project matches these filters.' : 'The project list is not available right now.'}</p>
              {count ? (
                <button type="button" className="rw-area-linkbtn" onClick={clearFilters}>Clear filters</button>
              ) : (
                <a className="rw-area-linkbtn" href={wa} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
              )}
            </div>
          )}
        </Section>

        <Section id="villas" kicker={area.villas.kicker} title={area.villas.title}>
          <div className="rw-area-prose">
            {area.villas.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          {villas.length > 0 && <div className="rw-area-grid rw-area-grid--3">{villas.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>}
          <div className="rw-area-links">
            <button type="button" className="rw-area-linkbtn" onClick={() => showFiltered({ type: 'Villas' })}>
              See all villas in {area.name} <span aria-hidden>→</span>
            </button>
            <Link to={area.villas.moreTo} className="rw-area-linkbtn">{area.villas.more} <span aria-hidden>→</span></Link>
            <Link to={area.villas.altLink.to} className="rw-area-linkbtn">{area.villas.altLink.label} <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="apartments" kicker={area.apartments.kicker} title={area.apartments.title}>
          <div className="rw-area-prose">
            {area.apartments.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          {apartments.length > 0 && <div className="rw-area-grid rw-area-grid--4">{apartments.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>}
          <div className="rw-area-links">
            <button type="button" className="rw-area-linkbtn" onClick={() => showFiltered({ type: 'Apartments' })}>
              See all apartments in {area.name} <span aria-hidden>→</span>
            </button>
            <Link to={area.apartments.moreTo} className="rw-area-linkbtn">{area.apartments.more} <span aria-hidden>→</span></Link>
          </div>
        </Section>

        {ready.length > 0 && (
          <Section id="ready" kicker={area.ready.kicker} title={area.ready.title}>
            <p className="rw-area-lede">{area.ready.body}</p>
            <div className="rw-area-grid rw-area-grid--4">{ready.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
            <div className="rw-area-links">
              <button type="button" className="rw-area-linkbtn" onClick={() => showFiltered({ status: 'ready' })}>
                See ready-to-move homes in {area.name} <span aria-hidden>→</span>
              </button>
            </div>
          </Section>
        )}

        <Section id="living" kicker={area.living.kicker} title={area.living.title}>
          <p className="rw-area-lede">{area.living.lede}</p>
          <div className="rw-area-info">
            {area.living.cards.map((c) => (
              <article key={c.h} className="rw-area-infocard">
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </article>
            ))}
          </div>
          <div className="rw-area-mapbox"><AreaMap area={area} /></div>
        </Section>

        <Section id="compare" kicker={area.compare.kicker} title={area.compare.title}>
          <div className="rw-area-prose">
            {area.compare.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="rw-area-links">
            {hasNeopolis && (
              <button type="button" className="rw-area-linkbtn" onClick={() => showFiltered({ location: 'neopolis' })}>
                Neopolis projects in {area.name} <span aria-hidden>→</span>
              </button>
            )}
            <Link to={area.compare.guide.to} className="rw-area-linkbtn">{area.compare.guide.label} <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="faqs" kicker={area.faqKicker} title={area.faqTitle}>
          <div className="rw-area-faqs">
            {area.faqs.map((f) => (
              <details key={f.q} className="rw-area-faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {nearby.some((n) => n.count > 0) && (
          <Section id="nearby" title={`Areas near ${area.name}`}>
            <div className="rw-area-nearby">
              {nearby.filter((n) => n.count > 0).map((n) => (
                <Link key={n.route} to={n.route} className="rw-area-near">
                  <span className="rw-area-near-name">{n.name}</span>
                  <span className="rw-area-near-count">{n.count} {n.count === 1 ? 'project' : 'projects'}</span>
                </Link>
              ))}
            </div>
          </Section>
        )}

        <section className="rw-area-cta">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">{area.cta.title}</h2>
            <p className="rw-area-lede">{area.cta.body}</p>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                  <WhatsAppIcon /> WhatsApp us
                </CtaButton>
              <BookButton specular interest={`${area.name} site visit`} source={area.slug}>
                Book a site visit
              </BookButton>
            </div>
            <p className="rw-area-nri">
              Buying from abroad? <Link to="/buy/nri-property-investment-hyderabad">NRI guide <span aria-hidden>→</span></Link>
            </p>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
