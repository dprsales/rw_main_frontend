/**
 * Rajiv's Notes (/notes).
 *
 * Short notes in Rajiv Williams' own words, taken from his LinkedIn posts, grouped by who they
 * help: buyers, site visits, sales teams, developers. Each note is a question (our heading),
 * his opening line, a few lines of his text and a link to the original post.
 *
 * Layout reads like a journal, not a card grid:
 * 1. Hero: title, one line, his signature and the latest note on the left; his portrait on the right.
 * 2. Sticky topic tabs. A tab swaps the notes below in place (one topic at a time) and brings you
 *    back to the top of that topic; arrow keys move between tabs. "Open all" works on the open tab.
 * 3. Entries with the date in the margin. An entry shows the question and his opening line; a tap
 *    opens the rest. /notes#note-id selects its tab and opens it; /notes#topic-id selects a tab.
 *    Hidden topics and closed entries use hidden="until-found": search engines and find-in-page still
 *    reach every word, and a find match switches to its tab and opens its entry.
 * 4. His two newsletters, then the booking close.
 *
 * Every note is in the page and in FAQ structured data, so search and AI tools can quote it.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Link2, Plus, Share2 } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { ALL_NOTES, NEWSLETTERS, NOTE_TOPICS } from '../data/notes'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import { LinkedInGlyph } from './ReviewsPage'
import portrait from '../assets/site/portrait-rajiv.webp'
import signature from '../assets/site/gold2.png'
import './area-page.css'
import './projects-index.css'
import './reviews-page.css'
import './notes-page.css'

const ROUTE = '/notes'
const SITE = 'https://www.rajivwilliams.com'

const tw = {
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--copper)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const parts = (iso) => { const [y, m, d] = iso.split('-').map(Number); return { d, m: MONTHS[m - 1], y } }
const dateLabel = (iso) => { const p = parts(iso); return `${p.d} ${p.m} ${p.y}` }
/** WhatsApp with the question and this note's link ready to send (no number: the reader picks a chat). */
const waShare = (n) => {
  const origin = typeof window === 'undefined' ? SITE : window.location.origin
  return `https://wa.me/?text=${encodeURIComponent(`${n.q} (Rajiv Williams)\n${origin}${ROUTE}#${n.id}`)}`
}
const plain = (block) => (typeof block === 'string' ? block : block.list.join(' '))

const NOTE_IDS = new Set(ALL_NOTES.map((n) => n.id))
const TOPIC_OF = Object.fromEntries(ALL_NOTES.map((n) => [n.id, n.topic]))
const TOPIC_IDS = NOTE_TOPICS.map((t) => t.id)
/** Newest first inside each topic, like a journal: the dates sit in the margin, so order shows. */
const byDate = (notes) => [...notes].sort((a, b) => b.date.localeCompare(a.date))
const LATEST = [...ALL_NOTES].sort((a, b) => b.date.localeCompare(a.date))[0]

/** FAQ structured data: one question per note, answered by Rajiv Williams. Built once. */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  name: "Rajiv's Notes",
  url: `${SITE}${ROUTE}`,
  mainEntity: ALL_NOTES.map((n) => ({
    '@type': 'Question',
    name: n.q,
    url: `${SITE}${ROUTE}#${n.id}`,
    acceptedAnswer: {
      '@type': 'Answer',
      text: [n.lead, ...n.body.map(plain)].join(' '),
      dateCreated: n.date,
      url: n.post,
      author: { '@type': 'Person', name: 'Rajiv Williams', url: `${SITE}/about` },
    },
  })),
}

function Body({ blocks }) {
  return blocks.map((b, i) =>
    typeof b === 'string' ? (
      <p key={i} className="rn-p">{b}</p>
    ) : (
      <ul key={i} className="rn-list">
        {b.list.map((li) => <li key={li}>{li}</li>)}
      </ul>
    ),
  )
}

/** Closed panels use hidden="until-found" (React 18 cannot pass that value, so set it here). */
function usePanel(ref, open, onFound) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (open) el.removeAttribute('hidden')
    else el.setAttribute('hidden', 'until-found')
  }, [ref, open])
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    el.addEventListener('beforematch', onFound)
    return () => el.removeEventListener('beforematch', onFound)
  }, [ref, onFound])
}

function Note({ n, open, onToggle, onShare, canShare }) {
  const panelRef = useRef(null)
  const panelId = `${n.id}-panel`
  const found = useCallback(() => onToggle(n.id, true), [n.id, onToggle])
  usePanel(panelRef, open, found)
  const p = parts(n.date)

  return (
    <article id={n.id} className={cx('rn-note', open && 'is-open')}>
      <time dateTime={n.date} className="rn-date">
        <span className="rn-date-d">{p.d}</span>
        <span className="rn-date-m">{p.m}</span>
      </time>
      <div className="rn-entry">
        <div className="rn-head">
          <h3 className="rn-q">
            <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => onToggle(n.id)} className={cx('rn-q-btn', tw.focus)}>
              {n.q}
            </button>
          </h3>
          <p className="rn-lead">{n.lead}</p>
          <span className="rn-icon" aria-hidden><Plus size={18} strokeWidth={1.5} /></span>
        </div>
        <div ref={panelRef} id={panelId} className="rn-panel">
          <Body blocks={n.body} />
          <footer className="rn-meta">
            <span className="sr-only">Posted {dateLabel(n.date)}. </span>
            <a href={n.post} target="_blank" rel="noopener noreferrer" className={cx('rn-act', tw.focus)} aria-label={`Read "${n.q}" on LinkedIn (opens in a new tab)`}>
              <span className="rn-ico rn-ico-li"><LinkedInGlyph /></span>
              Original post on LinkedIn <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
            </a>
            <a href={waShare(n)} target="_blank" rel="noopener noreferrer" className={cx('rn-act', tw.focus)} aria-label={`Share "${n.q}" on WhatsApp (opens WhatsApp)`}>
              <span className="rn-ico rn-ico-wa"><WhatsAppIcon /></span>
              WhatsApp
            </a>
            <button type="button" onClick={() => onShare(n)} className={cx('rn-act', tw.focus)} aria-label={`${canShare ? 'Share' : 'Copy a link to'} "${n.q}"`}>
              <span className="rn-ico rn-ico-share">{canShare ? <Share2 strokeWidth={1.75} aria-hidden /> : <Link2 strokeWidth={1.75} aria-hidden />}</span>
              {canShare ? 'Share' : 'Copy link'}
            </button>
          </footer>
        </div>
      </div>
    </article>
  )
}

/** One topic's notes. Hidden (until found) when its tab is not selected. */
function TopicPanel({ t, next, selected, onFound, onNext, children }) {
  const ref = useRef(null)
  const found = useCallback(() => onFound(t.id), [t.id, onFound])
  usePanel(ref, selected, found)
  return (
    <section ref={ref} id={t.id} role="tabpanel" aria-labelledby={`tab-${t.id}`} className="rn-topic">
      <h2 className="sr-only">{t.title}</h2>
      <p className="rn-topic-line">{t.line}</p>
      <div className="rn-notes">{children}</div>
      {next && (
        <button type="button" onClick={() => onNext(next.id)} className={cx('rn-next', tw.focus)}>
          <span className="rn-next-k">Next topic</span>
          <span className="rn-next-t">{next.title} <ArrowRight size={18} strokeWidth={1.5} aria-hidden /></span>
        </button>
      )}
    </section>
  )
}

export default function NotesPage() {
  const wa = whatsappHref("Hi Team RW, I read Rajiv's Notes on your website and would like to talk to Rajiv Williams.")
  const tabsRef = useRef(null)
  const barRef = useRef(null)
  const bodyRef = useRef(null)
  const [active, setActive] = useState(TOPIC_IDS[0])
  const [tabsScrolled, setTabsScrolled] = useState(false)
  const [open, setOpen] = useState(() => new Set())
  const [status, setStatus] = useState('')
  const [toast, setToast] = useState('')
  const [canShare, setCanShare] = useState(false)
  const activeNotes = NOTE_TOPICS.find((t) => t.id === active).notes
  const allOpen = activeNotes.every((n) => open.has(n.id))

  useEffect(() => {
    setCanShare(typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches)
  }, [])

  const toggle = useCallback((id, force) => {
    setOpen((prev) => {
      const next = new Set(prev)
      const want = force ?? !next.has(id)
      if (want) next.add(id)
      else next.delete(id)
      return next
    })
  }, [])

  const toggleAll = () => {
    setOpen((prev) => {
      const next = new Set(prev)
      activeNotes.forEach((n) => (allOpen ? next.delete(n.id) : next.add(n.id)))
      return next
    })
    setStatus(allOpen ? 'Notes in this topic closed.' : 'Notes in this topic open.')
  }

  /** If the reader is below the top of the notes, bring them back to it (just under the sticky bar). */
  const toTopOfNotes = useCallback(() => {
    requestAnimationFrame(() => {
      const body = bodyRef.current
      const bar = barRef.current
      if (!body || !bar) return
      const target = body.getBoundingClientRect().top + window.scrollY - bar.getBoundingClientRect().height - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rw-header-h')) || 76)
      if (window.scrollY > target + 1) window.scrollTo({ top: target, behavior: 'auto' })
    })
  }, [])

  const selectTab = useCallback((id, { scroll = true, focus = false } = {}) => {
    setActive(id)
    if (scroll) toTopOfNotes()
    if (focus) requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.focus())
  }, [toTopOfNotes])

  const onTabKey = (e) => {
    const i = TOPIC_IDS.indexOf(active)
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TOPIC_IDS.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    selectTab(TOPIC_IDS[(to + TOPIC_IDS.length) % TOPIC_IDS.length], { focus: true })
  }

  // A find-in-page match inside a hidden topic: show that topic, leave the scroll to the browser.
  const foundTopic = useCallback((id) => setActive(id), [])

  // A link to /notes#note-id opens that note and brings it into view.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (TOPIC_IDS.includes(id)) { selectTab(id); return }
      if (!NOTE_IDS.has(id)) return
      setActive(TOPIC_OF[id])
      toggle(id, true)
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' })))
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [toggle, selectTab])

  // On phones the tabs scroll sideways: keep the current one in view.
  useEffect(() => {
    const row = tabsRef.current
    const tab = row?.querySelector(`[data-topic="${active}"]`)
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollTo({ left: Math.max(0, tab.offsetLeft - row.offsetLeft - 16), behavior: reduced ? 'auto' : 'smooth' })
  }, [active])

  useEffect(() => {
    if (!toast) return undefined
    const t = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(t)
  }, [toast])

  const share = async (n) => {
    const url = `${window.location.origin}${ROUTE}#${n.id}`
    if (canShare) {
      try { await navigator.share({ title: n.q, text: `${n.q} (Rajiv Williams)`, url }) } catch { /* sheet closed */ }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Link copied.')
      setToast('Link copied')
    } catch {
      setStatus(`Copy this link: ${url}`)
    }
  }

  return (
    <div className="rw-area rw-pi font-poppins">
      <Seo route={ROUTE} jsonLd={JSON_LD} />
      <Header />

      <main>
        {/* 1. Hero: what this is, in his hand; his portrait on the right (desktop) */}
        <section className="rv-hero">
          <div className={cx(tw.wrap, 'pt-3')}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-poppins text-[13px] text-[var(--faded)]">
              <Link to="/" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>Home</Link><span aria-hidden>›</span>
              <span aria-current="page" className="text-[var(--ink)]">Rajiv&apos;s Notes</span>
            </nav>

            <div className="rn-hero">
              <div className="rn-hero-text">
                <h1 className="rv-title rn-title">
                  <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
                  <span aria-hidden>Rajiv&apos;s Notes</span>
                </h1>
                <p className="rv-lede rn-hero-lede">
                  Short answers to the questions buyers, sales heads and developers ask Rajiv most, in his own words.
                </p>
                <img src={signature} alt="Signed, Rajiv Williams" width="461" height="169" className="rn-sign" />
                <a href={`#${LATEST.id}`} className={cx('rn-latest', tw.focus)}>
                  <span className="rn-latest-k">Latest note</span>
                  <span className="rn-latest-q">{LATEST.q}</span>
                </a>
              </div>
              <figure className="rn-portrait">
                <img src={portrait} alt="Rajiv Williams" width="677" height="713" fetchpriority="high" />
              </figure>
            </div>
          </div>
        </section>

        {/* 2. Contents bar: stays under the header while you read */}
        <div className="rn-bar" ref={barRef}>
          <div className={tw.wrap}>
           <div className="rn-bar-in">
            <div role="tablist" aria-label="Topics" className={cx('rn-tabs', tabsScrolled && 'is-scrolled')} ref={tabsRef} onKeyDown={onTabKey} onScroll={(e) => setTabsScrolled(e.currentTarget.scrollLeft > 4)}>
              {NOTE_TOPICS.map((t) => (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  type="button"
                  role="tab"
                  data-topic={t.id}
                  aria-selected={active === t.id}
                  aria-controls={t.id}
                  tabIndex={active === t.id ? 0 : -1}
                  onClick={() => selectTab(t.id)}
                  className={cx('rn-tab', tw.focus)}
                >
                  {t.title}
                </button>
              ))}
            </div>
            <button type="button" onClick={toggleAll} aria-pressed={allOpen} className={cx('rn-all', tw.focus)}>
              {allOpen ? 'Close all' : 'Open all'}
            </button>
           </div>
          </div>
        </div>
        <p className="sr-only" role="status" aria-live="polite">{status}</p>
        {toast && <div className="rn-toast" aria-hidden>{toast}</div>}

        {/* 3. The notes: one topic at a time */}
        <div ref={bodyRef} className={cx(tw.wrap, 'rn-body')}>
          {NOTE_TOPICS.map((t, i) => (
            <TopicPanel key={t.id} t={t} next={NOTE_TOPICS[i + 1]} selected={active === t.id} onFound={foundTopic} onNext={(id) => selectTab(id, { focus: true })}>
              {byDate(t.notes).map((n) => <Note key={n.id} n={n} open={open.has(n.id)} onToggle={toggle} onShare={share} canShare={canShare} />)}
            </TopicPanel>
          ))}
        </div>

        {/* 4. Newsletters: after reading, the next step is to follow him */}
        <section aria-labelledby="rn-nl-h" className="rn-letters-band">
          <div className={tw.wrap}>
           <div className="rn-letters-grid">
            <div>
              <h2 id="rn-nl-h" className="rv-h2">Two newsletters on LinkedIn</h2>
              <p className="rn-letters-lede">
                New notes start there. Past editions are on <Link to="/articles" className={cx('rn-inline', tw.focus)}>Articles</Link>.
              </p>
            </div>
            <ul className="rn-letters">
              {NEWSLETTERS.map((nl) => (
                <li key={nl.name} className="rn-letter">
                  <p className="rn-letter-name">{nl.name}</p>
                  <p className="rn-letter-line">{nl.line}</p>
                  <div className="rn-letter-foot">
                    <span className="rn-letter-readers">{nl.readers}</span>
                    <a href={nl.href} target="_blank" rel="noopener noreferrer" className={cx('rn-subscribe', tw.focus)} aria-label={`Subscribe to ${nl.name} on LinkedIn (opens in a new tab)`}>
                      Subscribe <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
           </div>
          </div>
        </section>

        {/* 5. Closing CTA: same booking flow as the header, WhatsApp as the second way in */}
        <section className="rw-area-cta mt-14 md:mt-20">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">Want to talk through your project or team?</h2>
            <p className="rw-area-lede">Book a strategy call with Rajiv Williams, or message the team on WhatsApp.</p>
            <div className="rw-area-actions">
              <BookButton interest="Strategy call" source="notes" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>Book a strategy call</BookButton>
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
