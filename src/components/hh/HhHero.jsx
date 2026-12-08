import { useEffect, useState } from 'react'
import { HH_HERO } from '../../data/happening-hyderabad-content'
import heroVideo from '../../assets/hh/hero-bg.mp4'
import heroPoster from '../../assets/hh/hero-poster.jpg'

export default function HhHero({ onFeature, onExplore }) {
  const lines = HH_HERO.rotating
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null)
  const current = lines[index % lines.length]
  // Reduced motion: show the still poster instead of a looping video.
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => {
      setIndex((n) => {
        setPrev(n)
        return n + 1
      })
    }, 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="rw-hh-hero">
      <div className="rw-hh-hero-media" aria-hidden>
        <video
          className="rw-hh-hero-video"
          src={heroVideo}
          poster={heroPoster}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
        />
        <span className="rw-hh-hero-glow" />
        <span className="rw-hh-hero-vignette" />
      </div>
      <div className="rw-hh-shell rw-hh-hero-copy">
        <div className="rw-hh-live rw-hh-up">
          <span className="rw-hh-live-dot" aria-hidden />
          {HH_HERO.pill}
        </div>
        <h1 className="rw-hh-hero-title rw-hh-up rw-hh-up-2">
          <span className="rw-hh-hero-lead">{HH_HERO.titleLead}</span>
          <span className="rw-hh-hero-rotate" aria-live="polite">
            {prev !== null ? (
              <span className="rw-hh-hero-gold rw-hh-hero-gold--out" aria-hidden>
                {lines[prev % lines.length]}
              </span>
            ) : null}
            <span key={index} className="rw-hh-hero-gold rw-hh-hero-gold--in">
              {current}
            </span>
          </span>
        </h1>
        <p className="rw-hh-hero-sub rw-hh-up rw-hh-up-3">
          <strong>{HH_HERO.brand}</strong> {HH_HERO.sub}
        </p>
        <div className="rw-hh-hero-actions rw-hh-up rw-hh-up-4">
          <button type="button" className="rw-hh-btn rw-hh-btn--solid" onClick={onFeature}>
            {HH_HERO.primaryCta}
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <button type="button" className="rw-hh-btn rw-hh-btn--ghost" onClick={onExplore}>
            {HH_HERO.secondaryCta}
          </button>
        </div>
        <ul className="rw-hh-hero-strip rw-hh-up rw-hh-up-5">
          {HH_HERO.strip.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
