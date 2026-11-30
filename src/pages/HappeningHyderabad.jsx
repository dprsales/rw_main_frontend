import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import CtaButton from '../components/CtaButton'
import HappeningHyderabadBriefForm from '../components/HappeningHyderabadBriefForm'
import HappeningHyderabadTopStories from '../components/HappeningHyderabadTopStories'
import {
  HH_ATTRIBUTION,
  HH_CLOSING,
  HH_FEATURE_OPTIONS,
  HH_FORM,
  HH_HERO,
  HH_LINKEDIN_COMPANY,
  HH_STATS,
  HH_WAYS,
  HH_WHATSAPP,
} from '../data/happening-hyderabad-content'
import { FOOTER_LINKS, WHATSAPP } from '../theme'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import '../form/form.css'
import './happening-hyderabad.css'

const UTM_STORAGE_KEY = 'rw_hh_utm'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']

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

function MonogramCredit() {
  const [hideImg, setHideImg] = useState(false)

  return (
    <div className="rw-hh-credit">
      {!hideImg ? (
        <img
          src="/happeninghyderabad/rw-monogram.png"
          alt={HH_ATTRIBUTION.monogramAlt}
          width={28}
          height={28}
          loading="lazy"
          onError={() => setHideImg(true)}
        />
      ) : null}
      {HH_ATTRIBUTION.credit}
    </div>
  )
}

export default function HappeningHyderabad() {
  const scrollToId = useSmoothScroll()
  const { search } = useLocation()
  const utm = useMemo(() => syncUtmFromSearch(search), [search])

  return (
    <>
      <Seo route="/happeninghyderabad" />
      <Header />
      <main className="rw-hh-page rw-pad">
        <section className="rw-hh-hero">
          <div className="rw-hh-hero-inner">
            <div>
              <p className="rw-hh-eyebrow">{HH_HERO.eyebrow}</p>
              <h1 className="rw-hh-h1">{HH_HERO.heading}</h1>
              <p className="rw-hh-lede">{HH_HERO.subtext}</p>
              <div className="rw-hh-cta-row">
                <CtaButton type="button" onClick={() => scrollToId('enquire')}>
                  {HH_HERO.primaryCta}
                </CtaButton>
                <CtaButton
                  variant="outline"
                  href={HH_LINKEDIN_COMPANY}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {HH_HERO.secondaryCta}
                </CtaButton>
              </div>
            </div>
            <div className="rw-hh-hero-logo">
              <img
                className="rw-hh-logo"
                src="/happeninghyderabad/hh-logo.png"
                alt="Happening Hyderabad logo with Charminar line art"
                width={280}
                height={280}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="rw-hh-stats" aria-label="Happening Hyderabad reach">
          <div className="rw-hh-stats-grid">
            {Object.values(HH_STATS).map((stat) => (
              <div key={stat.label} className="rw-hh-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <HappeningHyderabadTopStories />

        <section className="rw-hh-section">
          <h2 className="rw-hh-section-title">{HH_WAYS.heading}</h2>
          <p className="rw-hh-section-lede">{HH_WAYS.lede}</p>
          <div className="rw-hh-ways">
            {HH_FEATURE_OPTIONS.map((card) => (
              <div key={card.title} className="rw-hh-way">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button type="button" className="rw-hh-way-cta" onClick={() => scrollToId('enquire')}>
                  {HH_WAYS.cardCta}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="enquire" className="rw-hh-section rw-form rw-hh-form-section">
          <div className="rw-hh-form-wrap rw-hh-form-wrap--stepper">
            <h2 className="rw-hh-section-title">{HH_FORM.heading}</h2>
            <p className="rw-hh-form-note">{HH_FORM.note}</p>
            <HappeningHyderabadBriefForm utm={utm} />
          </div>
        </section>

        <MonogramCredit />

        <section className="rw-hh-close">
          <h2 className="rw-hh-section-title">{HH_CLOSING.heading}</h2>
          <div className="rw-hh-close-actions">
            <CtaButton type="button" onClick={() => scrollToId('enquire')}>
              {HH_CLOSING.primaryCta}
            </CtaButton>
            <CtaButton
              variant="outline"
              href={HH_LINKEDIN_COMPANY}
              target="_blank"
              rel="noopener noreferrer"
            >
              {HH_CLOSING.linkedInCta}
            </CtaButton>
            <CtaButton variant="outline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              {HH_CLOSING.whatsappLabel}
            </CtaButton>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </>
  )
}