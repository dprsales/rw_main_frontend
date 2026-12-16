/**
 * Buy pages by home type (wireframe: /buy/luxury-villas-hyderabad). The whole city in one list,
 * using the area page's live project feed and filters, with the area pages as the "Area" filter.
 * Copy lives in BUY_PAGES below; projects, counts and amenities come live from the projects API.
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
import {
  ClosingCta, ProjectFilters, ProjectResults, Section, WhatsAppIcon,
  useAreaFilters, useAreaProjects, whatsappHref,
} from './AreaPage'
import './area-page.css'

/** Every built area page is one choice in the Area filter; anything else falls under "Other areas". */
const CITY_ZONES = {
  label: 'Area',
  allLabel: 'All areas',
  parts: [
    ...Object.values(AREAS).map((a) => ({ id: a.slug, label: a.name, match: a.match })),
    { id: 'other', label: 'Other areas' },
  ],
}

export const BUY_PAGES = {
  villas: {
    slug: 'buy-villas',
    route: '/buy/luxury-villas-hyderabad',
    name: 'Hyderabad',
    label: 'Luxury villas',
    type: 'Villas',
    kind: 'villas',
    match: [''],
    zones: CITY_ZONES,
    kicker: 'Luxury villas in Hyderabad · gated villa communities · 4 and 5 BHK villas',
    h1: 'Luxury villas in Hyderabad',
    intro: [
      'Every gated villa community RW Realty represents in Hyderabad, in one list. Most are in the west of the city, around Mokila, Shankarpally, Kokapet, Narsingi and Kollur, with a second group near the airport in Shamshabad and Tukkuguda.',
      'The villas are mostly 4 and 5 BHK homes, from about 3,200 sq ft to around 13,800 sq ft. Filter by area, bedrooms, status and amenities, or tell us what you need and we’ll send a shortlist.',
    ],
    whatsapp: 'Hi, I would like the luxury villa shortlist for Hyderabad.',
    shortlist: 'Get the villa shortlist',
    countWord: ['villa project', 'villa projects'],
    other: { label: 'Luxury apartments in Hyderabad', to: '/buy/luxury-apartments-hyderabad' },
    listTitle: 'All luxury villa projects in Hyderabad',
    byArea: {
      kicker: 'Villas in Mokila · villas in Kokapet · villas in Shamshabad',
      title: 'Villas by area',
      lede: 'Each area guide covers the villa projects there, with distances, schools and how the area compares.',
    },
    choose: {
      kicker: 'How to choose a villa in Hyderabad',
      title: 'What to weigh before you shortlist',
      cards: [
        { h: 'Your daily drive', p: 'Most villa communities are on or near the ORR in the west. Check the drive to your office at peak hours, not just the distance on a map.' },
        { h: 'Plot and built-up size', p: 'Two villas with the same BHK can sit on very different plots. Compare plot size, built-up area and how much open space you keep.' },
        { h: 'The community', p: 'Number of villas, clubhouse, security and how much of the land is left open shape everyday life more than the brochure does.' },
        { h: 'Possession and approvals', p: 'Check the RERA number, the stage of construction and the promised handover date. We show the RERA details on every project page.' },
      ],
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Luxury villas in Hyderabad: FAQs',
    faqs: [
      { q: 'Where are the best areas to buy a villa in Hyderabad?', a: 'Most gated villa communities are in the west, around Mokila, Shankarpally, Kokapet, Narsingi and Kollur, close to the ORR and the office corridor. Shamshabad and Tukkuguda, near the airport, are the other main villa belt.' },
      { q: 'What sizes do luxury villas in Hyderabad come in?', a: 'The villa projects we represent are mostly 4 and 5 BHK, from about 3,200 sq ft to around 13,800 sq ft of built-up area. Plot sizes vary by project, so we compare them side by side for you.' },
      { q: 'Are there ready to move villas in Hyderabad?', a: 'Most of the villa projects we represent are still under construction. Use the status filter above, or message us and we’ll tell you which villas are closest to handover.' },
      { q: 'Can I visit several villa projects in one day?', a: 'Yes. Projects in the same area are usually close to each other, so we plan the visits in one route and come with you.' },
    ],
    cta: {
      title: 'Want a villa shortlist?',
      body: 'Tell us the area, how many bedrooms, your budget and when you want to move. We’ll send the villas that fit, with floor plans, and set up the site visits.',
    },
  },
  apartments: {
    slug: 'buy-apartments',
    route: '/buy/luxury-apartments-hyderabad',
    name: 'Hyderabad',
    label: 'Luxury apartments',
    type: 'Apartments',
    kind: 'apartments',
    match: [''],
    zones: CITY_ZONES,
    kicker: 'Luxury apartments in Hyderabad · high-rise towers · 3, 4 and 5 BHK flats',
    h1: 'Luxury apartments in Hyderabad',
    intro: [
      'Every luxury apartment project RW Realty represents in Hyderabad, in one list. Most are high-rise towers in the west of the city, with the largest number in Kokapet, followed by Narsingi, Tellapur, the Financial District and Puppalaguda.',
      'Most homes are 3 and 4 BHK, with a few 2 BHK and larger 5 and 6 BHK residences of over 10,000 sq ft. Filter by area, bedrooms, status and amenities, or tell us what you need and we’ll send a shortlist.',
    ],
    whatsapp: 'Hi, I would like the luxury apartment shortlist for Hyderabad.',
    shortlist: 'Get the apartment shortlist',
    countWord: ['apartment project', 'apartment projects'],
    other: { label: 'Luxury villas in Hyderabad', to: '/buy/luxury-villas-hyderabad' },
    listTitle: 'All luxury apartment projects in Hyderabad',
    byArea: {
      kicker: 'Apartments in Kokapet · flats in Narsingi · apartments in Tellapur',
      title: 'Apartments by area',
      lede: 'Each area guide covers the apartment projects there, with distances, schools and how the area compares.',
    },
    choose: {
      kicker: 'How to choose a luxury apartment in Hyderabad',
      title: 'What to weigh before you shortlist',
      cards: [
        { h: 'Your daily drive', p: 'Most luxury towers are in the west, close to the Financial District, HITEC City and the ORR. Check the drive to your office at peak hours, not just the distance on a map.' },
        { h: 'Homes per floor', p: 'Fewer homes on a floor usually means more privacy, more open sides and less waiting for lifts. Ask how many homes share each floor and each lift.' },
        { h: 'Floor and view', p: 'The same layout can feel very different on a low and a high floor, or facing a lake or the next tower. We help you compare floors and views before you decide.' },
        { h: 'Possession and approvals', p: 'Check the RERA number, the stage of construction and the promised handover date. We show the RERA details on every project page.' },
      ],
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Luxury apartments in Hyderabad: FAQs',
    faqs: [
      { q: 'Where are the best areas to buy a luxury apartment in Hyderabad?', a: 'Most luxury towers are in the west of the city: Kokapet, the Financial District and Neopolis, Narsingi, Tellapur and Puppalaguda, close to the office corridor and the ORR. Raidurg and Jubilee Hills have a few towers closer to HITEC City and Banjara Hills.' },
      { q: 'What sizes do luxury apartments in Hyderabad come in?', a: 'Most of the projects we represent have 3 and 4 BHK homes. Some have 2 BHK homes, and a few have 5 and 6 BHK residences of over 10,000 sq ft.' },
      { q: 'Are there ready to move luxury apartments in Hyderabad?', a: 'Most of the projects we represent are still under construction. Use the status filter above, or message us and we’ll tell you which homes are ready or closest to handover.' },
      { q: 'Can I visit several apartment projects in one day?', a: 'Yes. Many towers in Kokapet, Narsingi and the Financial District are close to each other, so we plan the visits in one route and come with you.' },
    ],
    cta: {
      title: 'Want an apartment shortlist?',
      body: 'Tell us the area, how many bedrooms, your budget and when you want to move. We’ll send the apartments that fit, with floor plans, and set up the site visits.',
    },
  },
}

export default function BuyTypePage({ page }) {
  const { all, loading } = useAreaProjects(page)
  const f = useAreaFilters(all, page, page.type)
  const wa = whatsappHref(page.whatsapp)

  /* Villa count per area page, for the "Villas by area" links. */
  const byArea = useMemo(() => Object.values(AREAS)
    .map((a) => ({ ...a, count: f.pool.filter((p) => p.zone === a.slug).length }))
    .filter((a) => a.count > 0)
    .sort((x, y) => y.count - x.count), [f.pool])

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Buy', item: `${SITE.url}/buy` },
        { '@type': 'ListItem', position: 3, name: page.label, item: `${SITE.url}${page.route}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    },
  ]), [page])

  return (
    <div className="rw-area">
      <Seo route={page.route} jsonLd={jsonLd} />
      <Header />

      <main>
        <section className="rw-area-hero rw-area-hero--slim">
          <div className="rw-area-wrap">
            <nav className="rw-area-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden>›</span>
              <Link to="/buy">Buy</Link><span aria-hidden>›</span>
              <span aria-current="page">{page.label}</span>
            </nav>
            <p className="rw-area-kicker">{page.kicker}</p>
            <h1 className="rw-area-h1">{ROUTE_H1[page.route] || page.h1}</h1>
            <div className="rw-area-prose">
              {page.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="rw-area-actions">
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" live style={{ gap: 10, textTransform: 'uppercase' }}>
                <WhatsAppIcon /> {page.shortlist}
              </CtaButton>
              <BookButton specular interest={`${page.label} site visit`} source={page.slug}>
                Book a site visit
              </BookButton>
            </div>
          </div>
        </section>

        <Section id="projects" title={page.listTitle} className="rw-area-projects">
          <ProjectFilters area={page} f={f} />
          <ProjectResults f={f} loading={loading} total={f.pool.length} wa={wa} />
          <div className="rw-area-links">
            <Link to={page.other.to} className="rw-area-linkbtn">{page.other.label} <span aria-hidden>→</span></Link>
            <Link to="/projects" className="rw-area-linkbtn">All projects <span aria-hidden>→</span></Link>
          </div>
        </Section>

        {byArea.length > 0 && (
          <Section id="by-area" kicker={page.byArea.kicker} title={page.byArea.title}>
            <p className="rw-area-lede">{page.byArea.lede}</p>
            <div className="rw-area-nearby">
              {byArea.map((a) => (
                <Link key={a.route} to={`${a.route}/${page.kind}`} className="rw-area-near">
                  <span className="rw-area-near-name">{a.name}</span>
                  <span className="rw-area-near-count">{a.count} {page.countWord[a.count === 1 ? 0 : 1]}</span>
                </Link>
              ))}
            </div>
            <div className="rw-area-links">
              <Link to="/areas" className="rw-area-linkbtn">All areas <span aria-hidden>→</span></Link>
            </div>
          </Section>
        )}

        <Section id="choose" kicker={page.choose.kicker} title={page.choose.title}>
          <div className="rw-area-info">
            {page.choose.cards.map((c) => (
              <article key={c.h} className="rw-area-infocard">
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="faqs" kicker={page.faqKicker} title={page.faqTitle}>
          <div className="rw-area-faqs">
            {page.faqs.map((q) => (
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
