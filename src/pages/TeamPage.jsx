/**
 * Team (/about/team): Rajiv Williams and the two directors.
 *
 * Names, titles and facts come from the About page. The portraits are the About page photos with
 * only the background removed, so all three can stand in front of the same lit wall.
 *
 * Breadcrumb, wrap, lede and booking close reuse developers-page.css.
 */
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { TEAM } from '../data/content'
import { LINKEDIN_PROFILE } from '../data/reviews'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import rajiv from '../assets/site/team-cut-rajiv.webp'
import priyanka from '../assets/site/team-cut-priyanka.webp'
import sridevi from '../assets/site/team-cut-sridevi.webp'
import './developers-page.css'
import './team-page.css'

const ROUTE = '/about/team'

/** The RW mark as two clean shapes, so it can be drawn as an outline. Left without the ® here: the header logo carries it. */
const RW_MARK =
  'M12 34H238A69.5 69.5 0 0 1 238 173H214L263 273L393 33H428L262 341L163 141H238A37.5 37.5 0 0 0 238 66H28ZM36 82H70L161 273L185 235L201 267L160 340Z'

const linkedinOf = (name) => TEAM.find((p) => p.name === name)?.linkedin

const LEAD = {
  name: 'Rajiv Williams',
  role: 'CEO & MD',
  photo: rajiv,
  size: [569, 857],
  linkedin: LINKEDIN_PROFILE,
}

const DIRECTORS = [
  {
    name: 'Priyanka Panda',
    role: 'Director of Sales',
    photo: priyanka,
    warm: true, // shot under warmer light than the other two
    size: [834, 1184],
    bio: 'Priyanka has 8+ years in luxury real estate sales and marketing. She sells by positioning, and is at her best in high-value closures. Under her leadership we run sales mandates end to end, from go-to-market strategy to a client experience that keeps your cash flow smooth.',
  },
  {
    name: 'Sridevi Vinjimur',
    role: 'Director of Operations',
    photo: sridevi,
    size: [517, 823],
    bio: 'Sridevi has 10+ years across industries, most of them in real estate. She leads hiring, finance, administration and client management, and brings experience in branding, technology, AI and digital platforms. She is the steady hand who leads the team through every challenge.',
  },
]

function Portrait({ person, eager }) {
  return (
    <div className="tm-wall">
      <span className="tm-light" aria-hidden="true" />
      <svg className="tm-mark" viewBox="12 33 416 308" aria-hidden="true">
        <path d={RW_MARK} />
      </svg>
      <img
        className={person.warm ? 'is-warm' : undefined}
        src={person.photo}
        width={person.size[0]}
        height={person.size[1]}
        alt={`${person.name}, ${person.role}`}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
      />
    </div>
  )
}

function LinkedIn({ person, href }) {
  return (
    <a className="tm-link" href={href} target="_blank" rel="noopener noreferrer">
      <span className="tm-sr">{person.name} on </span>LinkedIn
    </a>
  )
}

export default function TeamPage() {
  const wa = whatsappHref('Hi Team RW, I would like to talk to your team about my project.')

  return (
    <div className="rw-area dev-root">
      <Seo route={ROUTE} />
      <Header />

      <main className="dev-main">
        <section className="dev-hero" aria-labelledby="tm-page-title">
          <div className="dev-wrap">
            <nav aria-label="Breadcrumb" className="dev-crumb">
              <Link to="/">Home</Link>
              <span aria-hidden>›</span>
              <Link to="/about">About</Link>
              <span aria-hidden>›</span>
              <span aria-current="page">Team</span>
            </nav>
            <div className="tm-top">
              <h1 id="tm-page-title" className="tm-h1">{ROUTE_H1[ROUTE]}</h1>
              <article className="tm-card tm-lead">
                <Portrait person={LEAD} eager />
                <div className="tm-copy">
                  <h2 className="tm-name">{LEAD.name}</h2>
                  <p className="tm-role">{LEAD.role}</p>
                  <p className="tm-bio">
                    Rajiv Williams brings 16+ years of live deals, with ₹2,700 Cr generated and 1,200 professionals coached. He
                    coaches and consults from what he closed first.
                  </p>
                  <p className="tm-bio">
                    In a business built on trust, reputation is the only asset that compounds. So every engagement is measured
                    against work already done in the market.
                  </p>
                  <p className="tm-links">
                    <Link className="tm-link" to="/about">His full story</Link>
                    <LinkedIn person={LEAD} href={LEAD.linkedin} />
                  </p>
                </div>
              </article>
            </div>

            <div className="tm-pair">
              {DIRECTORS.map((p) => (
                <article key={p.name} className="tm-card">
                  <Portrait person={p} />
                  <div className="tm-copy">
                    <h2 className="tm-name">{p.name}</h2>
                    <p className="tm-role">{p.role}</p>
                    <p className="tm-bio">{p.bio}</p>
                    <p className="tm-links"><LinkedIn person={p} href={linkedinOf(p.name)} /></p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="dev-cta-band" aria-labelledby="tm-cta-title">
          <div className="dev-wrap dev-cta">
            <div className="dev-cta-copy">
              <h2 id="tm-cta-title" className="dev-cta-title">Talk to us about your project</h2>
              <p className="dev-cta-lede">
                Looking to work with us instead? See <Link className="tm-inline" to="/careers">open roles</Link>.
              </p>
            </div>
            <div className="dev-cta-actions">
              <BookButton interest="Strategy call" source="team" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>
                Book a strategy call
              </BookButton>
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" variant="outline">
                <span className="dev-wa"><WhatsAppIcon /><span>WhatsApp us</span></span>
              </CtaButton>
            </div>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
