/**
 * For developers (/developers): the hub behind the first item in the header menu.
 *
 * One clear path: the problems developers bring to Team RW, in their own words, each row a link
 * to the service that fixes it, then one booking close. No testimonial, no service cards, no
 * stat row, no icon wall. The layout is scoped in developers-page.css so it keeps the site's
 * dark/gold tokens and type without adding another design language.
 */
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './developers-page.css'

const ROUTE = '/developers'

/** The developer's problem first, then the service that answers it. Order: biggest engagement first. */
const ROUTES = [
  { problem: 'We need a team to sell the whole project.', service: 'Sales Mandate', to: '/developers/sales-mandate' },
  { problem: 'Our launch needs a brand buyers remember.', service: 'Branding and Marketing', to: '/brandconsulting' },
  { problem: 'Site visits happen. Closures do not.', service: 'Sales Consulting', to: '/developers/sales-consulting' },
  { problem: 'Our team needs to close bigger tickets.', service: 'Sales Coaching', to: '/developers/sales-training' },
  { problem: 'We want brokers selling our project.', service: 'Channel partners', to: '/channelpartner' },
]

export default function DevelopersPage() {
  const wa = whatsappHref('Hi Team RW, I am a developer and would like to talk about sales for my project.')

  return (
    <div className="rw-area dev-root">
      <Seo route={ROUTE} />
      <Header />

      <main className="dev-main">
        <section className="dev-hero" aria-labelledby="dev-title">
          <div className="dev-wrap">
            <nav aria-label="Breadcrumb" className="dev-crumb">
              <Link to="/">Home</Link>
              <span aria-hidden>›</span>
              <span aria-current="page">For developers</span>
            </nav>

            <div className="dev-intro">
              <h1 id="dev-title" className="dev-h1">
                <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
                <span aria-hidden>Tell us where sales are <span className="dev-accent">stuck.</span></span>
              </h1>
              <p className="dev-lede">
                ₹2,700 Cr in sales generated over 16+ years in Hyderabad real estate. Pick the line that sounds like your project.
              </p>
            </div>

            <ul className="dev-list" aria-label="What developers come to us for">
              {ROUTES.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="dev-row">
                    <span className="dev-problem">{r.problem}</span>
                    <span className="dev-service">
                      {r.service}
                      <span className="dev-arrow" aria-hidden>→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="dev-cta-band" aria-labelledby="dev-cta-title">
          <div className="dev-wrap dev-cta">
            <div className="dev-cta-copy">
              <h2 id="dev-cta-title" className="dev-cta-title">Want this for your project?</h2>
              <p className="dev-cta-lede">Book a strategy call with Rajiv Williams, or message the team on WhatsApp.</p>
            </div>
            <div className="dev-cta-actions">
              <BookButton interest="Strategy call" source="developers" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>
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
