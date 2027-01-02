/**
 * Coming soon page for a Hyderabad area with no finished guide yet (data/areas-soon.js).
 * Honest and short: no projects listed here yet, a way to ask, and the nearest finished areas.
 * Kept out of Google (noindex) until the writer's guide for the area is in data/page-guides.js.
 * Then the page shows that guide below the top section, drops the "guide coming soon" lines,
 * and takes its Google title from ROUTE_SEO, indexed.
 */
import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import PageGuide from '../components/PageGuide'
import { AREAS } from '../data/areas'
import { AREA_SIDES, AREAS_SOON_BY_SLUG } from '../data/areas-soon'
import { PAGE_GUIDES } from '../data/page-guides'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './area-page.css'

const byRoute = Object.fromEntries(Object.values(AREAS).map((x) => [x.route, x]))

export function AreaSoonPage({ area }) {
  const side = AREA_SIDES.find((s) => s.id === area.side)
  const near = area.near.map((r) => byRoute[r]).filter(Boolean)
  const wa = whatsappHref(`Hi, I am looking for a home in ${area.name}, Hyderabad.`)
  const guide = Boolean(PAGE_GUIDES[area.route])

  return (
    <div className="rw-area">
      {guide ? (
        <Seo route={area.route} />
      ) : (
        <Seo
          title={`Homes in ${area.name}, Hyderabad | Rajiv Williams`}
          description={`Our ${area.name} area guide is coming soon. Tell us what you are looking for in ${area.name} and we will share what we have.`}
          noindex
        />
      )}
      <Header />

      <main>
        <section className="rw-area-hero rw-area-hero--slim">
          <div className="rw-area-wrap">
            <nav className="rw-area-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden>›</span>
              <Link to="/areas">Areas</Link><span aria-hidden>›</span>
              <span aria-current="page">{area.name}</span>
            </nav>
            {side && <p className="rw-area-kicker">{side.label}</p>}
            <h1 className="rw-area-h1">Homes in {area.name}, Hyderabad</h1>
            {!guide && <span className="rw-area-tag">Guide coming soon</span>}
            <div className="rw-area-prose">
              {!guide && <p>We are writing our {area.name} guide. We don’t have a project to show here yet.</p>}
              <p>Looking for a home in {area.name}? Tell us what you need and we’ll share what we know, or suggest areas nearby that fit.</p>
            </div>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> Ask us on WhatsApp
              </CtaButton>
              <BookButton specular interest={`Home in ${area.name}`} source={`area-${area.slug}`}>
                Book a call
              </BookButton>
            </div>
          </div>
        </section>

        <PageGuide route={area.route} />

        <section className="rw-area-section">
          <div className="rw-area-wrap">
            <h2 className="rw-area-h2">{near.length ? `Areas near ${area.name} with projects` : 'Areas with projects'}</h2>
            <div className="rw-area-nearby">
              {(near.length ? near : Object.values(AREAS)).map((n) => (
                <Link key={n.route} to={n.route} className="rw-area-near">
                  <span className="rw-area-near-name">{n.name}</span>
                </Link>
              ))}
            </div>
            <div className="rw-area-links">
              <Link to="/areas" className="rw-area-linkbtn">All areas <span aria-hidden>→</span></Link>
              <Link to="/projects" className="rw-area-linkbtn">All projects <span aria-hidden>→</span></Link>
            </div>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}

/** Route element for /areas/:slug when the slug has no finished guide. Unknown slugs go to /areas. */
export default function AreaSoonRoute() {
  const { slug } = useParams()
  const area = AREAS_SOON_BY_SLUG[slug]
  if (!area) return <Navigate to="/areas" replace />
  return <AreaSoonPage key={slug} area={area} />
}
