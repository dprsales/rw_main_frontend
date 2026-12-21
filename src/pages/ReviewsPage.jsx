/**
 * Reviews (/reviews, About › Reviews in the sitemap).
 *
 * Two-column hero (headline left, proof right: reviewer monograms, the real total, two actions),
 * then every recommendation as its own card in a masonry grid, so short and long quotes sit
 * side by side without empty gaps. Cards keep the source order (developers we worked with first).
 *
 * Content rules: quotes are LinkedIn recommendations plus two About brochure quotes, shortened
 * only, never reworded. No stars, ratings or dates (LinkedIn recommendations have none).
 * A person icon stands in for photos; add a `photo` URL in data/reviews.js once a person says yes.
 * Every quote stays in the page for search engines; "Show more" only reveals the rest.
 * Structured data: one Review per quote, about Rajiv Williams, with no rating (there is none).
 */
import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, UserRound } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { FEATURED, LINKEDIN_PROFILE, REVIEWS } from '../data/reviews'
import { ON_LINKEDIN } from '../data/linkedin-text'
import { ROUTE_H1, SITE } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './area-page.css'
import './projects-index.css'
import './reviews-page.css'

const ROUTE = '/reviews'
const LINKEDIN_RECS = `${LINKEDIN_PROFILE}details/recommendations/`
/** Cards shown first, and how many each "Show more" adds (3 rows of 3 on desktop). */
const FIRST = 9
const STEP = 9
/** Masonry: grid row unit and the vertical space between cards, in px. Match reviews-page.css. */
const ROW = 2
const GAP = 24

/** Sarath Babu Sakhamuri (Ramky) leads; nobody is shown twice. */
const ALL = [FEATURED, ...REVIEWS.filter((r) => r.name !== FEATURED.name)]
const STACK = ALL.slice(0, 5)

/** Brochure names come in capitals; show every name the same way. */
const properName = (n) => (n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s.(-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : n)

/** What search engines read: the breadcrumb, and every quote as a Review of Rajiv Williams. */
const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE.url}/about` },
      { '@type': 'ListItem', position: 3, name: 'Reviews', item: `${SITE.url}${ROUTE}` },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Recommendations for Rajiv Williams',
    numberOfItems: ALL.length,
    itemListElement: ALL.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Review',
        reviewBody: r.text,
        itemReviewed: { '@type': 'Person', name: 'Rajiv Williams', url: `${SITE.url}/about`, sameAs: [LINKEDIN_PROFILE] },
        author: {
          '@type': 'Person',
          name: properName(r.name),
          ...(r.role && { jobTitle: r.role }),
          ...(r.company && { worksFor: { '@type': 'Organization', name: r.company } }),
        },
      },
    })),
  },
]

const tw = {
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--copper)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')


/** Real photo when one is on file, otherwise a plain person icon. */
function Avatar({ r, size = 44 }) {
  if (r.photo) return <img src={r.photo} alt="" width={size} height={size} loading="lazy" className="rv-avatar-img" style={{ width: size, height: size }} />
  return <span className="rv-avatar" aria-hidden style={{ width: size, height: size }}><UserRound size={Math.round(size * 0.46)} strokeWidth={1.5} /></span>
}

export function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="shrink-0 fill-current">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  )
}

/** Grid rows this card needs, kept in step with its real height (also after Read more). */
function useMasonrySpan(ref) {
  const [span, setSpan] = useState(60)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => setSpan(Math.ceil((el.offsetHeight + GAP) / ROW)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return span
}

function ReviewCard({ r, id, hidden }) {
  const cardRef = useRef(null)
  const textRef = useRef(null)
  const span = useMasonrySpan(cardRef)
  const [open, setOpen] = useState(false)
  const [long, setLong] = useState(false)
  const textId = `${id}-text`
  const fromLinkedIn = ON_LINKEDIN.includes(r.name)

  // "Read more" only when the quote is really cut off.
  useLayoutEffect(() => {
    const el = textRef.current
    if (!el || open || typeof ResizeObserver === 'undefined') return undefined
    const check = () => setLong(el.scrollHeight > el.clientHeight + 1)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [open])

  return (
    <div className="rv-cell" hidden={hidden} style={{ gridRowEnd: `span ${span}` }}>
      <article ref={cardRef} id={id} tabIndex={-1} className="rv-card" aria-label={`Recommendation from ${properName(r.name)}`}>
        <div className="rv-card-top">
          <span className="rv-mark" aria-hidden>“</span>
          {fromLinkedIn && (
            <a href={LINKEDIN_RECS} target="_blank" rel="noopener noreferrer" className={cx('rv-src', tw.focus)} aria-label={`Read ${properName(r.name)}'s recommendation on LinkedIn (opens in a new tab)`}>
              <LinkedInGlyph />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
            </a>
          )}
        </div>

        <blockquote className="rv-card-quote">
          <p ref={textRef} id={textId} className={cx('rv-quote', !open && 'rv-clamp')}>{r.text}</p>
        </blockquote>
        {(long || open) && (
          <button type="button" aria-expanded={open} aria-controls={textId} onClick={() => setOpen((v) => !v)} className={cx('rv-more', tw.focus)}>
            {open ? 'Read less' : 'Read more'}
          </button>
        )}

        <footer className="rv-person">
          <Avatar r={r} />
          <div className="min-w-0">
            <span className="rv-pname">{properName(r.name)}</span>
            {r.role && <span className="rv-desig">{r.role}</span>}
            {r.company && <span className="rv-org">{r.company}</span>}
          </div>
        </footer>
      </article>
    </div>
  )
}

export default function ReviewsPage() {
  const [shown, setShown] = useState(FIRST)
  const wa = whatsappHref('Hi Team RW, I read the recommendations on your website and would like to talk about working with Rajiv Williams.')

  const showMore = () => {
    const firstNew = shown
    setShown((n) => Math.min(n + STEP, ALL.length))
    requestAnimationFrame(() => document.getElementById(`rv-${firstNew}`)?.focus())
  }

  return (
    <div className="rw-area rw-pi font-poppins">
      <Seo route={ROUTE} jsonLd={JSON_LD} />
      <Header />

      <main>
        {/* 1. Hero: headline left, proof and the two actions right */}
        <section className="rv-hero">
          <div className={cx(tw.wrap, 'pt-3')}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-poppins text-[13px] text-[var(--faded)]">
              <Link to="/" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>Home</Link><span aria-hidden>›</span>
              <Link to="/about" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>About</Link><span aria-hidden>›</span>
              <span aria-current="page" className="text-[var(--ink)]">Reviews</span>
            </nav>

            <div className="rv-hero-grid">
              <div>
                <h1 className="rv-title">
                  <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
                  <span aria-hidden>Trusted Voices. <span className="rv-hl">Genuine</span> Experiences.</span>
                </h1>
                <p className="rv-lede rv-hero-lede">
                  Authentic recommendations from industry leaders, professionals and colleagues who have worked with Rajiv Williams.
                </p>
              </div>

              <div className="rv-proof">
                <div className="rv-stack" aria-hidden>
                  {STACK.map((r) => <Avatar key={r.name} r={r} size={48} />)}
                </div>
                <p className="rv-proof-line">
                  <span className="rv-proof-count">{ALL.length} recommendations</span> from developers, sales leaders and professionals.
                </p>
                <div className="rv-proof-actions">
                  <BookButton interest="Strategy call" source="reviews-hero" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>Book a strategy call</BookButton>
                  <CtaButton href={LINKEDIN_RECS} target="_blank" rel="noopener noreferrer" variant="outline" aria-label="View all recommendations on LinkedIn (opens in a new tab)">
                    <span className="inline-flex items-center gap-2 leading-none"><span>View on LinkedIn</span><ArrowUpRight size={16} strokeWidth={1.75} aria-hidden /></span>
                  </CtaButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Every recommendation, one card each */}
        <section aria-labelledby="rv-all-h" className="rv-section">
          <div className={tw.wrap}>
            <h2 id="rv-all-h" className="rv-h2">Recommendations from industry professionals</h2>

            <div id="rv-grid" className="rv-grid">
              {ALL.map((r, i) => (
                <ReviewCard key={`${r.name}-${i}`} r={r} id={`rv-${i}`} hidden={i >= shown} />
              ))}
            </div>

            {shown < ALL.length && (
              <div className="rv-more-row">
                <button type="button" onClick={showMore} aria-controls="rv-grid" className={cx('rv-load', tw.focus)}>
                  Show more recommendations
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. Closing CTA: same booking flow as the header, WhatsApp as the second way in */}
        <section className="rw-area-cta mt-14 md:mt-20">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">Want results like these for your project or team?</h2>
            <p className="rw-area-lede">Book a strategy call with Rajiv Williams, or message the team on WhatsApp.</p>
            <div className="rw-area-actions">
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
