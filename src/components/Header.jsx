import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CrawlableNav from './CrawlableNav'
import HiringBanner from './HiringBanner'
import OptionWheel from './OptionWheel'
import Wordmark from './Wordmark'
import FontSizeControl from './FontSizeControl'
import LangSwitch from './LangSwitch'
import AccountMenu from '../listings/components/AccountMenu'
import { formPathForRoute } from '../data/booking'
import { useLang } from '../i18n/LangProvider'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { mono } from '../theme'
import { ArrowRight, ChevronDown } from 'lucide-react'

/**
 * Header: Buy, Areas, Sell, Developers, About, Contact.
 * Areas is its own item. Nesting it under Buy hides how Hyderabad buyers actually search.
 */
const SITE_NAV = [
  { key: 'nav.home', label: 'Home', to: '/' },
  { key: 'nav.buy', label: 'Buy', to: '/buy' },
  { key: 'nav.areas', label: 'Areas', to: '/areas' },
  { key: 'nav.sell', label: 'Sell', to: '/sell' },
  { key: 'nav.developers', label: 'Developers', to: '/developers' },
  { key: 'nav.aboutMenu', label: 'About', to: '/about' },
  { key: 'nav.contact', label: 'Contact', to: '/contact' },
  { key: 'nav.bookCall', label: 'Book a strategy call', book: true },
]

const BUY_COLUMNS = [
  {
    headingKey: 'mega.buyCol',
    heading: 'Buy',
    hubTo: '/buy',
    hubKey: 'mega.viewBuy',
    items: [
      { key: 'nav.buyVillas', to: '/buy/luxury-villas-hyderabad' },
      { key: 'nav.buyApartments', to: '/buy/luxury-apartments-hyderabad' },
      { key: 'nav.buyPlots', to: '/buy/plots-hyderabad' },
      { key: 'nav.buyNewLaunch', to: '/buy/new-launch-projects-hyderabad' },
      { key: 'nav.buyNri', to: '/buy/nri-property-investment-hyderabad' },
      { key: 'nav.projectsHub', to: '/projects' },
    ],
  },
]

const AREA_COLUMNS = [
  {
    headingKey: 'mega.areasCol',
    heading: 'Areas',
    hubTo: '/areas',
    hubKey: 'mega.viewAreas',
    items: [
      { key: 'nav.areaKokapet', to: '/areas/kokapet' },
      { key: 'nav.areaFd', to: '/areas/financial-district-neopolis' },
      { key: 'nav.areaNarsingi', to: '/areas/narsingi' },
      { key: 'nav.areaGachibowli', to: '/areas/gachibowli' },
      { key: 'nav.areaTellapur', to: '/areas/tellapur' },
      { key: 'nav.areaKollur', to: '/areas/kollur' },
      { key: 'nav.areaJubilee', to: '/areas/jubilee-hills' },
      { key: 'nav.areaGandipet', to: '/areas/gandipet-mokila' },
    ],
  },
]

const SELL_COLUMNS = [
  {
    headingKey: 'nav.sell',
    heading: 'Sell',
    hubTo: '/sell',
    hubKey: 'mega.viewSell',
    items: [
      { key: 'mega.listProperty', to: '/listings' },
      { key: 'nav.sellResale', to: '/sell/resale-villas-apartments' },
      { key: 'nav.sellRent', to: '/sell/rent-lease' },
    ],
  },
]

const DEVELOPER_COLUMNS = [
  {
    headingKey: 'mega.workWithRw',
    heading: 'Work with RW',
    hubTo: '/developers',
    hubKey: 'mega.viewDev',
    items: [
      { key: 'nav.mandate', to: '/developers/sales-mandate' },
      { key: 'nav.brandConsulting', to: '/brandconsulting' },
      { key: 'nav.socialMedia', to: '/socialmedia' },
      { key: 'nav.devConsulting', to: '/developers/sales-consulting' },
      { key: 'nav.devTraining', to: '/developers/sales-training' },
    ],
  },
  {
    headingKey: 'mega.devMore',
    heading: 'More',
    items: [
      { key: 'nav.advisory', to: '/developers/investment-advisory' },
      { key: 'nav.happeningHyderabad', to: '/happeninghyderabad' },
      { key: 'nav.devCases', to: '/developers/case-studies' },
      { key: 'nav.partners', to: '/partner' },
    ],
  },
]

const ABOUT_COLUMNS = [
  {
    headingKey: 'mega.company',
    heading: 'Company',
    hubTo: '/about',
    hubKey: 'mega.viewAbout',
    items: [
      { key: 'nav.team', to: '/about/team' },
      { key: 'nav.reviews', to: '/reviews' },
      { key: 'nav.careers', to: '/careers' },
    ],
  },
  {
    headingKey: 'mega.read',
    heading: 'Read',
    items: [
      { key: 'nav.insights', to: '/insights' },
      { key: 'nav.notes', to: '/notes' },
      { key: 'nav.faqs', to: '/faqs' },
      { key: 'nav.gallery', to: '/gallery' },
      { key: 'nav.contentLibrary', to: '/content-library' },
    ],
  },
]

const TOP_MEGAS = [
  {
    id: 'buy',
    key: 'nav.buy',
    paths: ['/buy', '/projects'],
    columns: BUY_COLUMNS,
  },
  {
    id: 'areas',
    key: 'nav.areas',
    paths: ['/areas'],
    columns: AREA_COLUMNS,
  },
  {
    id: 'sell',
    key: 'nav.sell',
    paths: ['/sell', '/listings', '/list-property', '/realty/listings'],
    columns: SELL_COLUMNS,
  },
  {
    id: 'developers',
    key: 'nav.developers',
    paths: ['/developers', '/realty', '/consulting', '/coaching', '/brandconsulting', '/socialmedia', '/happeninghyderabad', '/investmentadvisory', '/partner', '/assessment'],
    columns: DEVELOPER_COLUMNS,
  },
  {
    id: 'about',
    key: 'nav.aboutMenu',
    paths: ['/about', '/reviews', '/gallery', '/insights', '/notes', '/articles', '/faqs', '/careers', '/content-library'],
    columns: ABOUT_COLUMNS,
  },
]

function collectMegaPaths(items) {
  return items.flatMap((item) => [
    item.to,
    ...(item.children ? collectMegaPaths(item.children) : []),
  ].filter(Boolean)).map((to) => String(to).split('#')[0])
}

function pathActive(pathname, to) {
  if (!to) return false
  const [path, hash] = String(to).split('#')
  if (hash) {
    return pathname === path && typeof window !== 'undefined' && window.location.hash === `#${hash}`
  }
  return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`))
}

function sectionActive(pathname, section) {
  const itemPaths = section.columns.flatMap((col) => collectMegaPaths(col.items))
  if (itemPaths.some((p) => pathActive(pathname, p))) return true
  return (section.paths || []).some((p) => pathActive(pathname, p))
}

function MegaLinkItem({ item, pathname, onClose, active = false }) {
  const { t } = useLang()
  return (
    <Link
      to={item.to}
      onClick={onClose}
      className={`rw-mega-item is-compact${pathActive(pathname, item.to) || active ? ' is-active' : ''}`}
    >
      <span className="rw-mega-text">
        <span className="rw-mega-title">{t(item.key)}</span>
      </span>
    </Link>
  )
}

/** Keep the panel caret under the open trigger. */
function useMegaCaret(triggerRef) {
  const shellRef = useRef(null)
  useEffect(() => {
    const shell = shellRef.current
    const trigger = triggerRef?.current
    if (!shell || !trigger) return undefined
    const sync = () => {
      shell.style.left = '0px'
      shell.style.right = 'auto'
      shell.style.transform = 'none'
      const sr = shell.getBoundingClientRect()
      const tr = trigger.getBoundingClientRect()
      if (!sr.width) return
      if (sr.right > window.innerWidth - 16) {
        shell.style.left = 'auto'
        shell.style.right = '0px'
      }
      const box = shell.getBoundingClientRect()
      const x = Math.min(Math.max(tr.left + tr.width / 2 - box.left, 18), box.width - 18)
      shell.style.setProperty('--rw-mega-caret-x', `${Math.round(x)}px`)
    }
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [triggerRef])
  return shellRef
}

function FlatMegaPanel({ id, columns, pathname, onClose, triggerRef }) {
  const { t } = useLang()
  const shellRef = useMegaCaret(triggerRef)
  const stackRef = useRef(null)

  useLayoutEffect(() => {
    const stack = stackRef.current
    if (!stack) return undefined
    const items = stack.querySelectorAll('.rw-mega-item')
    if (!items.length) return undefined
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        items,
        { opacity: 0.001, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'expo.out', overwrite: true },
      )
    })
    return () => mm.revert()
  }, [id])

  const wide = columns.length > 1

  return (
    <div id={id} ref={shellRef} className={`rw-mega rw-mega-learn rw-mega-sitemap${wide ? ' is-wide' : ''}`}>
      <div className={`rw-mega-panel is-learn${wide ? ' is-cols-2' : ' is-single'}`}>
        {columns.map((col) => (
          <div key={col.heading} className="rw-mega-col">
            <p className="rw-mega-col-label">{t(col.headingKey)}</p>
            <div ref={stackRef} className="rw-mega-stack">
              {col.items.map((item) => (
                <MegaLinkItem key={item.key || item.to} item={item} pathname={pathname} onClose={onClose} />
              ))}
            </div>
            {col.hubTo && (
              <Link to={col.hubTo} className="rw-mega-explore" onClick={onClose}>
                {t(col.hubKey)}
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Fine mouse only. Touch / pens stay click. */
function useFineHover() {
  const [fine, setFine] = useState(() => (
    typeof window !== 'undefined'
    && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ))
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return fine
}

/** Top bar: Buy, Areas, Sell, Developers, About, Contact. */
function DesktopNav({ pathname }) {
  const { t } = useLang()
  const fineHover = useFineHover()
  const [open, setOpen] = useState(null)
  const wrapRefs = useRef({})
  const triggerRefs = useRef({})
  const hoverOpenedRef = useRef(false)
  const closeTimerRef = useRef(null)
  const openTimerRef = useRef(null)
  const openRef = useRef(null)
  openRef.current = open

  useEffect(() => () => {
    clearTimeout(closeTimerRef.current)
    clearTimeout(openTimerRef.current)
  }, [])
  useEffect(() => { setOpen(null) }, [pathname])

  useEffect(() => {
    if (!open) return
    const wraps = Object.values(wrapRefs.current).filter(Boolean)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      const trigger = triggerRefs.current[open]
      if (wraps.some((el) => el.contains(document.activeElement))) trigger?.focus()
      setOpen(null)
    }
    const onDown = (e) => { if (!wraps.some((el) => el.contains(e.target))) setOpen(null) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const enter = (id) => {
    if (!fineHover) return
    clearTimeout(closeTimerRef.current)
    if (openRef.current === id) return
    clearTimeout(openTimerRef.current)
    const delay = openRef.current ? 140 : 280
    openTimerRef.current = setTimeout(() => {
      hoverOpenedRef.current = true
      setOpen(id)
    }, delay)
  }
  const leave = () => {
    if (!fineHover) return
    clearTimeout(openTimerRef.current)
    hoverOpenedRef.current = false
    closeTimerRef.current = setTimeout(() => setOpen(null), 220)
  }
  const toggle = (id) => {
    clearTimeout(openTimerRef.current)
    clearTimeout(closeTimerRef.current)
    if (hoverOpenedRef.current && openRef.current === id) {
      hoverOpenedRef.current = false
      return
    }
    hoverOpenedRef.current = false
    setOpen((was) => (was === id ? null : id))
  }
  const close = () => setOpen(null)
  const megaOpen = Boolean(open)
  const linkClass = (to) => {
    const current = pathActive(pathname, to)
    return `rw-dnav-link${current ? ' is-current' : ''}${current && !megaOpen ? ' is-active' : ''}`
  }
  const blurUnlessSibling = (e) => {
    const related = e.relatedTarget
    if (!related) return
    const wraps = Object.values(wrapRefs.current)
    if (!wraps.some((el) => el?.contains(related))) setOpen(null)
  }

  return (
    <nav className="rw-dnav" aria-label={t('ui.main')}>
      {TOP_MEGAS.map((section) => {
        const active = sectionActive(pathname, section)
        const isOpen = open === section.id
        return (
          <div
            key={section.id}
            ref={(el) => { wrapRefs.current[section.id] = el }}
            className={`rw-dnav-mega-wrap${isOpen ? ' is-open' : ''}`}
            onMouseEnter={() => enter(section.id)}
            onMouseLeave={leave}
            onBlur={blurUnlessSibling}
          >
            <button
              ref={(el) => { triggerRefs.current[section.id] = el }}
              type="button"
              className={`rw-dnav-link${active ? ' is-current' : ''}${isOpen || (active && !megaOpen) ? ' is-active' : ''}`}
              aria-expanded={isOpen}
              aria-controls={`rw-mega-${section.id}`}
              onClick={() => toggle(section.id)}
            >
              {t(section.key)} <ChevronDown className="rw-dnav-caret" size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            {isOpen && (
              <FlatMegaPanel
                id={`rw-mega-${section.id}`}
                columns={section.columns}
                pathname={pathname}
                onClose={close}
                triggerRef={{ current: triggerRefs.current[section.id] }}
              />
            )}
          </div>
        )
      })}

      <Link to="/contact" className={linkClass('/contact')}>{t('nav.contact')}</Link>
    </nav>
  )
}

/**
 * Font size and edge inset for the fullscreen wheel, sized against the viewport since the
 * wheel positions options from their rem-sized rows and can't take a clamp().
 */
function wheelMetrics() {
  if (typeof window === 'undefined') return { fontSize: 3.2, inset: 96 }
  const { innerWidth: w, innerHeight: h } = window
  if (w < 480) return { fontSize: 1.6, inset: 22 }
  if (w < 720) return { fontSize: 1.9, inset: 32 }
  if (h < 620) return { fontSize: 2.1, inset: 48 }
  if (w < 1100) return { fontSize: 2.6, inset: 64 }
  return { fontSize: 3.2, inset: 96 }
}

function MenuIcon({ open }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      {open
        ? <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></>
        : <><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h18" /></>}
    </svg>
  )
}

/** Wordmark + menu button; nav lives in the wheel menu (SITE_NAV).
 *  Header CTA is Book a strategy call (listings account only when logged in). */
export default function Header() {
  const { t } = useLang()
  const scrollToId = useSmoothScroll()
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)

  /* Publish the header's height as --rw-header-h so the hero can fill exactly the
     visible screen below it (100svh alone made the hero one header too tall). */
  useEffect(() => {
    const el = headerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--rw-header-h', `${el.offsetHeight}px`)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const goBookStrategy = () => {
    const target = formPathForRoute(pathname)
    if (target.includes('#')) {
      const [path, id] = target.split('#')
      if (!path || path === pathname) {
        scrollToId(id)
        return
      }
    }
    navigate(target, { state: { from: `${pathname}${search}` } })
  }

  /* A route change means the menu's job is done. */
  useEffect(() => { setOpen(false) }, [pathname])

  /* Don't let the page scroll behind the open menu. */
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  const jumpTo = (section) => {
    setOpen(false)
    // Wait for the menu to unmount before measuring the target's position.
    requestAnimationFrame(() => scrollToId(section))
  }

  /* Esc closes the wheel menu, as it should for any modal. */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Opens the wheel on the current page's option; wheel takes labels, index maps back to SITE_NAV.
  const currentIndex = Math.max(0, SITE_NAV.findIndex((item) => item.to === pathname || (item.to && item.to !== '/' && pathname.startsWith(`${item.to}/`))))

  const goTo = (item) => {
    if (!item) return
    if (item.section) { jumpTo(item.section); return }
    setOpen(false)
    if (item.book) goBookStrategy()
    else if (item.to) navigate(item.to)
    else if (item.href) window.location.href = item.href
  }

  // Re-measured on resize/rotate, not just at mount, so type stays sized to the viewport.
  const [wheel, setWheel] = useState(wheelMetrics)
  useEffect(() => {
    const onResize = () => setWheel(wheelMetrics())
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])

  return (
    // Sticky + solid fill live in global.css (.rw-header). Keep this element in normal
    // flow so heroes start below it; do not add header-height padding on page heroes.
    <header ref={headerRef} className="rw-header">
      <HiringBanner />
      <CrawlableNav />
      <div
        className="rw-pad"
        style={{
          maxWidth: 1320, margin: '0 auto', padding: 'clamp(10px,1.4vw,15px) 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
        }}
      >
        <Link to="/" className="rw-header-brand" aria-label="Rajiv Williams home">
          <Wordmark />
          <span className="rw-brand-name">{t('brand.legalName')}</span>
        </Link>

        {/* Desktop/laptop only (CSS hides it below 1100px, where the wheel menu takes over). */}
        <DesktopNav pathname={pathname} />

        <div className="rw-header-tools" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px,1.6vw,20px)' }}>
          <LangSwitch />
          {/* Whole-site text-size control (Small/default, Medium, Large). */}
          <FontSizeControl />

          <AccountMenu />

          {/* Tablet/phone: nav lives in the wheel menu behind this button. */}
          <button
            type="button"
            className="rw-menu-btn"
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            aria-expanded={open}
            aria-label={open ? t('ui.closeMenu') : t('ui.openMenu')}
            style={{
              display: 'none', alignItems: 'center', justifyContent: 'center',
              width: 40, height: 40, background: 'none', cursor: 'pointer',
              border: '1px solid var(--line)', borderRadius: 100, color: 'var(--ink)',
            }}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {/* Portalled past the header (backdrop-filter would clip fixed descendants) but into
          the theme shell, not <body>, so the overlay keeps the shell's palette var(--…) scope. */}
      {open && createPortal(
        <div className="rw-wheel-menu" role="dialog" aria-modal="true" aria-label={t('ui.nav')}>
          <button
            type="button"
            className="rw-wheel-close"
            onClick={() => setOpen(false)}
            aria-label={t('ui.closeMenu')}
          >
            <MenuIcon open />
          </button>

          <div className="rw-wheel-stage">
            <OptionWheel
              items={SITE_NAV.map((item) => t(item.key))}
              defaultSelected={currentIndex}
              onActivate={(index) => goTo(SITE_NAV[index])}
              textColor="rgba(242,239,233,0.28)"
              activeColor="#F2EFE9"
              side="left"
              fontSize={wheel.fontSize}
              spacing={1.35}
              curve={1}
              tilt={7}
              blur={1.6}
              fade={0.26}
              smoothing={190}
              inset={wheel.inset}
            />
          </div>

          <p className="rw-wheel-hint" style={{ fontFamily: mono }}>{t('ui.wheelHint')}</p>
        </div>,
        document.getElementById('rw-app-shell') || document.body,
      )}
    </header>
  )
}
