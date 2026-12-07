import { useEffect, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import HappeningHyderabadBriefForm from '../components/HappeningHyderabadBriefForm'
import { HH_FORM } from '../data/happening-hyderabad-content'
import { FOOTER_LINKS } from '../theme'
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

export default function HappeningHyderabadForm() {
  const { search } = useLocation()
  const utm = useMemo(() => syncUtmFromSearch(search), [search])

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

  return (
    <>
      <Seo route="/happeninghyderabad/form" />
      <Header />
      <main className="rw-hh-page">
        <section className="rw-hh-form-section rw-form">
          <div className="rw-hh-shell">
            <div className="rw-hh-form-wrap rw-hh-form-wrap--stepper rw-hh-form-stage">
              <Link className="rw-hh-form-back" to="/happeninghyderabad">
                Back to Happening Hyderabad
              </Link>
              <p className="rw-hh-kicker">Happening Hyderabad</p>
              <h1 className="rw-hh-display">{HH_FORM.heading}</h1>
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
