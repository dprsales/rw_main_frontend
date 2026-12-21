/**
 * Reviews (/reviews, About › Reviews in the sitemap).
 *
 * Compact text hero (no portrait: this is the company site), one featured
 * recommendation, every recommendation in a two-column card grid that ends in a single LinkedIn
 * tile (no empty cell), then the site's own booking CTA. No filters, counts, eyebrows or dots.
 * Quotes are LinkedIn recommendations plus the About brochure quotes, shortened only, never reworded.
 * Profile photos need each person's OK, so cards show initials until a `photo` URL is added in
 * data/reviews.js. Icons: lucide (already in the project); no LinkedIn glyph exists there, so none is drawn.
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { FEATURED as featured, LINKEDIN_PROFILE, REVIEWS } from '../data/reviews'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './area-page.css'
import './projects-index.css'

const ROUTE = '/reviews'
const LINKEDIN_RECS = `${LINKEDIN_PROFILE}details/recommendations/`
const LINKEDIN_TOTAL = 135

const tw = {
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--copper)]',
  card: 'rounded-2xl border border-[var(--line)] bg-[var(--card)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')
const CLAMP = (lines) => ({ display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflow: 'hidden' })

/** Brochure names come in capitals; show every name the same way. */
const properName = (n) => (n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s.(-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : n)
const initials = (n) => properName(n).replace(/\(.*?\)|\b(Dr|Brigadier|P|R)\b\.?/g, '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

function Avatar({ r, big }) {
  const dim = big ? 'h-14 w-14 text-[18px]' : 'h-11 w-11 text-[14px]'
  if (r.photo) return <img src={r.photo} alt="" width={56} height={56} loading="lazy" className={cx(dim, 'shrink-0 rounded-full object-cover')} />
  return (
    <span aria-hidden className={cx(dim, 'inline-flex shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--copper)_14%,var(--card))] font-jost tracking-[0.04em] text-[var(--copper)] ring-1 ring-[color-mix(in_srgb,var(--copper)_45%,transparent)]')}>
      {initials(r.name)}
    </span>
  )
}

/** Name first, company in gold on its own line (the reader's first question is "which company?"), role last. */
function Person({ r, big }) {
  return (
    <div className="flex items-center gap-4">
      <Avatar r={r} big={big} />
      <div className="flex min-w-0 flex-col">
        <span className={cx('font-poppins font-medium leading-snug text-[var(--ink)]', big ? 'text-[17px]' : 'text-[15px]')}>{properName(r.name)}</span>
        {r.company && <span className="font-poppins text-[13px] font-medium leading-snug text-[var(--copper)]">{r.company}</span>}
        <span className="font-poppins text-[13px] leading-snug text-[var(--faded)]">{r.role}</span>
      </div>
    </div>
  )
}

function ReadMore({ open, onClick }) {
  return (
    <button type="button" aria-expanded={open} onClick={onClick} className={cx('mt-1 inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border-0 bg-transparent p-0 font-poppins text-[14px] text-[var(--copper)] underline decoration-[color-mix(in_srgb,var(--copper)_45%,transparent)] underline-offset-4 hover:decoration-[var(--copper)]', tw.focus)}>
      {open ? 'Show less' : 'Read more'}
    </button>
  )
}

function ReviewCard({ r }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 300
  return (
    <figure className={cx(tw.card, 'm-0 flex flex-col gap-6 p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--copper)_45%,var(--line))] motion-reduce:hover:translate-y-0 sm:p-8')}>
      <figcaption><Person r={r} /></figcaption>
      <blockquote className="m-0">
        <p className="m-0 font-poppins text-[15px] leading-[1.75] text-[color-mix(in_srgb,var(--ink)_86%,var(--faded))]" style={long && !open ? CLAMP(5) : undefined}>
          {r.text}
        </p>
        {long && <ReadMore open={open} onClick={() => setOpen((v) => !v)} />}
      </blockquote>
    </figure>
  )
}

/** Fills the last grid cell: one honest link to the source instead of the same link on every card. */
function LinkedInTile({ wide }) {
  return (
    <a
      href={LINKEDIN_RECS}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        'group flex min-h-[200px] flex-col justify-between gap-8 rounded-2xl border border-[color-mix(in_srgb,var(--copper)_35%,var(--line))] bg-[linear-gradient(150deg,color-mix(in_srgb,var(--copper)_12%,var(--card)),var(--card)_70%)] p-6 no-underline transition-[border-color] duration-300 hover:border-[var(--copper)] sm:p-8',
        wide && 'md:col-span-2 md:min-h-0 md:flex-row md:items-center',
        tw.focus,
      )}
    >
      <p className="m-0 max-w-[22ch] font-jost text-[clamp(24px,2.4vw,32px)] font-light leading-[1.2] text-[var(--ink)]">
        Read all {LINKEDIN_TOTAL} recommendations on LinkedIn
      </p>
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center self-end rounded-full border border-[color-mix(in_srgb,var(--copper)_55%,var(--line))] text-[var(--copper)] transition-colors duration-300 group-hover:bg-[var(--copper)] group-hover:text-[var(--bg)]">
        <ArrowUpRight size={20} aria-hidden />
      </span>
    </a>
  )
}

export default function ReviewsPage() {
  const [featOpen, setFeatOpen] = useState(false)
  const wa = whatsappHref('Hi Team RW, I read the recommendations on your website and would like to talk about working with Rajiv Williams.')
  const featLong = featured.text.length > 360
  const oddCount = REVIEWS.length % 2 === 1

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

            <h1 className="m-0 mt-4 font-jost text-[clamp(36px,4.6vw,66px)] font-light leading-[1.06] tracking-[-0.025em] text-[var(--ink)] md:mt-9">
              <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
              <span aria-hidden>Trusted Voices. <span className="text-[var(--copper)]">Genuine</span> Experiences.</span>
            </h1>
            <p className="m-0 mt-5 max-w-[58ch] font-poppins text-[clamp(15px,1.3vw,18px)] leading-[1.7] text-[var(--faded)] md:mt-6">
              Recommendations from developers like Zuari, Sattva, DSR and Candeur, and the sales professionals who have worked with Rajiv Williams.
            </p>
          </div>
        </section>

        {/* 2. Featured recommendation */}
        <section aria-label="Featured recommendation" className="pt-10 md:pt-14">
          <div className={tw.wrap}>
            <figure className="m-0 grid gap-8 rounded-2xl border border-[color-mix(in_srgb,var(--copper)_35%,var(--line))] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--copper)_9%,var(--card)),var(--card)_55%)] p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-14 lg:p-14">
              <figcaption className="md:pt-2"><Person r={featured} big /></figcaption>
              <blockquote className="m-0">
                <p className="m-0 max-w-[52ch] font-jost text-[clamp(21px,2.1vw,28px)] font-light leading-[1.5] text-[var(--ink)]" style={featLong && !featOpen ? CLAMP(6) : undefined}>
                  <span aria-hidden className="text-[var(--copper)]">“</span>{featured.text}<span aria-hidden className="text-[var(--copper)]">”</span>
                </p>
                {featLong && <ReadMore open={featOpen} onClick={() => setFeatOpen((v) => !v)} />}
              </blockquote>
            </figure>
          </div>
        </section>

        {/* 3. All recommendations */}
        <section aria-labelledby="all-h" className="pt-20 md:pt-28">
          <div className={tw.wrap}>
            <h2 id="all-h" className="m-0 font-jost text-[clamp(28px,3.2vw,44px)] font-light leading-[1.12] text-[var(--ink)]">All recommendations</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 lg:gap-6">
              {REVIEWS.map((r) => <ReviewCard key={r.name} r={r} />)}
              <LinkedInTile wide={!oddCount} />
            </div>
          </div>
        </section>

        {/* 4. Closing CTA: same booking flow as the header, WhatsApp as the second way in */}
        <section className="rw-area-cta mt-24 lg:mt-32">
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
