import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import TopicSearch from '../components/TopicSearch'
import { useLang } from '../i18n/LangProvider'
import {
  ALL_CAROUSELS_ITEM,
  ALL_CAROUSELS_ZIP_URL,
  CAROUSEL_MONTHS,
  CAROUSELS,
  carouselCoverUrl,
  carouselDownloadUrl,
} from '../data/carousels'
import { isValidPhone, submitBooking } from '../data/booking'
import { fetchCarousels, getErrorMessage } from '../data/api'
import { matchTopics } from '../data/carousel-topic-words'
import { FOOTER_LINKS, mono } from '../theme'
import './ContentLibrary.css'
import { container, fs, note } from '../styles'

const GATE_KEY = 'rw-cl-download-gate'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readGate() {
  try {
    const raw = sessionStorage.getItem(GATE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data?.name || !data?.email || !data?.phone) return null
    return data
  } catch {
    return null
  }
}

function writeGate(data) {
  try {
    sessionStorage.setItem(GATE_KEY, JSON.stringify(data))
  } catch {
    /* private mode / quota: unlock still works in memory for this visit */
  }
}

function startDownload(href) {
  const frame = document.createElement('iframe')
  frame.style.display = 'none'
  frame.setAttribute('aria-hidden', 'true')
  frame.src = href
  document.body.appendChild(frame)
  window.setTimeout(() => frame.remove(), 60_000)
}

function downloadTarget(item) {
  return item?.id === 'library-all' ? ALL_CAROUSELS_ZIP_URL : carouselDownloadUrl(item)
}

/** Save who + which download for nurture (fire-and-forget after unlock). */
function recordContentDownload(person, item, website = '') {
  return submitBooking({
    name: person.name,
    email: person.email,
    phone: person.phone,
    interest: 'Content Library',
    source: 'content_library',
    intent: 'nurture',
    message: `Content Library download: ${item.title}\nFile: ${item.name}\nDate: ${item.date}`,
    contentDownload: {
      title: item.title,
      fileId: item.id,
      fileName: item.name,
      date: item.date,
    },
    website,
  })
}

/** Multiples of 2 and 3 so the last row is always full (grid is 3 / 2 / 1 columns). */
const PAGE_SIZES = [12, 24, 48, 96]

/** Page numbers with gaps: 1 … 4 5 6 … 20 (small phones: 1 … 5 … 20) */
function pageList(page, pages, compact = false) {
  const want = new Set(compact ? [1, pages, page] : [1, pages, page - 1, page, page + 1])
  const nums = [...want].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  const out = []
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) out.push(`gap-${n}`)
    out.push(n)
  })
  return out
}

const AUDIENCE_KEYS = { developers: 'cl.audDev', 'home buyers': 'cl.audHome' }
const audienceLabel = (t, a) => (AUDIENCE_KEYS[a] ? t(AUDIENCE_KEYS[a]) : a)

/** Offline fallback: same idea as the server search, on the built-in list. */
function filterBuiltIn(items, { q, month, audience, topic }) {
  const norm = (x) => String(x || '').toLowerCase().replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
  const words = norm(q).split(' ').filter(Boolean)
  return items.filter((item) => {
    if (month !== 'all' && item.month !== month) return false
    if (audience !== 'all' && item.audience !== audience) return false
    if (topic !== 'all' && item.topic !== topic) return false
    if (!words.length) return true
    const text = norm([item.title, item.hook, item.subline, item.topic, item.audience, item.number, item.date, item.slug].join(' '))
    return words.every((w) => text.includes(w))
  })
}

function CarouselCard({ item, t, onDownload }) {
  return (
    <article className="rw-cl-card">
      <div className="rw-cl-thumb">
        <img
          src={carouselCoverUrl(item)}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="rw-cl-date">{item.date}</span>
      </div>

      <div className="rw-cl-body">
        <h3 className="rw-cl-title">{item.title}</h3>
        {(item.audience || item.topic) && (
          <p className="rw-cl-tags">
            {[item.audience && audienceLabel(t, item.audience), item.topic].filter(Boolean).join(' · ')}
          </p>
        )}
        <p className="rw-cl-meta">
          {item.slideCount > 0 && (
            <>
              <span>{t('cl.slides', { n: item.slideCount })}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{item.pdfUrl ? t('cl.fmtPdf') : t('cl.fmtImg')}</span>
        </p>
        <div className="rw-cl-actions">
          <button type="button" className="rw-cl-btn is-dl" onClick={() => onDownload(item)}>
            <Download size={14} strokeWidth={1.8} aria-hidden="true" />
            {t('cl.downloadOne')}
          </button>
        </div>
      </div>
    </article>
  )
}

function DownloadGateModal({ mode, item, t, initial, onClose, onUnlocked }) {
  const [name, setName] = useState(initial?.name || '')
  const [email, setEmail] = useState(initial?.email || '')
  const [phone, setPhone] = useState(initial?.phone || '')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const honeypot = useRef(null)
  const firstField = useRef(null)
  const isAll = mode === 'all'
  const target = isAll ? ALL_CAROUSELS_ITEM : item

  useEffect(() => {
    firstField.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape' && !sending) onClose() }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, sending])

  async function submit(e) {
    e.preventDefault()
    if (sending || !target) return
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanPhone = phone.trim()
    if (cleanName.length < 2) {
      setError(t('cl.gate.errName'))
      return
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setError(t('cl.gate.errEmail'))
      return
    }
    if (!isValidPhone(cleanPhone)) {
      setError(t('cl.gate.errPhone'))
      return
    }
    setError('')
    setSending(true)
    try {
      const gate = { name: cleanName, email: cleanEmail, phone: cleanPhone }
      await recordContentDownload(gate, target, honeypot.current?.value || '')
      writeGate(gate)
      onUnlocked(gate, target)
    } catch (err) {
      setError(getErrorMessage(err))
      setSending(false)
    }
  }

  const mount = typeof document !== 'undefined'
    ? (document.getElementById('rw-app-shell') || document.body)
    : null
  if (!mount || !target) return null

  return createPortal(
    <div className="rw-cl-gate" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !sending) onClose() }}>
      <div
        className="rw-cl-gate-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rw-cl-gate-title"
      >
        <button type="button" className="rw-cl-gate-close" onClick={onClose} disabled={sending} aria-label={t('cta.close')}>
          <X size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <p className="rw-cl-gate-eyebrow" style={{ fontFamily: mono }}>
          {isAll ? t('cl.gate.eyebrowAll') : t('cl.gate.eyebrowOne')}
        </p>
        <h2 id="rw-cl-gate-title" className="rw-cl-gate-title">{t('cl.gate.title')}</h2>
        <p className="rw-cl-gate-lede">{t('cl.gate.lede')}</p>
        <p className="rw-cl-gate-file">{isAll ? t('cl.downloadAll') : target.title}</p>

        <form className="rw-cl-gate-form" onSubmit={submit} noValidate>
          <label>
            <span>{t('field.name')}</span>
            <input
              ref={firstField}
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('ph.fullName')}
              required
            />
          </label>
          <label>
            <span>{t('field.phone')}</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t('ph.phone')}
              required
            />
          </label>
          <label>
            <span>{t('field.email')}</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
            />
          </label>

          <input
            ref={honeypot}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="rw-cl-gate-hp"
          />

          {error && <p className="rw-cl-gate-error" role="alert">{error}</p>}

          <p className="rw-cl-gate-note">{t('cl.gate.note')}</p>

          <button type="submit" className="rw-cl-btn is-dl rw-cl-gate-submit" disabled={sending}>
            <Download size={14} strokeWidth={1.8} aria-hidden="true" />
            {sending ? t('cta.sending') : (isAll ? t('cl.gate.submitAll') : t('cl.gate.submitOne'))}
          </button>
        </form>
      </div>
    </div>,
    mount,
  )
}

export default function ContentLibrary() {
  const { t } = useLang()
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const month = 'all' // month tabs removed; API still accepts ?month=
  const [audience, setAudience] = useState('all')
  const [topic, setTopic] = useState('all')
  const [topicPanelOpen, setTopicPanelOpen] = useState(false)
  const [gate, setGate] = useState(() => (typeof window !== 'undefined' ? readGate() : null))
  const [pending, setPending] = useState(null) // { mode: 'one'|'all', item? }
  // Built-in list shows at once; the API (database) list replaces it when it arrives.
  const [facets, setFacets] = useState(() => {
    const present = new Set(CAROUSELS.map((c) => c.month))
    return { months: CAROUSEL_MONTHS.filter((m) => present.has(m.id)), audiences: [], topics: [] }
  })
  const [result, setResult] = useState({ source: 'built-in', items: CAROUSELS, total: CAROUSELS.length, page: 1 })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0])
  const requestId = useRef(0)
  const listTop = useRef(null)
  const [compactPager, setCompactPager] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 400px)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 400px)')
    const onChange = () => setCompactPager(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQuery(query.trim()), 250)
    return () => window.clearTimeout(id)
  }, [query])

  const filters = useMemo(
    () => ({ q: debouncedQuery, month, audience, topic }),
    [debouncedQuery, month, audience, topic],
  )

  // New search, filter or page size: back to page 1.
  useEffect(() => { setPage(1) }, [filters, pageSize])

  useEffect(() => {
    const id = ++requestId.current
    const unfiltered = !filters.q && filters.month === 'all' && filters.audience === 'all' && filters.topic === 'all'
    fetchCarousels({ ...filters, page, limit: pageSize })
      .then((data) => {
        if (id !== requestId.current) return
        if (!Array.isArray(data?.items) || (unfiltered && page === 1 && !data.items.length)) throw new Error('empty')
        setFacets({
          months: Array.isArray(data.months) ? data.months : [],
          audiences: Array.isArray(data.audiences) ? data.audiences : [],
          topics: Array.isArray(data.topics) ? data.topics : [],
        })
        // An older server ignores search and paging (no total): filter and page here.
        if (typeof data.total !== 'number') {
          const all = filterBuiltIn(data.items, filters)
          setResult({ source: 'api', items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length, page })
          return
        }
        setResult({ source: 'api', items: data.items, total: data.total, page })
      })
      .catch(() => {
        if (id !== requestId.current) return
        const all = filterBuiltIn(CAROUSELS, filters)
        setResult({ source: 'built-in', items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length, page })
      })
  }, [filters, page, pageSize])

  const topicOptions = useMemo(
    () => facets.topics.filter((tp) => audience === 'all' || tp.audiences?.includes(audience)),
    [facets.topics, audience],
  )

  // Nothing found for typed words: offer the one topic those words point to, if any.
  const suggestTopic = useMemo(() => {
    if (!debouncedQuery || topic !== 'all') return null
    return matchTopics(topicOptions, debouncedQuery)[0]?.name || null
  }, [debouncedQuery, topic, topicOptions])

  function chooseAudience(next) {
    setAudience(next)
    if (next !== 'all' && topic !== 'all') {
      const tp = facets.topics.find((x) => x.name === topic)
      if (tp && !tp.audiences?.includes(next)) setTopic('all')
    }
  }

  function goToPage(next) {
    setPage(next)
    listTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const headline = useMemo(() => [
    { text: t('cl.h1.a') },
    { br: true },
    { text: t('cl.h1.b'), italic: true, copper: true },
  ], [t])

  const shown = result.items
  const pages = Math.max(1, Math.ceil(result.total / pageSize))
  const firstShown = result.total ? (page - 1) * pageSize + 1 : 0
  const lastShown = (page - 1) * pageSize + shown.length

  function runDownload(item) {
    startDownload(downloadTarget(item))
  }

  function requestDownloadOne(item) {
    if (gate) {
      runDownload(item)
      recordContentDownload(gate, item).catch(() => {})
      return
    }
    setPending({ mode: 'one', item })
  }

  function requestDownloadAll() {
    if (gate) {
      runDownload(ALL_CAROUSELS_ITEM)
      recordContentDownload(gate, ALL_CAROUSELS_ITEM).catch(() => {})
      return
    }
    setPending({ mode: 'all', item: ALL_CAROUSELS_ITEM })
  }

  function handleUnlocked(nextGate, item) {
    setGate(nextGate)
    setPending(null)
    runDownload(item)
  }

  return (
    <>
      <Seo route="/content-library" />
      <Header />

      <PageIntro
        eyebrow={t('cl.eyebrow')}
        headline={headline}
        lede={t('cl.lede')}
        intro={t('cl.intro')}
      />

      <section className="rw-pad rw-cl-section" style={{ ...container, padding: '10px 40px var(--rw-sy-lg)' }}>
        <div className="rw-cl-toolbar" ref={listTop}>
          {facets.audiences.length > 0 && (
            <div className="rw-cl-filters">
              {facets.audiences.length > 0 && (
                <div className="rw-cl-months" role="group" aria-label={t('cl.audAria')}>
                  <button
                    type="button"
                    aria-pressed={audience === 'all'}
                    className={`rw-cl-month${audience === 'all' ? ' is-on' : ''}`}
                    onClick={() => chooseAudience('all')}
                  >
                    {t('cl.all')}
                  </button>
                  {facets.audiences.map((a) => (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={audience === a}
                      className={`rw-cl-month${audience === a ? ' is-on' : ''}`}
                      onClick={() => chooseAudience(a)}
                    >
                      {audienceLabel(t, a)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <TopicSearch
            t={t}
            query={query}
            onQuery={setQuery}
            topic={topic}
            onTopic={setTopic}
            topics={topicOptions}
            onOpenChange={setTopicPanelOpen}
          />
        </div>

        <div className="rw-cl-dl-bar">
          <p className="rw-cl-showing" style={{ ...note, fontFamily: mono, fontSize: fs('12px'), letterSpacing: '.08em', margin: 0 }}>
            {t('cl.showing', { n: shown.length ? `${firstShown}–${lastShown}` : 0, total: result.total })}
          </p>
          <button type="button" className="rw-cl-btn is-dl rw-cl-dl-all" onClick={requestDownloadAll}>
            <Download size={14} strokeWidth={1.8} aria-hidden="true" />
            {t('cl.downloadAll')}
          </button>
        </div>

        {shown.length === 0 ? (
          <div className="rw-cl-nomatch">
            <p style={{ ...note, fontFamily: mono, fontSize: fs('13px'), letterSpacing: '.08em', margin: 0 }}>
              {debouncedQuery ? t('cl.noMatch', { q: debouncedQuery }) : t('cl.empty')}
            </p>
            <div className="rw-cl-nomatch-acts">
              {suggestTopic && !topicPanelOpen && (
                <button type="button" className="rw-cl-month is-on" onClick={() => { setTopic(suggestTopic); setQuery('') }}>
                  {t('cl.tryTopic', { topic: suggestTopic })}
                </button>
              )}
              <button type="button" className="rw-cl-month" onClick={() => { setQuery(''); setTopic('all'); setAudience('all') }}>
                {t('cl.clearAll')}
              </button>
            </div>
          </div>
        ) : (
          <Reveal delay={60}>
            <div className="rw-cl-grid">
              {shown.map((item) => (
                <CarouselCard
                  key={item.id}
                  item={item}
                  t={t}
                  onDownload={requestDownloadOne}
                />
              ))}
            </div>
          </Reveal>
        )}

        {result.total > PAGE_SIZES[0] && (
          <div className="rw-cl-pager">
            <nav className="rw-cl-pages" aria-label={t('cl.pageAria')}>
              <button type="button" className="rw-cl-month rw-cl-parrow" onClick={() => goToPage(page - 1)} disabled={page <= 1} aria-label={t('cl.prev')}>
                <ChevronLeft size={16} strokeWidth={1.8} aria-hidden="true" />
                <span className="rw-cl-ptext">{t('cl.prev')}</span>
              </button>
              {pageList(page, pages, compactPager).map((n) => (typeof n === 'number' ? (
                <button
                  key={n}
                  type="button"
                  className={`rw-cl-month rw-cl-pnum${n === page ? ' is-on' : ''}`}
                  aria-current={n === page ? 'page' : undefined}
                  aria-label={t('cl.pageN', { n })}
                  onClick={() => goToPage(n)}
                >
                  {n}
                </button>
              ) : (
                <span key={n} className="rw-cl-gap" aria-hidden="true">…</span>
              )))}
              <button type="button" className="rw-cl-month rw-cl-parrow" onClick={() => goToPage(page + 1)} disabled={page >= pages} aria-label={t('cl.next')}>
                <span className="rw-cl-ptext">{t('cl.next')}</span>
                <ChevronRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </nav>
            <label className="rw-cl-topic rw-cl-size">
              <span style={{ fontFamily: mono, fontSize: fs('11px'), letterSpacing: '.08em' }}>{t('cl.perPage')}</span>
              <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))} style={{ fontFamily: mono, fontSize: fs('12px') }}>
                {PAGE_SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
          </div>
        )}
      </section>

      <Footer links={FOOTER_LINKS} />

      {pending && (
        <DownloadGateModal
          mode={pending.mode}
          item={pending.item}
          t={t}
          initial={gate}
          onClose={() => setPending(null)}
          onUnlocked={handleUnlocked}
        />
      )}
    </>
  )
}
