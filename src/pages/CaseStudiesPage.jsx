/**
 * Case studies (/developers/case-studies): client stories, kept unnamed. Story 6 names Vamsiram
 * at the team's request (30 Dec 2026); check the client has agreed before it reaches www.
 *
 * Every fact comes from Rajiv Williams' voice notes and messages of 21 and 23 Dec 2026, and story 6
 * from the team's message of 30 Dec 2026. Copy and transcripts are in
 * documents/website/case-studies-content.md. Do not add a number
 * or a client detail that is not there: some details could identify a client.
 *
 * Kept quiet on purpose: a closed row shows only the place and the result, and opens to the full
 * story. More stories will come (10, 20, 30), so the page grows with CASES: each story lights one
 * window in the skyline, and after FIRST rows the rest wait behind a button.
 *
 * Breadcrumb, wrap, lede and booking close reuse developers-page.css.
 */
import { useState } from 'react'
import { flushSync } from 'react-dom'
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

/** Rows shown before "Show all". */
const FIRST = 8

/** The skyline, on a 1600 x 420 board: x, width, height, roof (flat, step, crown, mast). */
const TOWERS = [
  [0, 118, 70, 'flat'], [128, 86, 106, 'step'], [226, 150, 56, 'flat'], [390, 78, 118, 'flat'], [482, 134, 82, 'step'],
  [632, 74, 138, 'flat'], [746, 110, 196, 'step'], [872, 92, 300, 'crown'], [982, 136, 186, 'flat'], [1132, 96, 362, 'mast'],
  [1244, 120, 246, 'step'], [1380, 86, 322, 'crown'], [1482, 118, 168, 'flat'],
]
const FAR = 'M0 420V330H70V300H150V346H262V288H336V352H470V310H556V262H610V330H700V240H742V180H790V272H866V150H934V228H1000V120H1066V250H1120V196H1236V96H1300V214H1364V140H1476V232H1540V204H1600V420Z'

/** Where each story's window lights up, in story order. Room for 30. */
const WINDOWS = [
  [806, 282], [894, 194], [1186, 154], [1284, 262], [1408, 216], [1426, 252], [1426, 292], [1320, 248], [1426, 132], [1088, 388],
  [1320, 328], [1058, 388], [1148, 332], [1028, 268], [1178, 212], [436, 336], [1426, 332], [1528, 286], [1528, 326], [998, 308],
  [918, 354], [762, 378], [1178, 252], [76, 384], [1396, 132], [888, 354], [144, 388], [918, 234], [1148, 92], [1178, 372],
]

function towerPath([x, w, h, roof]) {
  const top = 420 - h
  const r = x + w
  if (roof === 'step') return `M${x} 420V${top + 22}H${x + w * 0.34}V${top}H${r}V420Z`
  if (roof === 'crown') return `M${x} 420V${top + 14}H${x + 10}V${top}H${r - 10}V${top + 14}H${r}V420Z`
  if (roof === 'mast') return `M${x} 420V${top + 34}H${x + 16}V${top + 14}H${x + w / 2 - 1}V${top - 34}H${x + w / 2 + 1}V${top + 14}H${r - 16}V${top + 34}H${r}V420Z`
  return `M${x} 420V${top}H${r}V420Z`
}

/** One lit window per story. Its tower brightens while the story is pointed at or open. The rows
    below do the same job for keyboard and screen reader, so the drawing stays hidden from both. */
function Skyline({ active, onHover, onPick }) {
  const windows = WINDOWS.slice(0, CASES.length)
  const isOn = (i) => active.includes(CASES[i].id)
  return (
    <svg className="cs-skyline" viewBox="0 0 1600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="cs-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stopColor="#CCAA61" stopOpacity="0" />
          <stop offset="1" stopColor="#CCAA61" stopOpacity="0.13" />
        </linearGradient>
        <linearGradient id="cs-face" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="420">
          <stop offset="0" stopColor="#322A1C" />
          <stop offset="1" stopColor="#14110C" />
        </linearGradient>
        <pattern id="cs-fins" width="9" height="420" patternUnits="userSpaceOnUse">
          <rect width="1" height="420" fill="#F3E3BD" fillOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="1600" height="420" fill="url(#cs-dusk)" />
      <path d={FAR} fill="#16130E" />
      {TOWERS.map((t) => {
        const d = towerPath(t)
        const on = windows.some(([x], i) => isOn(i) && x > t[0] && x < t[0] + t[1])
        return (
          <g key={t[0]} className={on ? 'cs-tower is-on' : 'cs-tower'}>
            <path d={d} fill="url(#cs-face)" />
            <path d={d} fill="url(#cs-fins)" />
            <path d={d} className="cs-tower-line" />
          </g>
        )
      })}
      {windows.map(([x, y], i) => (
        <g
          key={CASES[i].id}
          className={isOn(i) ? 'cs-window is-on' : 'cs-window'}
          onMouseEnter={() => onHover(CASES[i].id)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onPick(i)}
        >
          <title>{`Case study ${i + 1}: ${CASES[i].title}`}</title>
          <rect x={x - 16} y={y - 13} width="46" height="46" fill="transparent" />
          <rect className="cs-light" x={x} y={y} width="14" height="20" style={{ animationDelay: `${0.4 + Math.min(i, 9) * 0.22}s` }} />
        </g>
      ))}
    </svg>
  )
}

const CASES = [
  {
    id: 'narsingi',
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
    title: 'An ultra-luxury project in West Hyderabad',
    result: <>A sales team trained for <span className="cs-keep">ultra-luxury</span> buyers in three months</>,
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
  {
    id: 'shaikpet',
    title: 'Niche by Vamsiram Homes, in Shaikpet',
    result: <><span className="cs-rupee">₹</span>25 crore in sales in a year, from <span className="cs-rupee">₹</span>50 lakh</>,
    service: { label: 'Branding and Marketing', to: '/brandconsulting' },
    start:
      'Vamsiram is selling Niche, its project in Shaikpet. They gave us ₹50 lakh in all, our fee and the marketing budget together.',
    did: [
      'Ran the marketing for Niche on that budget. We still run it.',
      'Brought in buyers for flats of about ₹4 crore, and passed the leads to Vamsiram to close.',
    ],
    outcome:
      'In one year, 6 to 7 of those leads bought flats of about ₹4 crore each. That is about ₹25 crore in sales from ₹50 lakh spent.',
  },
]

/** One story open at a time. The other one shuts at once, and the page shifts by the same amount,
    so the row that was clicked stays under the pointer. */
function closeOthers(row) {
  const top = row.getBoundingClientRect().top
  document.querySelectorAll('.cs-case[open]').forEach((other) => {
    if (other === row) return
    other.dataset.swap = ''
    other.open = false
  })
  window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' })
  delete row.dataset.swap
}

function Case({ c, n, onHover, onOpen }) {
  return (
    <details id={c.id} className="cs-case" onToggle={(e) => onOpen(c.id, e.currentTarget.open)}>
      <summary
        onClick={(e) => closeOthers(e.currentTarget.parentElement)}
        onMouseEnter={() => onHover(c.id)}
        onMouseLeave={() => onHover(null)}
      >
        <h2 className="cs-title">
          <span className="cs-num">Case study {n}<span className="cs-sr">: </span></span>
          {c.title}
        </h2>
        <div>
          <p className="cs-result">{c.result}</p>
          <span className="cs-more"><i aria-hidden="true" /><span>Read the story</span><span>Close</span></span>
        </div>
      </summary>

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
          <Link to={c.service.to} className="cs-service">{c.service.label}</Link>
        </section>
      </div>
    </details>
  )
}

export default function CaseStudiesPage() {
  const [all, setAll] = useState(false)
  const shown = all ? CASES : CASES.slice(0, FIRST)
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState(null)
  const markOpen = (id, isOpen) => setOpen((now) => (isOpen ? id : now === id ? null : now))
  const pick = (i) => {
    if (i >= FIRST) flushSync(() => setAll(true))
    const row = document.getElementById(CASES[i].id)
    closeOthers(row)
    row.open = true
    row.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const wa = whatsappHref('Hi Team RW, I read your case studies and would like to talk about my project.')

  return (
    <div className="rw-area dev-root">
      <Seo route={ROUTE} />
      <Header />

      <main className="dev-main">
        <section className="dev-hero cs-hero" aria-labelledby="cs-page-title">
          <div className="dev-wrap cs-intro">
            <nav aria-label="Breadcrumb" className="dev-crumb">
              <Link to="/">Home</Link>
              <span aria-hidden>›</span>
              <Link to="/developers">For developers</Link>
              <span aria-hidden>›</span>
              <span aria-current="page">Case studies</span>
            </nav>

            <h1 id="cs-page-title" className="cs-h1">{ROUTE_H1[ROUTE]}</h1>
            <p className="dev-lede cs-lede">
              These are some of our success stories. There are too many to mention them all here. We keep client names private, unless a client agrees to be named.
            </p>
          </div>
          <Skyline active={[open, hover]} onHover={setHover} onPick={pick} />
        </section>

        <section className="dev-wrap" aria-label="Case studies">
          <div className="cs-list">
            {shown.map((c, i) => <Case key={c.id} c={c} n={i + 1} onHover={setHover} onOpen={markOpen} />)}
            {shown.length < CASES.length && (
              <button type="button" className="cs-all" onClick={() => setAll(true)}>
                Show all {CASES.length} case studies
              </button>
            )}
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
