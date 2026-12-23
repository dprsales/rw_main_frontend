/**
 * Case studies (/developers/case-studies): four unnamed client stories.
 *
 * Every fact comes from Rajiv Williams' voice notes of 21 and 23 Dec 2026. Copy, transcripts and the
 * points still to confirm are in documents/website/case-studies-content.md. Do not add a number
 * or a client detail that is not there: some details could identify a client.
 *
 * Each story is one panel: the result beside a small drawing of it, then the story in three
 * columns. The drawings only show what he said. No growth curve, no totals.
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
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './developers-page.css'
import './case-studies-page.css'

const ROUTE = '/developers/case-studies'

/** Narsingi: a year in months. Three to set up, then 5 to 7 flats a month. One square is one flat. */
function FlatsByMonth() {
  return (
    <figure className="cs-fig">
      <div className="cs-months" role="img" aria-label="Three months of setup, then five to seven flats sold every month for the rest of the year.">
        <div className="cs-setup"><span>Setup</span></div>
        {Array.from({ length: 9 }, (_, m) => (
          <div className="cs-month" key={m}>
            {Array.from({ length: 7 }, (_, i) => <i key={i} className={i < 2 ? 'is-range' : undefined} />)}
          </div>
        ))}
      </div>
      <div className="cs-axis cs-axis-months" aria-hidden>
        <span>Month 1</span><span>Month 4</span><span>Month 12</span>
      </div>
      <figcaption>One square is one flat. Five to seven sold every month once setup was done.</figcaption>
    </figure>
  )
}

/** Kollur: four parts set up separately, meeting at one launch. */
function PartsToLaunch() {
  const parts = ['Sales team', 'Channel partners', 'Agencies and vendors', 'Systems']
  return (
    <figure className="cs-fig">
      <div className="cs-parts" role="img" aria-label="Sales team, channel partners, agencies and vendors, and systems, all ready for one launch.">
        <ul>{parts.map((x) => <li key={x}>{x}</li>)}</ul>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[12.5, 37.5, 62.5, 87.5].map((y) => (
            <path key={y} d={`M0 ${y} C 55 ${y}, 45 50, 100 50`} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="cs-launch">Launch</span>
      </div>
      <figcaption>Four parts, tested to work as one before launch.</figcaption>
    </figure>
  )
}

/** Miyapur: months of work so far. Bars are equal on purpose: we have the total, not a monthly trend. */
function TwoYears() {
  return (
    <figure className="cs-fig">
      <div className="cs-years" role="img" aria-label="Twenty four months of work together so far, with the third year next.">
        <div className="cs-span">First 24 months</div>
        <div className="cs-bars">
          {Array.from({ length: 36 }, (_, i) => <i key={i} className={i < 24 ? undefined : 'is-next'} />)}
        </div>
      </div>
      <div className="cs-axis cs-axis-years" aria-hidden>
        <span>Year 1</span><span>Year 2</span><span>Year 3</span>
      </div>
      <figcaption>One bar is one month of working together. The third year is next.</figcaption>
    </figure>
  )
}

/** West Hyderabad: which way each thing moved in six months. He gave no figures, so every slope is the same. */
function SixMonths() {
  const up = 'M0 30 L100 8'
  const rows = [
    ['Site visits', 'up', up],
    ['Walk-ins', 'up', up],
    ['Conversions', 'up', up],
    ['Staff leaving', 'down', 'M0 8 L100 30'],
    ['Cash flow', 'steady', 'M0 19 C6 4 12 4 18 19 S30 32 36 19 S47 10 54 19 L100 19'],
  ]
  return (
    <figure className="cs-fig">
      <ul className="cs-moves">
        {rows.map(([label, way, d]) => (
          <li key={label}>
            <span>{label}</span>
            <svg viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden>
              <path d={d} vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="cs-way">{way}</span>
          </li>
        ))}
      </ul>
      <figcaption>Which way each one moved over the six months. Not drawn to scale.</figcaption>
    </figure>
  )
}

const CASES = [
  {
    id: 'narsingi',
    says: 'This is our first housing project.',
    Figure: FlatsByMonth,
    title: 'A first residential project in Narsingi',
    result: '5 to 7 flats sold every month, after a three-month setup',
    service: { label: 'Sales Mandate', to: '/developers/sales-mandate' },
    start:
      'A large company from outside housing had 100 flats to sell in its first residential project, in 2024. They did not want a big brand launch. They wanted the bare minimum, done properly.',
    did: [
      'Surveyed the market, studied the competition and worked out who the buyer was and how they decide.',
      'Planned a lean launch: few hoardings, few expos, no unnecessary spending.',
      'Ran the performance marketing, branding and manpower planning, and took over sales under a mandate.',
      'Kept the website simple, and listed every partner who worked on the project.',
    ],
    outcome:
      'Setup took about three months. After that we sold five to seven flats every month. The year had its ups and downs, but that number never fell.',
  },
  {
    id: 'kollur',
    says: 'We are new to Hyderabad.',
    Figure: PartsToLaunch,
    title: 'A company new to Hyderabad, in Kollur',
    result: 'A sales team and partner network, set up for launch',
    service: { label: 'Sales Consulting', to: '/developers/sales-consulting' },
    start:
      'The company joined with a regional developer to build a large gated community. They were new to the city and needed a team, a channel partner network and local influence before launch.',
    did: [
      'Hired the right people and coached them.',
      'Set up the channel partner network.',
      'Brought in the right agencies and vendors.',
      'Built the sales systems and automations, and tested them before they went live.',
    ],
    outcome:
      'The project had a working sales setup behind it. We still help with senior leadership hiring, and they call us when something needs fixing.',
  },
  {
    id: 'miyapur',
    says: 'Buyers do not know our name yet.',
    Figure: TwoYears,
    title: 'A landowner turned developer, in Miyapur and Chandanagar',
    result: <><span className="cs-rupee">₹</span>350 crore in revenue in 24 months</>,
    service: { label: 'Branding and Marketing', to: '/brandconsulting' },
    start:
      'This organisation had owned land in the area for a very long time. When they moved into construction, buyers did not know the name. There was no visibility and no trust to sell on.',
    did: [
      'Built the brand from the start.',
      'Ran the marketing, online and offline.',
      'Supported their sales.',
    ],
    outcome: 'The work has brought in ₹350 crore over the last 24 months, and the partnership is going into its third year.',
  },
  {
    id: 'west-hyderabad',
    says: 'We need leaders and a stronger sales team.',
    Figure: SixMonths,
    title: 'A six-month engagement in West Hyderabad',
    result: 'More walk-ins and conversions, and fewer people leaving the team',
    service: { label: 'Sales Coaching', to: '/developers/sales-training' },
    start:
      'A developer in West Hyderabad needed senior leaders, a working CRM and a sales team that was trained to use it.',
    did: [
      'Hired the senior leadership and put the right people in place.',
      'Set up the full CRM for the company.',
      'Trained and coached the team, and advised the company.',
      'Worked alongside them for six months.',
    ],
    outcome:
      'Over the six months, site visits, walk-ins and conversions all went up. Fewer people left the team, and cash flow became steady.',
  },
]

function Case({ c, n }) {
  const { Figure } = c
  return (
    <article className="cs-case" aria-labelledby={`cs-${c.id}`}>
      <div className="cs-top">
        <header className="cs-head">
          <h2 id={`cs-${c.id}`} className="cs-title">
            <span className="cs-num">Case study {n}</span>
            <span className="cs-sr">: </span>
            {c.title}
          </h2>
          <p className="cs-result">{c.result}</p>
          <Link to={c.service.to} className="cs-service">
            {c.service.label}
            <span aria-hidden>→</span>
          </Link>
        </header>
        <Figure />
      </div>

      <div className="cs-story">
        <section>
          <h3>Where they started</h3>
          <p>{c.start}</p>
        </section>
        <section>
          <h3>What we did</h3>
          <ul>
            {c.did.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>
        <section>
          <h3>What happened</h3>
          <p>{c.outcome}</p>
        </section>
      </div>
    </article>
  )
}

export default function CaseStudiesPage() {
  const wa = whatsappHref('Hi Team RW, I read your case studies and would like to talk about my project.')

  return (
    <div className="rw-area dev-root">
      <Seo route={ROUTE} />
      <Header />

      <main className="dev-main">
        <section className="dev-hero" aria-labelledby="cs-page-title">
          <div className="dev-wrap">
            <nav aria-label="Breadcrumb" className="dev-crumb">
              <Link to="/">Home</Link>
              <span aria-hidden>›</span>
              <Link to="/developers">For developers</Link>
              <span aria-hidden>›</span>
              <span aria-current="page">Case studies</span>
            </nav>

            <div className="cs-hero">
              <div>
                <h1 id="cs-page-title" className="cs-h1">{ROUTE_H1[ROUTE]}</h1>
                <p className="dev-lede">
                  These are some of our success stories. There are too many to mention them all here. We keep client names private.
                </p>
              </div>
              <nav className="cs-jump" aria-labelledby="cs-jump-title">
                <p id="cs-jump-title">Which one sounds like you?</p>
                <ul>
                  {CASES.map((c, i) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`}>
                        <b>{i + 1}</b>
                        {c.says}
                        <span aria-hidden>↓</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="cs-list">
              {CASES.map((c, i) => <div key={c.id} id={c.id} className="cs-slot"><Case c={c} n={i + 1} /></div>)}
            </div>
          </div>
        </section>

        <section className="dev-cta-band" aria-labelledby="cs-cta-title">
          <div className="dev-wrap dev-cta">
            <div className="dev-cta-copy">
              <h2 id="cs-cta-title" className="dev-cta-title">Is your project in a similar place?</h2>
              <p className="dev-cta-lede">Tell us where it stands, and we will tell you what we would do first.</p>
            </div>
            <div className="dev-cta-actions">
              <BookButton interest="Strategy call" source="case-studies" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>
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
