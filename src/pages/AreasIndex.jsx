/**
 * /areas index (wireframe: Areas hub). Every area from the sitemap in menu order. Areas with a
 * finished page link to it with live project counts; the rest show as coming soon. Uses the area
 * page look (area-page.css), Poppins only, dark and copper.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import { AREAS } from '../data/areas'
import { HUBS } from '../data/sitemap-hubs'
import { AREA_SIDES, AREAS_SOON } from '../data/areas-soon'
import { ROUTE_H1, SITE } from '../data/seo-config'
import { fetchProjectIndex, projectsInArea } from '../data/area-projects'
import { FOOTER_LINKS, WHATSAPP } from '../theme'
import skyline from '../assets/site/kokapet-night-skyline.jpg'
import './area-page.css'

const ROUTE = '/areas'
const BUILT = Object.values(AREAS)
const byRoute = Object.fromEntries(BUILT.map((a) => [a.route, a]))

/** Sitemap order, so the page matches the Areas menu. */
const LIST = HUBS['/areas'].links.map(({ to, label }) => ({ route: to, label, area: byRoute[to] || null }))

/** Short ways in, built only from each area's own checked facts. */
const PICKS = [
  {
    h: 'Close to the office',
    p: 'High-rise apartment towers a short drive from HITEC City, Gachibowli and the Financial District.',
    routes: ['/areas/gachibowli', '/areas/financial-district-neopolis', '/areas/manikonda-puppalguda', '/areas/narsingi'],
  },
  {
    h: 'A villa in a gated community',
    p: 'Gated villa communities in west Hyderabad, close to the ORR.',
    routes: ['/areas/gandipet-mokila', '/areas/kollur'],
  },
  {
    h: 'Gated communities on the ORR',
    p: 'Gated apartment and villa communities on or close to the Outer Ring Road.',
    routes: ['/areas/tellapur', '/areas/kollur', '/areas/narsingi'],
  },
  {
    h: 'An established address',
    p: 'Luxury towers in Jubilee Hills and Shaikpet, next to Banjara Hills and a short drive from HITEC City.',
    routes: ['/areas/jubilee-hills'],
  },
  {
    h: 'Close to the airport',
    p: 'Villas and apartments around Shamshabad, and gated villa communities in Tukkuguda, about 7 to 10 km from the airport by road.',
    routes: ['/areas/shamshabad', '/areas/tukkuguda'],
  },
  {
    h: 'Next to Gandipet lake',
    p: 'Kokapet sits between the Financial District and Gandipet lake, with its own ORR exit.',
    routes: ['/areas/kokapet', '/areas/gandipet-mokila'],
  },
]

/** Live counts per finished area: all projects, villas, apartments. Null while loading. */
export function useAreaCounts() {
  const [index, setIndex] = useState(null)
  useEffect(() => {
    let live = true
    fetchProjectIndex().then((rows) => live && setIndex(rows)).catch(() => live && setIndex([]))
    return () => { live = false }
  }, [])

  return useMemo(() => {
    if (!index) return { loading: true, byArea: {}, total: 0, city: null }
    const byArea = {}
    const seen = new Set()
    BUILT.forEach((a) => {
      const list = projectsInArea(index, a.match)
      list.forEach((p) => seen.add(p.slug))
      byArea[a.route] = {
        all: list.length,
        villas: list.filter((p) => p.type === 'Villas').length,
        apartments: list.filter((p) => p.type === 'Apartments').length,
      }
    })
    return {
      loading: false, byArea, total: seen.size,
      city: { all: index.length, villas: index.filter((p) => p.type === 'Villas').length, apartments: index.filter((p) => p.type === 'Apartments').length },
    }
  }, [index])
}

function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`
}

export function AreaCard({ area, counts, loading }) {
  const c = counts || { all: 0, villas: 0, apartments: 0 }
  return (
    <article className="rw-areas-card">
      <Link to={area.route} className="rw-areas-card-link" aria-label={`${area.name}: see every project`}>
        <span className="rw-area-card-img">
          <img src={area.hero?.src || skyline} alt={area.hero?.alt || `${area.name}, Hyderabad`} loading="lazy" decoding="async" />
        </span>
        <span className="rw-areas-card-body">
          <span className="rw-areas-card-name">{area.name}</span>
          <span className="rw-areas-card-count">
            {loading ? 'Counting projects' : c.all ? plural(c.all, 'project', 'projects') : 'Projects on request'}
          </span>
          <ul className="rw-areas-card-facts">
            {area.facts.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </span>
      </Link>
      {!loading && (c.villas > 0 || c.apartments > 0) && (
        <div className="rw-areas-card-sub">
          {c.villas > 0 && (
            <Link to={`${area.route}/villas`} className="rw-area-linkbtn">{plural(c.villas, 'villa project', 'villa projects')} <span aria-hidden>→</span></Link>
          )}
          {c.apartments > 0 && (
            <Link to={`${area.route}/apartments`} className="rw-area-linkbtn">{plural(c.apartments, 'apartment project', 'apartment projects')} <span aria-hidden>→</span></Link>
          )}
        </div>
      )}
    </article>
  )
}

function SoonCard({ label, route }) {
  return (
    <article className="rw-areas-soon">
      <Link to={route} className="rw-areas-card-name rw-areas-soon-link">{label}</Link>
      <span className="rw-area-tag">Guide coming soon</span>
      <a
        className="rw-area-linkbtn"
        href={whatsappHref(`Hi, I am looking for a home in ${label}.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ask us about ${label} on WhatsApp`}
      >
        Ask us on WhatsApp <span aria-hidden>→</span>
      </a>
    </article>
  )
}

export default function AreasIndex() {
  const { loading, byArea, total } = useAreaCounts()
  const built = LIST.filter((x) => x.area)
  const soon = AREAS_SOON
  const wa = whatsappHref('Hi, I would like help choosing an area in Hyderabad.')

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Areas', item: `${SITE.url}${ROUTE}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Hyderabad areas',
      itemListElement: built.map((x, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: x.area.name,
        url: `${SITE.url}${x.route}`,
      })),
    },
  ]), [built])

  return (
    <div className="rw-area">
      <Seo route={ROUTE} jsonLd={jsonLd} />
      <Header />

      <main>
        <section className="rw-area-hero rw-area-hero--slim">
          <div className="rw-area-wrap">
            <nav className="rw-area-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden>›</span>
              <span aria-current="page">Areas</span>
            </nav>
            <p className="rw-area-kicker">Areas in Hyderabad · luxury homes by locality</p>
            <h1 className="rw-area-h1">{ROUTE_H1[ROUTE]}</h1>
            <div className="rw-area-prose">
              <p>
                Where you buy in Hyderabad shapes your commute, your schools and the kind of home you can get. Each area guide
                lists every project we represent there, with villas and apartments, new launches, ready-to-move homes, a map and
                answers to the questions buyers ask first.
              </p>
              <p>
                {loading || !total
                  ? 'Pick an area to see its live project list, or tell us what you need and we’ll suggest where to look.'
                  : `${total} projects across ${built.length} area guides, and more areas on the way. Pick an area, or tell us what you need and we’ll suggest where to look.`}
              </p>
            </div>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> Help me choose an area
              </CtaButton>
              <BookButton specular interest="Area shortlist" source="areas">
                Book a strategy call
              </BookButton>
            </div>
          </div>
        </section>

        <section id="guides" className="rw-area-section">
          <div className="rw-area-wrap">
            <p className="rw-area-kicker">Area guides</p>
            <h2 className="rw-area-h2">Explore by area</h2>
            <div className="rw-areas-grid">
              {built.map((x) => (
                <AreaCard key={x.route} area={x.area} counts={byArea[x.route]} loading={loading} />
              ))}
            </div>
          </div>
        </section>

        <section id="choose" className="rw-area-section">
          <div className="rw-area-wrap">
            <p className="rw-area-kicker">Not sure where to start</p>
            <h2 className="rw-area-h2">Start with what matters most</h2>
            <div className="rw-area-info rw-areas-picks">
              {PICKS.map((pick) => (
                <article key={pick.h} className="rw-area-infocard">
                  <h3>{pick.h}</h3>
                  <p>{pick.p}</p>
                  <div className="rw-areas-pick-links">
                    {pick.routes.map((r) => byRoute[r] && (
                      <Link key={r} to={r} className="rw-area-linkbtn">{byRoute[r].name} <span aria-hidden>→</span></Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {soon.length > 0 && (
          <section id="coming-soon" className="rw-area-section">
            <div className="rw-area-wrap">
              <p className="rw-area-kicker">More areas</p>
              <h2 className="rw-area-h2">Guides on the way</h2>
              <p className="rw-area-lede">
                Every part of Hyderabad, side by side. We are writing these guides now. Looking in one of these areas already? Message us and we’ll share what we have.
              </p>
              {AREA_SIDES.map((side) => {
                const list = soon.filter((x) => x.side === side.id)
                return list.length > 0 && (
                  <div key={side.id} className="rw-areas-soon-group">
                    <h3 className="rw-areas-soon-side">{side.label}</h3>
                    <div className="rw-areas-soon-grid">
                      {list.map((x) => <SoonCard key={x.route} label={x.name} route={x.route} />)}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        <section className="rw-area-cta">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">Tell us how you live. We’ll suggest where to look.</h2>
            <p className="rw-area-lede">
              Share your office, your budget and whether you want a villa or an apartment. We’ll send a shortlist across areas and
              set up site visits.
            </p>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> WhatsApp us
              </CtaButton>
              <BookButton specular interest="Area site visit" source="areas">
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
