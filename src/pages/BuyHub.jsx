/**
 * Buy hub (wireframe: /buy). Routes buyers by home type and by area, with live project counts
 * from the projects API. Types without a finished page show as coming soon.
 */
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { AREAS } from '../data/areas'
import { ROUTE_H1, SITE } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { ClosingCta, Section, WhatsAppIcon, whatsappHref } from './AreaPage'
import { AreaCard, useAreaCounts } from './AreasIndex'
import './area-page.css'

const ROUTE = '/buy'
const BUILT = Object.values(AREAS)

const TYPES = [
  { key: 'villas', label: 'Luxury villas', to: '/buy/luxury-villas-hyderabad', p: 'Independent homes in gated communities, mostly 4 and 5 BHK, from Kokapet and Mokila to Tukkuguda.', word: ['villa project', 'villa projects'] },
  { key: 'apartments', label: 'Luxury apartments', to: '/buy/luxury-apartments-hyderabad', p: 'High-rise homes in the Financial District, Kokapet, Narsingi, Tellapur and beyond, from 3 BHK up.', word: ['apartment project', 'apartment projects'] },
]

const SOON = [
  { label: 'Plots and farm land', to: '/buy/plots-hyderabad' },
  { label: 'New launch projects', to: '/buy/new-launch-projects-hyderabad' },
]

const HELP = [
  { h: 'A shortlist that fits', p: 'Tell us your budget, how many bedrooms, villa or apartment, and where you work. We send the projects that fit, with floor plans and possession dates.' },
  { h: 'Site visits, arranged', p: 'We set up the visits on the days that suit you and walk the sites with you, so you can see the actual homes and the neighbourhood.' },
  { h: 'Side by side, honestly', p: 'We compare projects for you on size, layout, facing, location and handover, and tell you plainly what each one does well and where it falls short.' },
]

const FAQS = [
  { q: 'Which areas of Hyderabad are best for luxury homes?', a: 'Most luxury projects are on the west side: Kokapet, the Financial District and Neopolis, Narsingi, Tellapur and Gachibowli for apartments, and Gandipet, Mokila and Kollur for villas. Shamshabad and Tukkuguda suit buyers who want space near the airport. Each area guide lists every project we represent there.' },
  { q: 'Should I buy a villa or an apartment in Hyderabad?', a: 'Apartments put you closer to the office hubs, with clubhouses and security built in. Villas give you your own plot and more space, usually a little further out. Tell us how you live and we’ll show you both if you’re undecided.' },
  { q: 'Are there ready to move luxury homes in Hyderabad?', a: 'Yes, some projects already have their occupancy certificate. Use the status filter on the villa and apartment pages, or message us and we’ll tell you which homes are ready or closest to handover.' },
  { q: 'Can you help if I am buying from abroad?', a: 'Yes. We can share project details, video walkthroughs and documents over WhatsApp and set up visits for family on your behalf. Our NRI buyers page explains each step.' },
]

function plural(n, w) {
  return `${n} ${n === 1 ? w[0] : w[1]}`
}

export default function BuyHub() {
  const { loading, byArea, city } = useAreaCounts()
  const wa = whatsappHref('Hi, I am looking to buy a home in Hyderabad.')
  const page = useMemo(() => ({
    name: 'Hyderabad',
    slug: 'buy',
    cta: {
      title: 'Tell us what you’re looking for',
      body: 'Villa or apartment, how many bedrooms, your budget, where you work and when you want to move. We’ll send three projects that fit and set up the site visits.',
    },
  }), [])

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Buy', item: `${SITE.url}${ROUTE}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    },
  ]), [])

  return (
    <div className="rw-area">
      <Seo route={ROUTE} jsonLd={jsonLd} />
      <Header />

      <main>
        <section className="rw-area-hero rw-area-hero--slim">
          <div className="rw-area-wrap">
            <nav className="rw-area-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden>›</span>
              <span aria-current="page">Buy</span>
            </nav>
            <p className="rw-area-kicker">Buy property in Hyderabad · luxury villas and apartments</p>
            <h1 className="rw-area-h1">{ROUTE_H1[ROUTE]}</h1>
            <div className="rw-area-prose">
              <p>
                Start with the kind of home you want, or the part of the city you want to live in. Every project we represent
                has its own page with floor plans, RERA details and photos.
              </p>
              <p>
                {loading || !city?.all
                  ? 'Browse by home type or by area below, or tell us what you need and we’ll send a shortlist.'
                  : `${city.all} projects across Hyderabad, with ${BUILT.length} area guides. Browse below, or tell us what you need and we’ll send a shortlist.`}
              </p>
            </div>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> Get a shortlist
              </CtaButton>
              <BookButton specular interest="Buying a home in Hyderabad" source="buy">
                Book a call
              </BookButton>
            </div>
          </div>
        </section>

        <Section id="types" kicker="Browse by home type" title="What kind of home are you looking for?">
          <div className="rw-area-info">
            {TYPES.map((t) => (
              <article key={t.key} className="rw-area-infocard">
                <h3><Link to={t.to} className="rw-areas-soon-link">{t.label}</Link></h3>
                <p>{t.p}</p>
                <Link to={t.to} className="rw-area-linkbtn">
                  {loading || !city ? 'See every project' : `See ${plural(city[t.key], t.word)}`} <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="rw-areas-soon-grid">
            {SOON.map((s) => (
              <article key={s.to} className="rw-areas-soon">
                <Link to={s.to} className="rw-areas-card-name rw-areas-soon-link">{s.label}</Link>
                <span className="rw-area-tag">Guide coming soon</span>
              </article>
            ))}
          </div>
          <div className="rw-area-links">
            <Link to="/projects" className="rw-area-linkbtn">All projects <span aria-hidden>→</span></Link>
            <Link to="/enquire?want=buy" className="rw-area-linkbtn">Did not find it? Post your requirement <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="areas" kicker="Browse by area" title="Where in Hyderabad?">
          <div className="rw-areas-grid">
            {BUILT.map((a) => <AreaCard key={a.route} area={a} counts={byArea[a.route]} loading={loading} />)}
          </div>
          <div className="rw-area-links">
            <Link to="/areas" className="rw-area-linkbtn">All areas <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="help" kicker="How we help" title="Buying with RW Realty">
          <div className="rw-area-info">
            {HELP.map((c) => (
              <article key={c.h} className="rw-area-infocard">
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="faqs" kicker="Questions buyers ask" title="Buying property in Hyderabad: FAQs">
          <div className="rw-area-faqs">
            {FAQS.map((q) => (
              <details key={q.q} className="rw-area-faq">
                <summary>{q.q}</summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <ClosingCta area={page} wa={wa} />
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
