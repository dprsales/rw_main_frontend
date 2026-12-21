/**
 * Reviews (/reviews, About › Reviews in the sitemap).
 *
 * Compact text hero, then two ways to read the rest:
 *  - rows for industry professionals: the person's name as the title, click a row to read what they wrote;
 *  - an open two-column list (no boxes) for every other recommendation, ending in one LinkedIn link.
 * Then the site's own booking CTA. Quotes are LinkedIn recommendations plus the About brochure quotes,
 * shortened only, never reworded. Photos need each person's OK, so none show until a `photo` URL is added in
 * data/reviews.js. Every quote stays in the page (search engines read them); the stage only fades the others out.
 */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { FEATURED as featured, LINKEDIN_PROFILE, REVIEWS } from '../data/reviews'
import { ON_LINKEDIN } from '../data/linkedin-text'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './area-page.css'
import './projects-index.css'
import './reviews-page.css'

const ROUTE = '/reviews'
const LINKEDIN_RECS = `${LINKEDIN_PROFILE}details/recommendations/`
/** Quotes shown in the open list before "Show all". The rest stay in the page, only hidden. */
const FIRST = 6

const tw = {
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--copper)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')
const CLAMP = (lines) => ({ display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflow: 'hidden' })

/** Brochure names come in capitals; show every name the same way. */
const properName = (n) => (n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s.(-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : n)

/** Same stack everywhere: name, designation, organization. A photo shows only when one is on file. */
function Person({ r }) {
  return (
    <div className="flex items-start gap-4">
      {r.photo && <img src={r.photo} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover" />}
      <div className="min-w-0">
        <span className="rv-pname">{properName(r.name)}</span>
        {r.role && <span className="rv-desig">{r.role}</span>}
        {r.company && <span className="rv-org">{r.company}</span>}
      </div>
    </div>
  )
}

function ReadMore({ open, onClick }) {
  return (
    <button type="button" aria-expanded={open} onClick={onClick} className={cx('mt-1 inline-flex min-h-[44px] cursor-pointer items-center self-start rounded-sm border-0 bg-transparent p-0 font-poppins text-[14px] leading-[1.5] text-[var(--copper)] underline decoration-[color-mix(in_srgb,var(--copper)_45%,transparent)] underline-offset-4 hover:decoration-[var(--copper)]', tw.focus)}>
      {open ? 'Show less' : 'Read more'}
    </button>
  )
}

/** One recommendation, exactly as written, in one even colour so every line is easy to read. */
function ReviewText({ r, clamp }) {
  return (
    <p className="rv-quote" style={clamp}>“{r.text}”</p>
  )
}

/**
 * One recommendation. The same layout wherever it appears: the person on the left third, what they wrote on the right two thirds.
 * On a phone it stacks: the person, then the text, then the LinkedIn source. Long text is cut after five lines with Read more.
 */
function Entry({ r, bare, className }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 300 && !bare
  const fromLinkedIn = ON_LINKEDIN.includes(r.name)
  return (
    <figure className={cx('m-0 grid gap-4', !bare && 'md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-14', className)}>
      {!bare && <figcaption><Person r={r} /></figcaption>}
      <blockquote className="m-0 flex flex-col items-start">
        <ReviewText r={r} clamp={long && !open ? CLAMP(5) : undefined} />
        {long && <ReadMore open={open} onClick={() => setOpen((v) => !v)} />}
        {fromLinkedIn && (
          <a href={LINKEDIN_RECS} target="_blank" rel="noopener noreferrer" aria-label="View original recommendation on LinkedIn (opens in a new tab)" className={cx('rv-meta rv-src mt-2 inline-flex min-h-[44px] items-center md:mt-3 md:min-h-0', tw.focus)}>
            View original recommendation on LinkedIn
            <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
          </a>
        )}
      </blockquote>
    </figure>
  )
}

/**
 * Recommendation rows. One row per person, the name as the title. Pointing at a row turns the name gold; click or tap opens it to the recommendation
 * (designation and organization on the left, what they wrote on the right). Pointing at a row dims the others.
 * All recommendations stay in the page, so search engines read them; closed rows are only collapsed.
 */
function CompanyRows({ reviews }) {
  /* One row per person, so each row holds exactly one recommendation. */
  const groups = reviews.map((r) => ({ id: r.name, list: [r] }))
  const [open, setOpen] = useState(0)
  const rows = useRef([])
  const raf = useRef(0)
  useEffect(() => () => window.cancelAnimationFrame(raf.current), [])

  /* Click or tap opens a row and closes the one that was open. The row above collapses while this one opens, which would slide it
     away from the pointer, so the page scrolls by the same amount frame by frame and the chosen row stays where it was. */
  const toggle = (k) => {
    const on = open === k
    setOpen(on ? -1 : k)
    const el = rows.current[k]
    if (on || !el) return
    window.cancelAnimationFrame(raf.current)
    const startTop = el.getBoundingClientRect().top
    const until = performance.now() + 850
    const follow = () => {
      const d = el.getBoundingClientRect().top - startTop
      if (Math.abs(d) > 0.5) window.scrollBy({ top: d, behavior: 'instant' })
      if (performance.now() < until) raf.current = window.requestAnimationFrame(follow)
    }
    raf.current = window.requestAnimationFrame(follow)
  }

  return (
    <div className="rv-acc">
      {groups.map((g, k) => {
        const on = open === k
        return (
          <div key={g.id} ref={(el) => { rows.current[k] = el }} className="rv-row" data-on={on}>
            <h3 className="rv-h">
              <button type="button" id={`rv-h-${k}`} aria-expanded={on} aria-controls={`rv-b-${k}`} onClick={() => toggle(k)} className={cx('rv-head', tw.focus)}>
                <span className="rv-main">
                  <span className="rv-co font-jost font-light">{properName(g.list[0].name)}</span>
                  <span className="rv-who font-poppins">{[g.list[0].role, g.list[0].company].filter(Boolean).join(' · ')}</span>
                  <span className="rv-stack">
                    {g.list[0].role && <span className="rv-desig">{g.list[0].role}</span>}
                    {g.list[0].company && <span className="rv-org">{g.list[0].company}</span>}
                  </span>
                </span>
                <span className="rv-plus" aria-hidden><Plus size={22} strokeWidth={1.5} /></span>
              </button>
            </h3>
            <div id={`rv-b-${k}`} role="region" aria-labelledby={`rv-h-${k}`} className="rv-body">
              <div className="rv-body-in">
                <Entry r={g.list[0]} bare className="pb-10 md:pb-12" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** One quote in the open list: same Entry layout as the company rows, with a rule above it. */
function Quote({ r, hidden, id }) {
  return (
    <div id={id} tabIndex={id ? -1 : undefined} className={cx('rv-item outline-none', hidden && 'hidden')}>
      <Entry r={r} className="py-8" />
    </div>
  )
}

export default function ReviewsPage() {
  const [showAll, setShowAll] = useState(false)
  const wa = whatsappHref('Hi Team RW, I read the recommendations on your website and would like to talk about working with Rajiv Williams.')

  const stage = [featured, ...REVIEWS.filter((r) => r.client && r.company)]
  const others = REVIEWS.filter((r) => !stage.includes(r))
  const collapsed = !showAll && others.length > FIRST
  const expand = () => { setShowAll(true); requestAnimationFrame(() => document.getElementById('rv-more')?.focus({ preventScroll: true })) }

  return (
    <div className="rw-area rw-pi font-poppins">
      <Seo route={ROUTE} />
      <Header />

      <main>
        {/* 1. Hero: short and text-only, so the first review shows on the first screen */}
        <section>
          <div className={cx(tw.wrap, 'pt-3')}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-poppins text-[13px] text-[var(--faded)]">
              <Link to="/" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>Home</Link><span aria-hidden>›</span>
              <Link to="/about" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>About</Link><span aria-hidden>›</span>
              <span aria-current="page" className="text-[var(--ink)]">Reviews</span>
            </nav>

            <h1 className="rv-title mt-4 md:mt-8">
              <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
              <span aria-hidden>Trusted Voices. <span className="rv-hl">Genuine</span> Experiences.</span>
            </h1>
            <p className="rv-lede mt-4 md:mt-6">
              Authentic recommendations from industry leaders, professionals and colleagues who have worked with Rajiv Williams.
            </p>
          </div>
        </section>

        {/* 2. Industry professionals: open a row to read what they wrote */}
        {stage.length > 0 && (
          <section aria-labelledby="co-h" className="pt-14 md:pt-20">
            <div className={tw.wrap}>
              <h2 id="co-h" className="rv-h2 mb-8 md:mb-10">Recommendations from Industry Professionals</h2>
              <CompanyRows reviews={stage} />
            </div>
          </section>
        )}

        {/* 3. Everyone else, as an open list */}
        <section aria-labelledby="all-h" className="pt-14 md:pt-20">
          <div className={tw.wrap}>
            <h2 id="all-h" className="rv-h2 mb-8 md:mb-10">More recommendations</h2>
            <div className="rv-list">
              {others.map((r, i) => <Quote key={`${r.name}-${i}`} r={r} hidden={collapsed && i >= FIRST} id={i === FIRST ? 'rv-more' : undefined} />)}
            </div>

            {collapsed && (
              <div className="flex justify-start pt-8">
                <button type="button" onClick={expand} aria-expanded="false" className={cx('inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[10px] border border-[color-mix(in_srgb,var(--copper)_55%,var(--line))] bg-transparent px-7 font-poppins text-[14px] font-medium text-[var(--ink)] transition-colors duration-300 hover:border-[var(--copper)] hover:text-[var(--copper)] active:scale-[0.98]', tw.focus)}>
                  Show all recommendations
                </button>
              </div>
            )}

            <a href={LINKEDIN_RECS} target="_blank" rel="noopener noreferrer" className={cx('rv-link group mt-8 flex items-center justify-between gap-6 border-y border-[var(--line)] py-6 no-underline transition-colors duration-300 hover:border-[var(--faded)] md:py-8', tw.focus)}>
              <span className="rv-row-title">Explore all recommendations on LinkedIn</span>
              <span className="rv-arrow inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--copper)] group-hover:bg-[var(--copper)] group-hover:text-[var(--bg)]">
                <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden />
              </span>
            </a>
          </div>
        </section>

        {/* 4. Closing CTA: same booking flow as the header, WhatsApp as the second way in */}
        <section className="rw-area-cta mt-14 md:mt-20">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">Want results like these for your project or team?</h2>
            <p className="rw-area-lede">Book a strategy call with Rajiv Williams, or message the team on WhatsApp.</p>
            <div className="rw-area-actions">
              {/* Gold filled = the main action (same look as the header button); outline = the second way in */}
              <BookButton interest="Strategy call" source="reviews" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>Book a strategy call</BookButton>
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" variant="outline">
                <span className="inline-flex items-center gap-2.5 leading-none"><WhatsAppIcon /><span>WhatsApp us</span></span>
              </CtaButton>
            </div>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
