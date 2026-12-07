import { useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import HhBeats from '../components/hh/HhBeats'
import HhClose from '../components/hh/HhClose'
import HhFaq from '../components/hh/HhFaq'
import HhFormats from '../components/hh/HhFormats'
import HhHero from '../components/hh/HhHero'
import HhMap from '../components/hh/HhMap'
import HhPartner from '../components/hh/HhPartner'
import HhProcess from '../components/hh/HhProcess'
import HhQuote from '../components/hh/HhQuote'
import HhStats from '../components/hh/HhStats'
import HhStories from '../components/hh/HhStories'
import HhTicker from '../components/hh/HhTicker'
import HhTopics from '../components/hh/HhTopics'
import { FOOTER_LINKS } from '../theme'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import './happening-hyderabad.css'

const UTM_STORAGE_KEY = 'rw_hh_utm'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
const HH_FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap'

function readStoredUtm() {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function syncUtmFromSearch(search) {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(search)
  const stored = readStoredUtm()
  const next = { ...stored }
  let changed = false
  UTM_KEYS.forEach((key) => {
    const value = params.get(key)
    if (value) {
      next[key] = value.slice(0, 120)
      changed = true
    }
  })
  if (changed) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* private mode */
    }
  }
  return next
}

function useHappeningHyderabadFonts() {
  useEffect(() => {
    if (document.getElementById('rw-hh-fonts')) return undefined
    const preGoogle = document.createElement('link')
    preGoogle.rel = 'preconnect'
    preGoogle.href = 'https://fonts.googleapis.com'
    const preGstatic = document.createElement('link')
    preGstatic.rel = 'preconnect'
    preGstatic.href = 'https://fonts.gstatic.com'
    preGstatic.crossOrigin = 'anonymous'
    const sheet = document.createElement('link')
    sheet.id = 'rw-hh-fonts'
    sheet.rel = 'stylesheet'
    sheet.href = HH_FONTS
    document.head.append(preGoogle, preGstatic, sheet)
    return undefined
  }, [])
}

export default function HappeningHyderabad() {
  const scrollToId = useSmoothScroll()
  const navigate = useNavigate()
  const pageRef = useRef(null)
  const { search } = useLocation()
  useMemo(() => syncUtmFromSearch(search), [search])
  useHappeningHyderabadFonts()

  const goForm = () => navigate({ pathname: '/happeninghyderabad/form', search })
  const goStories = () => scrollToId('stories')
  const goPartner = () => scrollToId('partner')
  const goContact = () => scrollToId('contact')

  return (
    <>
      <Seo route="/happeninghyderabad" />
      <Header />
      <main ref={pageRef} className="rw-hh-page">
        <HhHero onFeature={goPartner} onExplore={goStories} />
        <HhTicker />
        <HhStories />
        <HhTopics />
        <HhBeats />
        <HhMap />
        <HhFormats />
        <HhProcess />
        <HhStats />
        <HhQuote />
        <HhPartner onEnquire={goContact} />
        <HhFaq />
        <HhClose onFeature={goForm} />
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  )
}
