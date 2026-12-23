/**
 * Case studies (/developers/case-studies): five unnamed client stories.
 *
 * Every fact comes from Rajiv Williams' voice notes and messages of 21 and 23 Dec 2026. Copy, transcripts and the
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

/** Narsingi: the 100 flats, more than 60 of them sold. One square is one flat. */
function FlatsSold() {
  return (
    <figure className="cs-fig">
      <div className="cs-flats" role="img" aria-label="One hundred flats to sell. More than sixty of them sold.">
        {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < 60 ? undefined : 'is-open'} />)}
      </div>
      <figcaption>One square is one flat. 100 to sell, more than 60 sold.</figcaption>
    </figure>
  )
}

/** Kollur: four parts set up together, leading to the sales. */
function PartsToLaunch() {
  const parts = [
    ['Sales team', '5 people'],
    ['Channel partners', '100+ trained'],
    ['Agencies and vendors'],
    ['CRM and systems'],
  ]
  return (
    <figure className="cs-fig">
      <div className="cs-parts" role="img" aria-label="A sales team of five, more than 100 trained channel partners, agencies and vendors, and the CRM and systems, leading to more than 40 sales.">
        <ul>{parts.map(([name, count]) => <li key={name}>{name}{count && <small>{count}</small>}</li>)}</ul>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[12.5, 37.5, 62.5, 87.5].map((y) => (
            <path key={y} d={`M0 ${y} C 55 ${y}, 45 50, 100 50`} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="cs-launch"><b>40+</b>sales</span>
      </div>
      <figcaption>Four parts, set up and tested to work as one.</figcaption>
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

/** Luxury training: a stair of 12 sessions up to the project kick-off. */
function Sessions() {
  const steps = Array.from({ length: 12 }, () => 'v-6 h10').join(' ')
  return (
    <figure className="cs-fig">
      <div className="cs-stairs" role="img" aria-label="More than twelve training sessions over three months, leading up to the project kick-off.">
        <svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden>
          <path className="is-fill" d={`M0 97 ${steps} V100 H0 Z`} />
          <path d={`M0 97 ${steps}`} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="cs-launch">Kick-off</span>
      </div>
      <figcaption>One step is one session. More than 12 over three months.</figcaption>
    </figure>
  )
}

/** Narsingi and Manchirevula training: the people in the room. One circle is one person. */
function PeopleTrained() {
  return (
    <figure className="cs-fig">
      <div className="cs-people" role="img" aria-label="More than forty people trained.">
        {Array.from({ length: 40 }, (_, i) => <i key={i} />)}
      </div>
      <figcaption>One circle is one person. More than 40 trained.</figcaption>
    </figure>
  )
}

const CASES = [
  {
    id: 'narsingi',
    says: 'This is our first housing project.',
    Figure: FlatsSold,
    title: 'A first residential project in Narsingi',
    result: '60+ of 100 flats sold, at 5 to 7 every month',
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
      'Setup took about three months. After that we sold five to seven flats every month, and more than 60 in total. The year had its ups and downs, but the monthly number never fell.',
  },
  {
    id: 'kollur',
    says: 'We are new to Hyderabad.',
    Figure: PartsToLaunch,
    title: 'A company new to Hyderabad, in Kollur',
    result: '40+ sales, with a new team and 100+ trained channel partners',
    service: { label: 'Sales Consulting', to: '/developers/sales-consulting' },
    start:
      'The company joined with a regional developer to build a large gated community. They were new to the city and needed a team, a channel partner network and local influence before launch.',
    did: [
      'Hired a team of five, helped with senior leadership hiring, and coached them.',
      'Set up the channel partner network and trained 100+ partners.',
      'Brought in the right agencies and vendors.',
      'Set up the full CRM, sales systems and automations, and tested them before they went live.',
      'Worked alongside the company for six months.',
    ],
    outcome:
      'The project made more than 40 sales. Site visits, walk-ins and conversions went up, fewer people left the team, and cash flow became steady. They still call us when something needs fixing.',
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
    id: 'ultra-luxury',
    says: 'Our team is new to ultra-luxury buyers.',
    Figure: Sessions,
    title: 'An ultra-luxury project in West Hyderabad',
    result: 'A sales team trained for ultra-luxury buyers in three months',
    service: { label: 'Luxury Sales Mastery', to: '/luxurysales' },
    start:
      'A leading Hyderabad developer was starting an ultra-luxury project. The sales team had to learn how to pitch and speak to a very different kind of buyer.',
    did: [
      'Taught the team how these buyers think and behave.',
      'Worked on tone: how to pitch, and how to speak with them.',
      'Showed them how to ask for payments in emails and messages, which is often the hard part.',
      'Ran more than 12 sessions over three months.',
    ],
    outcome:
      'The training helped the project kick off. Many of the team came back to thank us, and said it helped them close deals from there on.',
  },
  {
    id: 'losing-leads',
    says: 'We are losing leads and do not know why.',
    Figure: PeopleTrained,
    title: 'Two companies selling in Narsingi and Manchirevula',
    result: '40+ people trained, and a steady sales process in six months',
    service: { label: 'Sales Coaching', to: '/developers/sales-training' },
    start:
      'Hyderabad had many launches at the time, and this market was crowded. The teams knew the projects nearby were not as good as theirs, but could not see how they were losing leads.',
    did: [
      'Found where the gaps were.',
      'Trained the teams to sell flats in a highly competitive market.',
      'Coached, advised and supported them for six months.',
    ],
    outcome: (
      <>
        Their sales became steady and streamlined. Some of the people we trained have written about it on
        our <Link to="/reviews" className="cs-inline">reviews page</Link>.
      </>
    ),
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
