import { useEffect, useMemo, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import HappeningHyderabadBriefForm from '../components/HappeningHyderabadBriefForm'
import HhBeats from '../components/hh/HhBeats'
import HhClose from '../components/hh/HhClose'
import HhHero from '../components/hh/HhHero'
// Temporary: partnerships pricing is hidden.
// import HhPartner from '../components/hh/HhPartner'
import HhProcess from '../components/hh/HhProcess'
import HhStats from '../components/hh/HhStats'
import HhStories from '../components/hh/HhStories'
import HhTicker from '../components/hh/HhTicker'
import { HH_FORM } from '../data/happening-hyderabad-content'
import { FOOTER_LINKS } from '../theme'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import '../form/form.css'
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
  const pageRef = useRef(null)
  const { search } = useLocation()
  const utm = useMemo(() => syncUtmFromSearch(search), [search])
  useHappeningHyderabadFonts()

  const goForm = () => scrollToId('enquire')
  const goStories = () => scrollToId('stories')

  return (
    <>
      <Seo route="/happeninghyderabad" />
      <Header />
      <main ref={pageRef} className="rw-hh-page">
        <HhHero onFeature={goForm} onExplore={goStories} />
        <HhTicker />
        <HhStories />
        <HhBeats />
        <HhProcess />
        <HhStats />
        {/* Temporary: hide partnerships pricing.
        <HhPartner onEnquire={goForm} />
        */}
        <HhClose onFeature={goForm} />

        <section id="enquire" className="rw-hh-form-section rw-form">
          <div className="rw-hh-shell">
            <div className="rw-hh-form-wrap rw-hh-form-wrap--stepper rw-hh-form-stage">
              <h2 className="rw-hh-display">{HH_FORM.heading}</h2>
              <p className="rw-hh-form-note">{HH_FORM.note}</p>
              <HappeningHyderabadBriefForm utm={utm} />
            </div>
          </div>
        </section>
      </main>
      <Footer links={FOOTER_LINKS} />
    </>
  )
}