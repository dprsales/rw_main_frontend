/**
 * All projects (wireframe sitemap: Buy › All projects, /projects).
 *
 * Built for the person browsing: a short hero that already holds search and the villa / apartment
 * choice, then the collection with one filter bar that stays in reach while scrolling (Area,
 * Filters and Sort open over the page, a bottom sheet on phones), removable filter chips, a saved
 * shortlist, and "Show more" so nobody loses their place. All data is live from the projects API.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import {
  ArrowRight, BedDouble, ChevronDown, ChevronLeft, ChevronRight, Heart, MapPin, Pause, Play, Ruler, Search, SlidersHorizontal, X,
} from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { AREAS } from '../data/areas'
import { AMENITY_GROUPS, formatBhk, formatSqft } from '../data/area-projects'
import { HH_HERO_POSTER, HH_HERO_VIDEO } from '../data/happening-hyderabad-content'
import { ROUTE_H1, SITE } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { ClosingCta, WhatsAppIcon, useAreaFilters, useAreaProjects, whatsappHref } from './AreaPage'
import './area-page.css'
import './projects-index.css'

const ROUTE = '/projects'
const PAGE = 12

const CITY = {
  slug: 'projects',
  name: 'Hyderabad',
  match: [''],
  zones: {
    label: 'Area',
    allLabel: 'All areas',
    parts: [
      ...Object.values(AREAS).map((a) => ({ id: a.slug, label: a.name, match: a.match })),
      { id: 'other', label: 'Other areas' },
    ],
  },
  cta: {
    title: 'Not sure where to start?',
    body: 'Tell us villa or apartment, how many bedrooms, your budget and where you work. We’ll send three projects that fit, with floor plans, and set up the site visits.',
  },
}

const TYPES = [['', 'All homes'], ['Villas', 'Villas'], ['Apartments', 'Apartments']]
const BHKS = ['2', '3', '4', '5', '6']
const STATUSES = [['new-launch', 'New launch'], ['construction', 'Under construction'], ['ready', 'Ready to move']]
const SORTS = [
  ['', 'Recommended'],
  ['possession', 'Possession: soonest'],
  ['size', 'Home size: largest'],
  ['name', 'Name: A to Z'],
]

const FAQS = [
  { q: 'How many projects does RW Realty represent in Hyderabad?', a: 'Every project on this page is one we represent, and the count at the top is live. Most are on the west side, around Kokapet, the Financial District, Narsingi, Tellapur and Kollur, with villa communities in Gandipet, Mokila, Shamshabad and Tukkuguda.' },
  { q: 'Can I see floor plans and RERA details?', a: 'Yes. Open any project for its floor plans, RERA registration, amenities, location and photos. If something you need is missing, message us and we’ll send it.' },
  { q: 'How does the shortlist work?', a: 'Tap the heart on any project to save it. Your shortlist stays on this device, and you can send it to us on WhatsApp in one tap to plan site visits.' },
  { q: 'Can you arrange site visits to more than one project?', a: 'Yes. Tell us your shortlist or let us suggest one, and we’ll plan the visits on one day where we can, area by area.' },
]


/* Tailwind class sets (site colour variables keep the page on the site theme). */
const tw = {
  /* Same frame as the site header (.rw-pad: 1320px, 40px sides) so every left edge lines up. */
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  eyebrow: 'font-poppins text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--copper)]',
  ink: 'text-[var(--ink)]',
  faded: 'text-[var(--faded)]',
  seg: 'inline-flex rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] p-1 backdrop-blur-md',
  segBtn: 'min-h-[44px] rounded-full border-0 px-4 font-poppins text-[14px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
  segOn: 'bg-[var(--copper)] text-[var(--bg)] font-medium',
  segOff: 'bg-transparent text-[var(--faded)] hover:text-[var(--ink)]',
  ctl: 'inline-flex min-h-[44px] appearance-none items-center gap-2 whitespace-nowrap rounded-full border px-4 font-poppins text-[14px] text-[var(--ink)] transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--copper)_60%,var(--line))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
  ctlOn: 'border-[var(--copper)] bg-[color-mix(in_srgb,var(--copper)_10%,transparent)]',
  ctlOff: 'border-[var(--line)] bg-transparent',
  chip: 'inline-flex min-h-[36px] items-center gap-2 rounded-full border px-3.5 font-poppins text-[13px] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--copper)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
  chipOff: 'border-[var(--line)] bg-transparent',
  link: 'border-0 bg-transparent p-0 font-poppins text-[14px] text-[var(--copper)] underline underline-offset-4 decoration-[color-mix(in_srgb,var(--copper)_50%,transparent)] hover:decoration-[var(--copper)] cursor-pointer',
  btnGold: 'inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border-0 bg-[var(--copper)] px-6 font-poppins text-[14px] font-medium text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
  btnLine: 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-transparent border border-[var(--line)] px-6 font-poppins text-[14px] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--copper)] cursor-pointer',
  round: 'grid h-11 w-11 place-items-center rounded-full bg-transparent border border-[color-mix(in_srgb,var(--ink)_25%,transparent)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--copper)] hover:text-[var(--copper)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
  h2: 'mt-4 font-jost text-[clamp(28px,3.4vw,44px)] font-light leading-[1.1] tracking-[-0.01em] text-[var(--ink)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
const stillMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const areaOf = (p) => Object.values(AREAS).find((a) => a.slug === p.zone)
const maxSqft = (p) => Math.max(0, ...(p.sqft || []).map(Number).filter(Number.isFinite))

/** Saved projects, kept on this device only. */
function useShortlist() {
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rw-shortlist') || '[]') } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem('rw-shortlist', JSON.stringify(saved)) } catch { /* private mode */ }
  }, [saved])
  const toggle = useCallback((slug) => setSaved((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug])), [])
  return { saved, toggle, has: (slug) => saved.includes(slug) }
}

/** Closes a popover on outside click or Escape. */
function useDismiss(open, onClose, ref) {
  useEffect(() => {
    if (!open) return undefined
    const down = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose() }
    const key = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key) }
  }, [open, onClose, ref])
}

/** Cards fade up as they enter the viewport. */
function useReveal(deps) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const items = [...root.querySelectorAll('[data-reveal]:not(.is-in)')]
    if (stillMotion() || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return undefined }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -6% 0px' })
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return ref
}

function Rule({ label }) {
  return (
    <p className={cx(tw.eyebrow, 'flex items-center gap-4')}>
      <span>{label}</span>
      <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[color-mix(in_srgb,var(--copper)_55%,transparent)] to-transparent" />
    </p>
  )
}

/** Featured projects at the foot of the hero: one at a time, arrows and dots, pauses on hover or focus. */
function Featured({ items }) {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const n = items.length
  useEffect(() => {
    if (n < 2 || hold || stillMotion()) return undefined
    const t = window.setInterval(() => setI((x) => (x + 1) % n), 6000)
    return () => window.clearInterval(t)
  }, [n, hold])
  if (!n) return null
  const cur = items[i % n]
  const area = areaOf(cur)
  return (
    <div
      className="flex w-full items-center gap-2 rounded-2xl border border-[color-mix(in_srgb,var(--ink)_14%,transparent)] bg-[color-mix(in_srgb,var(--bg)_62%,transparent)] p-2.5 backdrop-blur-xl transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--copper)_55%,transparent)] lg:w-[600px]"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
    >
      <Link
        to={`/projects/${cur.slug}`}
        aria-label={`Featured project: ${cur.title}`}
        className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl sm:gap-4 p-0.5 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)]"
      >
        <span className="relative block h-[72px] w-[84px] shrink-0 overflow-hidden rounded-xl sm:h-[88px] sm:w-[124px]">
          <img key={cur.slug} src={cur.image} alt="" decoding="async" className="rw-pi-fade absolute inset-0 h-full w-full max-w-none object-cover" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="hidden whitespace-nowrap font-poppins text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--copper)] sm:block">Featured project</span>
          <span className="truncate font-jost text-[18px] font-normal leading-tight text-[var(--ink)] sm:text-[22px]">{cur.title}</span>
          <span className="flex items-center gap-2 truncate font-poppins text-[13px] text-[var(--faded)]">
            <MapPin size={14} aria-hidden className="shrink-0 text-[var(--copper)]" /> {area ? area.name : cur.location}
            {formatBhk(cur.bhk) && <><span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-[var(--copper)]" />{formatBhk(cur.bhk)}</>}
          </span>
          <span className="mt-0.5 inline-flex items-center gap-1.5 font-poppins text-[13px] text-[var(--copper)]">
            View details <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
      {n > 1 && (
        <div className="flex shrink-0 flex-col items-center gap-2 border-l border-[var(--line)] pl-3 pr-1 sm:flex-row sm:gap-1.5 sm:pl-4">
          <button type="button" className={cx(tw.round, 'h-10 w-10')} aria-label="Previous featured project" onClick={() => setI((x) => (x - 1 + n) % n)}><ChevronLeft size={17} /></button>
          <span className="hidden min-w-[42px] text-center font-poppins text-[12px] tabular-nums text-[var(--faded)] sm:block" aria-live="polite">
            <span className="text-[var(--ink)]">{String((i % n) + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
          </span>
          <button type="button" className={cx(tw.round, 'h-10 w-10')} aria-label="Next featured project" onClick={() => setI((x) => (x + 1) % n)}><ChevronRight size={17} /></button>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ p, n, saved, onSave }) {
  const { pathname, search } = useLocation()
  const area = areaOf(p)
  const bhk = formatBhk(p.bhk)
  const size = formatSqft(p.sqft)
  return (
    <article data-reveal style={{ '--d': `${(n % 3) * 70}ms` }} className="rw-pi-reveal group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] transition-[border-color,box-shadow] duration-300 hover:border-[color-mix(in_srgb,var(--copper)_60%,var(--line))] hover:shadow-[0_28px_56px_-30px_color-mix(in_srgb,var(--copper)_60%,transparent)]">
      <Link to={`/projects/${p.slug}`} state={{ fromArea: pathname + search }} className="flex flex-1 flex-col text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--copper)]">
        <span className="relative block aspect-[4/3.6] overflow-hidden bg-[var(--card)]">
          <img src={p.image} alt={`${p.title}, ${p.location}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full max-w-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_92%,transparent)] via-[color-mix(in_srgb,var(--bg)_20%,transparent)] via-40% to-transparent" />
          <span className="absolute left-4 top-4 flex flex-wrap gap-1.5 pr-14">
            {p.newLaunch && <span className="rounded-full bg-[var(--copper)] px-3 py-1 font-poppins text-[12px] font-medium text-[var(--bg)]">New launch</span>}
            {p.ready && <span className="rounded-full bg-[var(--copper)] px-3 py-1 font-poppins text-[12px] font-medium text-[var(--bg)]">Ready to move</span>}
            {p.type && <span className="rounded-full border border-[color-mix(in_srgb,var(--ink)_16%,transparent)] bg-[color-mix(in_srgb,var(--bg)_60%,transparent)] px-3 py-1 font-poppins text-[12px] text-[var(--ink)] backdrop-blur-md">{p.type === 'Villas' ? 'Villa' : 'Apartment'}</span>}
          </span>
          <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 px-5 pb-4">
            <span className="flex items-center gap-1.5 font-poppins text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--copper)]"><MapPin size={14} aria-hidden /> {area ? area.name : p.location}</span>
            <span className="font-poppins text-[20px] font-medium leading-snug text-[var(--ink)]">{p.title}</span>
          </span>
        </span>
        <span className="flex flex-1 flex-col gap-4 px-5 pb-5 pt-4">
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2 font-poppins text-[14px] text-[var(--ink)]">
            <span className="inline-flex items-center gap-2"><BedDouble size={16} aria-hidden className="text-[var(--copper)]" /> {bhk || 'BHK on request'}</span>
            <span className="inline-flex items-center gap-2"><Ruler size={16} aria-hidden className="text-[var(--copper)]" /> {size || 'Size on request'}</span>
          </span>
          <span className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4 font-poppins text-[13px]">
            <span className="min-w-0 truncate text-[var(--faded)]">
              {p.rera
                ? <><span className="mr-1.5 text-[var(--copper)]">RERA</span>{p.rera}</>
                : p.possession ? <><span className="mr-1.5 text-[var(--copper)]">Possession</span>{p.possession.label}</> : 'Details on request'}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[var(--copper)]">View <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" /></span>
          </span>
        </span>
      </Link>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${p.title} from shortlist` : `Save ${p.title} to shortlist`}
        onClick={() => onSave(p.slug)}
        className={cx(
          'absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border backdrop-blur-md transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
          saved ? 'border-[var(--copper)] bg-[var(--copper)] text-[var(--bg)]' : 'border-[color-mix(in_srgb,var(--ink)_18%,transparent)] bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] text-[var(--ink)] hover:border-[var(--copper)]',
        )}
      >
        <Heart size={18} aria-hidden fill={saved ? 'currentColor' : 'none'} />
      </button>
    </article>
  )
}

/** A filter-bar button that opens a panel under it. */
function Pop({ id, label, value, active, open, setOpen, children, align = 'left', width = 'w-[min(92vw,420px)]' }) {
  const ref = useRef(null)
  const close = useCallback(() => setOpen(''), [setOpen])
  useDismiss(open === id, close, ref)
  return (
    <div className="relative" ref={ref}>
      <button type="button" aria-expanded={open === id} aria-controls={`rw-pi-${id}`} onClick={() => setOpen(open === id ? '' : id)} className={cx(tw.ctl, active || open === id ? tw.ctlOn : tw.ctlOff)}>
        {label}
        {value && <span className="text-[var(--copper)]">{value}</span>}
        <ChevronDown size={16} aria-hidden className={cx('opacity-70 transition-transform duration-200', open === id && 'rotate-180')} />
      </button>
      {open === id && (
        <div id={`rw-pi-${id}`} className={cx('rw-pi-pop-in absolute top-[calc(100%+10px)] z-40 grid gap-5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,.7)]', width, align === 'right' ? 'right-0' : 'left-0')}>
          {children}
        </div>
      )}
    </div>
  )
}

function ChoiceGroup({ label, options, value, onPick }) {
  return (
    <fieldset className="m-0 grid gap-3 border-0 p-0">
      <legend className={cx(tw.eyebrow, 'mb-3 p-0')}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, l, n]) => (
          <button
            key={v || 'any'}
            type="button"
            aria-pressed={value === v}
            onClick={() => onPick(value === v ? '' : v)}
            className={cx('inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 font-poppins text-[13px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)] cursor-pointer',
              value === v ? 'border-[var(--copper)] bg-[color-mix(in_srgb,var(--copper)_16%,transparent)] text-[var(--ink)]' : 'border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[color-mix(in_srgb,var(--copper)_60%,var(--line))]')}
          >
            {l}{n != null && <span className="text-[var(--copper)]">{n}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function ProjectsIndex() {
  const { all, loading } = useAreaProjects(CITY)
  const f = useAreaFilters(all, CITY)
  const shortlist = useShortlist()
  const [open, setOpen] = useState('')
  const [sheet, setSheet] = useState(false)
  const [sort, setSort] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [shown, setShown] = useState(PAGE)
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  /* Phones, Save-Data and reduced motion get the still poster; the video is for wider screens only. */
  const [showVideo] = useState(() => typeof window !== 'undefined' && !stillMotion()
    && window.matchMedia?.('(min-width: 768px)').matches && !navigator.connection?.saveData)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  const toggleVideo = () => {
    const v = videoRef.current
    if (!v) return
    const next = !pausedRef.current
    pausedRef.current = next
    setPaused(next)
    if (next) v.pause(); else v.play().catch(() => {})
  }
  /* Pause while the hero is off screen; resume on return unless the visitor paused it. */
  useEffect(() => {
    const v = videoRef.current
    if (!showVideo || !v || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!pausedRef.current) v.play().catch(() => {})
    }, { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [showVideo])
  const wa = whatsappHref('Hi, I am looking at your projects in Hyderabad and would like a shortlist.')

  const stats = useMemo(() => ({
    total: all.length,
    villas: all.filter((p) => p.type === 'Villas').length,
    apartments: all.filter((p) => p.type === 'Apartments').length,
  }), [all])

  const typed = useMemo(() => (f.filters.type ? all.filter((p) => p.type === f.filters.type) : all), [all, f.filters.type])
  const areaOpts = useMemo(() => CITY.zones.parts.map((z) => [z.id, z.label, typed.filter((p) => p.zone === z.id).length]).filter((o) => o[2] > 0), [typed])

  const results = useMemo(() => {
    let list = onlySaved ? f.filtered.filter((p) => shortlist.has(p.slug)) : f.filtered
    if (sort === 'name') list = [...list].sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'size') list = [...list].sort((a, b) => maxSqft(b) - maxSqft(a))
    if (sort === 'possession') {
      const key = (p) => (p.ready ? 0 : p.possession ? p.possession.year * 12 + p.possession.month : 1e9)
      list = [...list].sort((a, b) => key(a) - key(b))
    }
    return list
  }, [f.filtered, sort, onlySaved, shortlist])

  const withPhoto = useMemo(() => results.filter((p) => p.image), [results])
  const noPhoto = useMemo(() => results.filter((p) => !p.image), [results])
  const featured = useMemo(() => all.filter((p) => p.image).slice(0, 5), [all])

  /* New filters start the list from the top again. */
  const filterKey = JSON.stringify([f.filters, sort, onlySaved])
  useEffect(() => { setShown(PAGE) }, [filterKey])
  const gridRef = useReveal([withPhoto, shown, loading])

  /* Chips for every filter that is on, each removable. */
  const chips = [
    f.filters.type && { k: 'type', l: f.filters.type },
    f.filters.location && { k: 'location', l: CITY.zones.parts.find((z) => z.id === f.filters.location)?.label },
    f.filters.bhk && { k: 'bhk', l: `${f.filters.bhk} BHK` },
    f.filters.status && { k: 'status', l: STATUSES.find((s) => s[0] === f.filters.status)?.[1] },
    f.filters.amenity && { k: 'amenity', l: AMENITY_GROUPS.find((g) => g.id === f.filters.amenity)?.label },
    f.filters.q && { k: 'q', l: `“${f.filters.q}”` },
  ].filter(Boolean)
  const moreCount = ['bhk', 'status', 'amenity'].filter((k) => f.filters[k]).length
  const clearAll = () => { f.clearFilters(); setOnlySaved(false); setSort('') }

  /* Hero entrance and count-up. */
  useLayoutEffect(() => {
    if (!heroRef.current || stillMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-in]', { y: 22, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 })
    }, heroRef)
    return () => ctx.revert()
  }, [])
  useEffect(() => {
    if (loading || !heroRef.current) return
    heroRef.current.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count)
      if (stillMotion()) { el.textContent = to; return }
      const o = { v: 0 }
      gsap.to(o, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v) } })
    })
  }, [loading])

  /* Lock page scroll while the phone filter sheet is open. */
  useEffect(() => {
    if (!sheet) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const key = (e) => { if (e.key === 'Escape') setSheet(false) }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key) }
  }, [sheet])

  const savedList = all.filter((p) => shortlist.has(p.slug))
  const shareSaved = whatsappHref(`Hi, I shortlisted these projects on your website: ${savedList.map((p) => p.title).join(', ')}. Please help me plan site visits.`)

  const jsonLd = useMemo(() => ([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Buy', item: `${SITE.url}/buy` },
        { '@type': 'ListItem', position: 3, name: 'All projects', item: `${SITE.url}${ROUTE}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    },
  ]), [])

  const filterFields = (
    <>
      <ChoiceGroup label="Bedrooms" options={BHKS.map((b) => [b, `${b} BHK`])} value={f.filters.bhk} onPick={(v) => f.setFilter('bhk', v)} />
      <ChoiceGroup label="Status" options={STATUSES} value={f.filters.status} onPick={(v) => f.setFilter('status', v)} />
      {f.amenityOptions.length > 0 && (
        <ChoiceGroup label="Amenities" options={f.amenityOptions.map((g) => [g.id, g.label])} value={f.filters.amenity} onPick={(v) => f.setFilter('amenity', v)} />
      )}
    </>
  )
  const segment = (extra = '') => (
    <div className={cx(tw.seg, extra)} role="radiogroup" aria-label="Villa or apartment">
      {TYPES.map(([v, l]) => (
        <button key={l} type="button" role="radio" aria-checked={f.filters.type === v} className={cx(tw.segBtn, f.filters.type === v ? tw.segOn : tw.segOff)} onClick={() => f.setFilter('type', v)}>{l}</button>
      ))}
    </div>
  )
  const searchBox = (placeholder, extra = '') => (
    <label className={cx('flex min-h-[48px] items-center gap-3 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] px-4 text-[var(--faded)] backdrop-blur-md transition-colors focus-within:border-[var(--copper)]', extra)}>
      <Search size={18} aria-hidden className="shrink-0" />
      <span className="sr-only">Search projects</span>
      <input type="search" placeholder={placeholder} value={f.filters.q} onChange={(e) => f.setFilter('q', e.target.value)} className="min-h-[44px] w-full min-w-0 self-stretch border-0 bg-transparent font-poppins text-[14px] text-[var(--ink)] outline-none placeholder:text-[var(--faded)]" />
    </label>
  )

  return (
    <div className="rw-area rw-pi font-poppins">
      <Seo route={ROUTE} jsonLd={jsonLd} />
      <Header />

      <main>
        {/* Hero: image as canvas, text in the lower left, search and the villa or apartment choice built in */}
        <section ref={heroRef} className="relative isolate overflow-hidden">
          <div aria-hidden className="absolute inset-0 -z-10">
            {showVideo ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full max-w-none object-cover"
                src={HH_HERO_VIDEO}
                poster={HH_HERO_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img src={HH_HERO_POSTER} alt="" decoding="async" className="absolute inset-0 h-full w-full max-w-none object-cover" />
            )}
            <span className="absolute inset-0 bg-[linear-gradient(90deg,var(--bg)_0%,color-mix(in_srgb,var(--bg)_88%,transparent)_38%,color-mix(in_srgb,var(--bg)_30%,transparent)_75%,color-mix(in_srgb,var(--bg)_45%,transparent)_100%)]" />
            <span className="absolute inset-0 bg-[linear-gradient(0deg,var(--bg)_0%,transparent_40%)]" />
            <span className="absolute inset-0 bg-[color-mix(in_srgb,var(--bg)_62%,transparent)] md:hidden" />
          </div>

          {showVideo && (
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={paused ? 'Play background video' : 'Pause background video'}
              className={cx(tw.round, 'absolute right-5 top-3 z-10 bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] backdrop-blur-md sm:right-8 lg:right-10')}
            >
              {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            </button>
          )}

          <div className={cx(tw.wrap, 'flex flex-col pb-8 pt-3 md:pb-12')}>
            <nav aria-label="Breadcrumb" data-hero-in className="flex flex-wrap items-center gap-2 font-poppins text-[13px] text-[var(--faded)]">
              <Link to="/" className="inline-flex min-h-[44px] items-center text-[var(--faded)] no-underline hover:text-[var(--copper)]">Home</Link><span aria-hidden>›</span>
              <Link to="/buy" className="inline-flex min-h-[44px] items-center text-[var(--faded)] no-underline hover:text-[var(--copper)]">Buy</Link><span aria-hidden>›</span>
              <span aria-current="page" className="text-[var(--ink)]">All projects</span>
            </nav>

            <div className="max-w-[780px] pt-4 md:pt-9">
              <p data-hero-in className={cx(tw.eyebrow, 'flex items-center gap-4')}>
                <span aria-hidden className="h-px w-12 bg-[var(--copper)]" /> The RW Realty collection · Hyderabad
              </p>
              <h1 data-hero-in className="mt-4 font-jost text-[clamp(32px,5.2vw,72px)] font-light leading-[1.06] tracking-[-0.025em] text-[var(--ink)] md:mt-6">
                <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
                <span aria-hidden>Find a home that reflects your <span className="font-normal text-[var(--copper)]">aspirations.</span></span>
              </h1>
              <p data-hero-in className="mt-6 hidden max-w-[54ch] font-poppins text-[clamp(15px,1.25vw,17px)] leading-[1.7] text-[var(--faded)] md:block">
                Every luxury villa community and residential tower we represent in Hyderabad, with floor plans, RERA details and photos. Filter by home, area and status just below.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
              <dl data-hero-in className="m-0 grid grid-cols-4 gap-2 sm:flex sm:gap-0">
                {[[stats.total, 'Projects'], [stats.villas, 'Villas'], [stats.apartments, 'Apartments'], [Object.keys(AREAS).length, 'Area guides']].map(([v, l], k) => (
                  <div key={l} className={cx('flex flex-col-reverse gap-2 sm:px-8', k === 0 && 'sm:pl-0', k > 0 && 'sm:border-l sm:border-[color-mix(in_srgb,var(--copper)_40%,var(--line))]')}>
                    <dt className="font-poppins text-[12px] leading-tight text-[var(--faded)] sm:whitespace-nowrap sm:uppercase sm:tracking-[0.14em]">{l}</dt>
                    <dd data-count={loading ? undefined : v} className="m-0 font-jost text-[26px] font-light leading-none text-[var(--copper)] tabular-nums sm:text-[clamp(30px,3.2vw,42px)]">{loading ? '·' : v}</dd>
                  </div>
                ))}
              </dl>
              <div data-hero-in className="hidden w-full md:block lg:w-auto"><Featured items={featured} /></div>
            </div>
          </div>
        </section>

        {/* The collection */}
        <section id="projects" aria-label="All projects" className="scroll-mt-[var(--rw-header-h,76px)]">
          <div className="sticky top-[var(--rw-header-h,76px)] z-30 border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl">
            <div className={cx(tw.wrap, 'flex items-center gap-3 py-1.5 md:py-3')}>
              {segment('hidden md:inline-flex')}
              <span aria-hidden className="mx-1 hidden h-7 w-px bg-[var(--line)] md:block" />
              <div className="hidden md:block">
                <Pop id="area" width="w-[min(92vw,520px)]" label={<><MapPin size={16} aria-hidden /> Area</>} value={f.filters.location ? CITY.zones.parts.find((z) => z.id === f.filters.location)?.label : ''} active={!!f.filters.location} open={open} setOpen={setOpen}>
                  <ChoiceGroup label="Area" options={[['', 'All areas', typed.length], ...areaOpts]} value={f.filters.location} onPick={(v) => { f.setFilter('location', v); setOpen('') }} />
                </Pop>
              </div>
              <div className="hidden md:block">
                <Pop id="more" label={<><SlidersHorizontal size={16} aria-hidden /> Filters</>} value={moreCount ? String(moreCount) : ''} active={moreCount > 0} open={open} setOpen={setOpen}>
                  {filterFields}
                </Pop>
              </div>
              <button type="button" onClick={() => setSheet(true)} className={cx(tw.ctl, 'md:hidden', chips.length > 0 ? tw.ctlOn : tw.ctlOff)}>
                <SlidersHorizontal size={16} aria-hidden /> Filters{chips.length > 0 && <span className="text-[var(--copper)]">{chips.length}</span>}
              </button>
              <div className="ml-auto md:ml-0">
                <Pop id="sort" align="right" width="w-[240px]" label="Sort" value={sort ? SORTS.find((x) => x[0] === sort)?.[1] : ''} active={!!sort} open={open} setOpen={setOpen}>
                  <div className="grid gap-1" role="listbox" aria-label="Sort projects">
                    {SORTS.map(([v, l]) => (
                      <button key={l} type="button" role="option" aria-selected={sort === v} onClick={() => { setSort(v); setOpen('') }}
                        className={cx('min-h-[44px] rounded-xl border-0 px-3 text-left font-poppins text-[14px] transition-colors cursor-pointer', sort === v ? 'bg-[color-mix(in_srgb,var(--copper)_14%,transparent)] text-[var(--copper)]' : 'bg-transparent text-[var(--ink)] hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)]')}>
                        {l}
                      </button>
                    ))}
                  </div>
                </Pop>
              </div>
              {searchBox('Search projects', 'ml-auto hidden w-[260px] lg:flex')}
            </div>
          </div>

          <div className={tw.wrap}>
            <div className="flex min-h-[84px] flex-wrap items-center justify-between gap-4 py-6">
              <div className="flex flex-wrap items-center gap-2">
                {chips.map((c) => (
                  <button key={c.k} type="button" onClick={() => f.setFilter(c.k, '')} aria-label={`Remove filter ${c.l}`} className={cx(tw.chip, tw.chipOff)}>
                    {c.l} <X size={14} aria-hidden className="text-[var(--faded)]" />
                  </button>
                ))}
                {shortlist.saved.length > 0 && (
                  <button type="button" aria-pressed={onlySaved} onClick={() => setOnlySaved((v) => !v)} className={cx(tw.chip, onlySaved ? 'border-[var(--copper)] bg-[color-mix(in_srgb,var(--copper)_14%,transparent)]' : tw.chipOff)}>
                    <Heart size={14} aria-hidden className="text-[var(--copper)]" fill={onlySaved ? 'currentColor' : 'none'} /> Saved {shortlist.saved.length}
                  </button>
                )}
                {(chips.length > 0 || onlySaved) && <button type="button" onClick={clearAll} className={cx(tw.link, 'ml-1 min-h-[36px]')}>Clear all</button>}
              </div>
              <p role="status" aria-live="polite" className="m-0 font-poppins text-[14px] text-[var(--faded)]">
                {loading ? 'Loading projects' : plural(results.length, 'project', 'projects')}
              </p>
            </div>

            {loading ? (
              <div aria-hidden className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, k) => <div key={k} className="h-[470px] animate-pulse rounded-2xl border border-[var(--line)] bg-[var(--card)]" />)}
              </div>
            ) : results.length ? (
              <>
                {withPhoto.length > 0 && (
                  <>
                    <div ref={gridRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {withPhoto.slice(0, shown).map((p, n) => (
                        <ProjectCard key={p.slug} p={p} n={n} saved={shortlist.has(p.slug)} onSave={shortlist.toggle} />
                      ))}
                    </div>
                    <div className="mx-auto mt-12 flex max-w-[360px] flex-col items-center gap-4 text-center">
                      <p className="m-0 font-poppins text-[14px] text-[var(--faded)]">Showing {Math.min(shown, withPhoto.length)} of {withPhoto.length}</p>
                      <span aria-hidden className="block h-[2px] w-full overflow-hidden rounded-full bg-[var(--line)]">
                        <span className="block h-full rounded-full bg-[var(--copper)] transition-[width] duration-500" style={{ width: `${(Math.min(shown, withPhoto.length) / withPhoto.length) * 100}%` }} />
                      </span>
                      {shown < withPhoto.length && (
                        <button type="button" onClick={() => setShown((x) => x + PAGE)} className={tw.btnLine}>
                          Show {Math.min(PAGE, withPhoto.length - shown)} more
                        </button>
                      )}
                    </div>
                  </>
                )}
                {noPhoto.length > 0 && shown >= withPhoto.length && (
                  <div className="mt-24">
                    <Rule label={withPhoto.length ? 'More projects' : 'Projects'} />
                    <p className="mb-3 mt-4 font-poppins text-[14px] text-[var(--faded)]">Photos for these projects are on the way. Open any project for its details, or ask us for the brochure.</p>
                    <ul className="m-0 list-none border-t border-[var(--line)] p-0">
                      {noPhoto.map((p) => {
                        const area = areaOf(p)
                        return (
                          <li key={p.slug}>
                            <Link to={`/projects/${p.slug}`} className="group grid min-h-[64px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-[var(--line)] px-2 py-3 no-underline transition-colors hover:bg-[color-mix(in_srgb,var(--copper)_6%,transparent)] md:grid-cols-[1.4fr_1fr_1fr_auto] md:py-0">
                              <span className="font-poppins text-[16px] text-[var(--ink)]">{p.title}</span>
                              <span className={cx(tw.eyebrow, 'col-start-1 md:col-start-auto')}>{area ? area.name : p.location}</span>
                              <span className="col-start-1 font-poppins text-[14px] text-[var(--faded)] md:col-start-auto">{[p.type === 'Villas' ? 'Villa' : p.type === 'Apartments' ? 'Apartment' : '', formatBhk(p.bhk)].filter(Boolean).join(' · ')}</span>
                              <ArrowRight size={16} aria-hidden className="col-start-2 row-span-3 row-start-1 text-[var(--copper)] transition-transform group-hover:translate-x-1 md:col-start-auto md:row-span-1 md:row-start-auto" />
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--line)] px-6 py-14 text-center">
                <p className="m-0 font-jost text-[24px] font-light text-[var(--ink)]">{onlySaved ? 'No saved project matches these filters.' : 'No project matches all of these filters.'}</p>
                <p className="mt-2 font-poppins text-[14px] text-[var(--faded)]">Try one of these:</p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {f.filters.location && <button type="button" className={cx(tw.chip, tw.chipOff)} onClick={() => f.setFilter('location', '')}>Any area</button>}
                  {f.filters.bhk && <button type="button" className={cx(tw.chip, tw.chipOff)} onClick={() => f.setFilter('bhk', '')}>Any BHK</button>}
                  {f.filters.type && <button type="button" className={cx(tw.chip, tw.chipOff)} onClick={() => f.setFilter('type', '')}>Villas and apartments</button>}
                  {f.filters.q && <button type="button" className={cx(tw.chip, tw.chipOff)} onClick={() => f.setFilter('q', '')}>Clear the search</button>}
                  <button type="button" className={cx(tw.link, 'ml-1')} onClick={clearAll}>Clear all</button>
                </div>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 font-poppins text-[14px] text-[var(--copper)] no-underline hover:underline"><WhatsAppIcon /> Or tell us what you need on WhatsApp</a>
              </div>
            )}

            {savedList.length > 0 && (
              <aside aria-label="Your shortlist" className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-[color-mix(in_srgb,var(--copper)_45%,var(--line))] bg-[color-mix(in_srgb,var(--copper)_7%,var(--card))] p-6 sm:flex-row sm:items-center">
                <Heart size={20} aria-hidden className="shrink-0 text-[var(--copper)]" fill="currentColor" />
                <p className="m-0 flex-1 font-poppins text-[15px] text-[var(--ink)]"><strong className="font-medium">{plural(savedList.length, 'project', 'projects')} saved.</strong> Send your shortlist and we’ll plan the site visits.</p>
                <a href={shareSaved} target="_blank" rel="noopener noreferrer" className={tw.btnGold}>Send on WhatsApp</a>
              </aside>
            )}
          </div>
        </section>

        <section id="paths" className="pt-24 lg:pt-32">
          <div className={tw.wrap}>
            <Rule label="Browse another way" />
            <h2 className={tw.h2}>More ways we can help</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                ['Area guides', 'Commute, schools and every project, area by area.', '/areas'],
                ['Buying from abroad', 'How NRIs buy, step by step, with as few trips home as possible.', '/buy/nri-property-investment-hyderabad'],
                ['Selling or renting out?', 'List your property for free. We verify it and show it to serious buyers.', '/sell'],
              ].map(([h, d, to]) => (
                <Link key={to} to={to} className="group relative flex min-h-[150px] flex-col gap-2 rounded-2xl border border-[var(--line)] p-6 pr-14 no-underline transition-colors duration-300 hover:border-[color-mix(in_srgb,var(--copper)_60%,var(--line))] hover:bg-[color-mix(in_srgb,var(--copper)_6%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--copper)]">
                  <span className="font-jost text-[22px] font-normal text-[var(--ink)]">{h}</span>
                  <span className="font-poppins text-[14px] leading-relaxed text-[var(--faded)]">{d}</span>
                  <ArrowRight size={18} aria-hidden className="absolute right-6 top-7 text-[var(--copper)] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faqs" className="pt-24 lg:pt-32">
          <div className={cx(tw.wrap, 'grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16')}>
            <div>
              <Rule label="Questions buyers ask" />
              <h2 className={tw.h2}>About our projects</h2>
            </div>
            <div className="rw-area-faqs">
              {FAQS.map((q) => (
                <details key={q.q} className="rw-area-faq">
                  <summary>{q.q}</summary>
                  <p>{q.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-24 lg:mt-32"><ClosingCta area={CITY} wa={wa} /></div>
      </main>

      {/* Phone filter sheet */}
      {sheet && (
        <div role="dialog" aria-modal="true" aria-label="Filter projects" className="fixed inset-0 z-[90] flex items-end">
          <button type="button" aria-label="Close filters" onClick={() => setSheet(false)} className="absolute inset-0 border-0 bg-black/60 p-0 backdrop-blur-sm cursor-pointer" />
          <div className="rw-pi-sheet-in relative flex max-h-[88svh] w-full flex-col rounded-t-3xl border-t border-[var(--line)] bg-[var(--card)]">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
              <p className="m-0 font-jost text-[20px] text-[var(--ink)]">Filters</p>
              <button type="button" aria-label="Close filters" onClick={() => setSheet(false)} className={tw.round}><X size={18} /></button>
            </div>
            <div className="grid gap-7 overflow-y-auto px-5 py-6">
              {searchBox('Project, developer or area')}
              <ChoiceGroup label="Home" options={TYPES} value={f.filters.type} onPick={(v) => f.setFilter('type', v)} />
              <ChoiceGroup label="Area" options={areaOpts} value={f.filters.location} onPick={(v) => f.setFilter('location', v)} />
              {filterFields}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
              <button type="button" onClick={clearAll} className={tw.link}>Clear all</button>
              <button type="button" onClick={() => setSheet(false)} className={tw.btnGold}>Show {plural(results.length, 'project', 'projects')}</button>
            </div>
          </div>
        </div>
      )}

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
