/**
 * NRI buyers page (wireframe 05: /buy/nri-property-investment-hyderabad). It doesn't list projects
 * itself: it explains buying from abroad and sends buyers into the area guides and the villa and
 * apartment pages, with live counts. Copy follows the wireframe.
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
import { useAreaCounts } from './AreasIndex'
import './area-page.css'

const ROUTE = '/buy/nri-property-investment-hyderabad'

const STEPS = [
  { h: 'Tell us what you want', p: 'A short call in your time zone: budget, villa or apartment, area, and whether it’s to live in or to rent out.' },
  { h: 'Get a shortlist', p: 'Three projects that fit, with floor plans, RERA details and our honest view of each.' },
  { h: 'See it on video', p: 'A live video walkthrough of the site and the sample home, filmed by our team, not the developer’s.' },
  { h: 'Check the documents', p: 'We share the RERA registration, title documents and approvals so you and your lawyer can review them.' },
  { h: 'Book and pay', p: 'Booking and payments are made from your NRE or NRO account. We coordinate with the developer at every stage.' },
  { h: 'Sign and register', p: 'Sign in person on a visit, or through a power of attorney given to someone you trust in India.' },
]

const WHERE = [
  { name: 'Kokapet', areas: ['kokapet'], p: 'Next to the Financial District, with new high-rise towers and strong rental demand from senior professionals.' },
  { name: 'Financial District & Neopolis', areas: ['financial-district-neopolis'], p: 'Walk-to-work towers from well-known developers, in the government-planned Neopolis layout.' },
  { name: 'Gandipet & Mokila', areas: ['gandipet-mokila'], p: 'The city’s villa belt, for NRIs planning to come home to a house with a garden.' },
  { name: 'Narsingi', areas: ['narsingi'], p: 'Villas and apartments just past Kokapet, a little calmer and greener.' },
  { name: 'Kollur & Tellapur', areas: ['kollur', 'tellapur'], p: 'Large gated communities with more open space, a short drive from the Financial District.' },
]

const FAQS = [
  { q: 'Can NRIs buy property in India?', a: 'Yes. NRIs can buy residential and commercial property in India without special permission. They can’t buy agricultural land, farmhouses or plantation property.' },
  { q: 'Do I need to travel to India to buy?', a: 'Not for most of it. Shortlisting, walkthroughs, document checks and payments can be done from abroad, and signing can be done through a power of attorney.' },
  { q: 'Can NRIs get a home loan in India?', a: 'Yes. Most Indian banks offer home loans to NRIs, repaid from an NRE or NRO account.' },
  { q: 'Can I take the money back abroad if I sell?', a: 'Usually, yes: the proceeds from selling up to two residential properties can be repatriated, subject to tax. Check the details with your chartered accountant.' },
  { q: 'Can NRIs buy farm land in Hyderabad?', a: 'No. Agricultural land and farmhouses can’t be bought by NRIs, though they can be inherited.' },
]

function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`
}

export default function NriPage() {
  const { loading, byArea } = useAreaCounts()
  const wa = whatsappHref('Hi, I live abroad and would like help buying a home in Hyderabad.')
  const page = useMemo(() => ({
    name: 'NRI',
    slug: 'buy-nri',
    cta: {
      title: 'Talk to our NRI desk',
      body: 'Tell us where you live, what you’re looking for and when you’d like to talk. We’ll call you in your time zone.',
    },
  }), [])

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Buy', item: `${SITE.url}/buy` },
        { '@type': 'ListItem', position: 3, name: 'NRI buyers', item: `${SITE.url}${ROUTE}` },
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
              <Link to="/buy">Buy</Link><span aria-hidden>›</span>
              <span aria-current="page">NRI buyers</span>
            </nav>
            <p className="rw-area-kicker">NRI property investment in Hyderabad · buy property in Hyderabad from abroad</p>
            <h1 className="rw-area-h1">{ROUTE_H1[ROUTE]}</h1>
            <div className="rw-area-prose">
              <p>
                Buying a home in Hyderabad from Dubai, London or New Jersey shouldn’t mean taking leave to fly in for every step.
                Most of it can be done from where you are: the shortlist, the site walkthrough, the paperwork and the payments.
              </p>
              <p>
                RW Realty helps NRI buyers find the right villa or apartment in Hyderabad’s west, check every document, and
                complete the purchase with as few trips home as possible.
              </p>
            </div>
            <ul className="rw-area-facts">
              {['Video walkthroughs', 'Document checks', 'Power of attorney support', 'Villas & apartments'].map((x) => <li key={x}>{x}</li>)}
            </ul>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> Talk to our NRI desk
              </CtaButton>
              <BookButton specular interest="NRI site visit" source="buy-nri">
                Book a site visit
              </BookButton>
            </div>
          </div>
        </section>

        <Section id="how" kicker="How NRIs buy property in India" title="How buying from abroad works">
          <p className="rw-area-lede">Six steps, most of them done from where you live.</p>
          <ol className="rw-nri-steps">
            {STEPS.map((s, i) => (
              <li key={s.h} className="rw-area-infocard">
                <span className="rw-nri-step-num" aria-hidden>{i + 1}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="rules" kicker="Can NRI buy property in India · documents for NRI property purchase" title="What you can buy, and what you’ll need">
          <div className="rw-area-info">
            <article className="rw-area-infocard">
              <h3>What NRIs can and can’t buy</h3>
              <ul className="rw-nri-list">
                <li><strong>Can buy:</strong> residential property such as villas and apartments, and commercial property, with no limit on how many.</li>
                <li><strong>Can’t buy:</strong> agricultural land, farmhouses or plantation property, unless inherited.</li>
                <li><strong>Selling later:</strong> the money from selling up to two homes can usually be taken back abroad.</li>
              </ul>
              <p className="rw-nri-note">Rules change. We’ll always ask you to confirm tax and repatriation details with your chartered accountant.</p>
            </article>
            <article className="rw-area-infocard">
              <h3>Documents you’ll need</h3>
              <ul className="rw-nri-list">
                <li>Passport (and OCI card if you’re a foreign citizen)</li>
                <li>PAN card</li>
                <li>Overseas address proof</li>
                <li>NRE or NRO bank account in India for payments</li>
                <li>Power of attorney, if someone in India will sign for you</li>
              </ul>
              <p className="rw-nri-note">Need a home loan? Most Indian banks offer home loans to NRIs. We’ll connect you with their NRI desks.</p>
            </article>
          </div>
        </Section>

        <Section id="where" kicker="Best areas for NRI investment in Hyderabad" title="Where NRIs buy in Hyderabad">
          <p className="rw-area-lede">The areas our NRI buyers ask about most, with the homes we hold in each.</p>
          <div className="rw-nri-where">
            {WHERE.map((w) => (
              <article key={w.name} className="rw-nri-where-row">
                <div>
                  <h3 className="rw-areas-card-name">{w.name}</h3>
                  <p>{w.p}</p>
                </div>
                <div className="rw-areas-pick-links">
                  {w.areas.map((slug) => {
                    const a = AREAS[slug]
                    const c = byArea[a.route] || { villas: 0, apartments: 0 }
                    const solo = w.areas.length === 1
                    return [
                      <Link key={`${slug}-guide`} to={a.route} className="rw-area-linkbtn">{a.name} area guide <span aria-hidden>→</span></Link>,
                      !loading && c.villas > 0 && (
                        <Link key={`${slug}-v`} to={`${a.route}/villas`} className="rw-area-linkbtn">
                          {solo ? plural(c.villas, 'villa', 'villas') : `${plural(c.villas, 'villa', 'villas')} in ${a.name}`} <span aria-hidden>→</span>
                        </Link>
                      ),
                      !loading && c.apartments > 0 && (
                        <Link key={`${slug}-a`} to={`${a.route}/apartments`} className="rw-area-linkbtn">
                          {solo ? plural(c.apartments, 'apartment', 'apartments') : `${plural(c.apartments, 'apartment', 'apartments')} in ${a.name}`} <span aria-hidden>→</span>
                        </Link>
                      ),
                    ]
                  })}
                </div>
              </article>
            ))}
          </div>
          <div className="rw-area-links">
            <Link to="/areas" className="rw-area-linkbtn">All areas <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="villa-or-apartment" kicker="Villa or apartment for NRI" title="Villa or apartment?">
          <p className="rw-area-lede">
            If you plan to rent it out until you return, an apartment near the Financial District is usually easier to let and to
            maintain from abroad. If you’re buying the home you’ll come back to, a villa in a gated community gives you space that’s
            hard to find later.
          </p>
          <div className="rw-area-links">
            <Link to="/buy/luxury-apartments-hyderabad" className="rw-area-linkbtn">Luxury apartments <span aria-hidden>→</span></Link>
            <Link to="/buy/luxury-villas-hyderabad" className="rw-area-linkbtn">Luxury villas <span aria-hidden>→</span></Link>
          </div>
        </Section>

        <Section id="faqs" kicker="Questions people ask on Google" title="NRI property FAQs">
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
