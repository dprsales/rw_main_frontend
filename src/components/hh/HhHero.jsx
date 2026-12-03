import { useEffect, useRef, useState } from 'react'
import { HH_HERO, HH_HERO_POSTER, HH_HERO_VIDEO } from '../../data/happening-hyderabad-content'

export default function HhHero({ onFeature, onExplore }) {
  const [wordIndex, setWordIndex] = useState(0)
  const videoRef = useRef(null)
  const word = HH_HERO.words[wordIndex % HH_HERO.words.length]

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((n) => n + 1)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    video.muted = true
    const play = video.play()
    if (play && typeof play.catch === 'function') play.catch(() => {})
    return undefined
  }, [])

  return (
    <>
      <section id="top" className="rw-hh-hero">
        <div className="rw-hh-hero-media" aria-hidden>
          <video
            ref={videoRef}
            src={HH_HERO_VIDEO}
            poster={HH_HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <span className="rw-hh-hero-shade" />
          <span className="rw-hh-hero-tint" />
          <span className="rw-hh-hero-fade" />
        </div>
        <div className="rw-hh-shell rw-hh-hero-copy">
          <div className="rw-hh-live rw-hh-up">
            <span className="rw-hh-live-dot" aria-hidden />
            {HH_HERO.live}
          </div>
          <h1 className="rw-hh-hero-title rw-hh-up rw-hh-up-2">
            <span className="rw-hh-hero-line">{HH_HERO.titleLead}</span>
            <span className="rw-hh-hero-line rw-hh-hero-line--2">
              {HH_HERO.titleMid}{' '}
              <span className="rw-hh-hero-accent">{HH_HERO.titleAccent}</span>
            </span>
          </h1>
          <p className="rw-hh-hero-sub rw-hh-up rw-hh-up-3">
            <span className="rw-hh-hero-sub-line">
              {HH_HERO.subBefore} <span className="rw-hh-word">{word}</span> {HH_HERO.subMid}
            </span>
            <span className="rw-hh-hero-sub-line">{HH_HERO.subAfter}</span>
          </p>
          <div className="rw-hh-hero-actions rw-hh-up rw-hh-up-4">
            <button type="button" className="rw-hh-btn rw-hh-btn--solid" onClick={onExplore}>
              {HH_HERO.primaryCta}
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button type="button" className="rw-hh-btn rw-hh-btn--ghost" onClick={onFeature}>
              {HH_HERO.secondaryCta}
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
