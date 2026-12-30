import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import markUrl from '../assets/site/rw-mark-gold.svg'
import { useLang } from '../i18n/LangProvider'
import { getReady, takeReady } from './scene/programs'
import { filmCanvas, markNewYearSeen, newYearPlays } from './season'
import { WORDS } from './words'
import './new-year.css'

/** If the scene has not arrived by then, the visitor goes straight to the website. */
const LOAD_LIMIT_MS = 7000

// Both begin at once, not after the page behind has been built.
const arriving = newYearPlays() ? import('./opening') : null
arriving?.catch(() => { /* handled where it is used */ })
getReady(filmCanvas())

/**
 * New Year 2027: the last five seconds of 2026 on a Hyderabad tower whose windows write
 * the year. At midnight 6 turns to 7, and any window is a way into the website.
 * This file is only the frame; the film itself loads separately (opening.js).
 */
export default function NewYearOpening() {
  const [on, setOn] = useState(newYearPlays)
  if (!on) return null
  return createPortal(<Opening onEnd={() => setOn(false)} />, document.body)
}

function Opening({ onEnd }) {
  const { lang } = useLang()
  const words = WORDS[lang] || WORDS.en
  const root = useRef(null)
  const end = useRef(onEnd)
  const film = useRef(null)

  useEffect(() => {
    const el = root.current
    const page = document.getElementById('root')
    const html = document.documentElement
    const overflow = html.style.overflow
    let gone = false

    markNewYearSeen()
    html.style.overflow = 'hidden'
    if (page) page.inert = true
    el.focus({ preventScroll: true })

    const leave = () => {
      if (gone) return
      gone = true
      window.clearTimeout(limit)
      // a film that never began gives the graphics chip back
      takeReady()?.canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
      el.classList.add('is-leaving')
      window.setTimeout(() => end.current(), 420)
    }
    const limit = window.setTimeout(leave, LOAD_LIMIT_MS)
    const waiting = window.setTimeout(() => el.classList.add('is-waiting'), 60)
    film.current = { skip: leave }

    arriving
      .then(({ play }) => play({ el, markUrl, isGone: () => gone, onLeave: leave, onEnd: () => { gone = true; end.current() } }))
      .then((started) => {
        window.clearTimeout(limit)
        window.clearTimeout(waiting)
        el.classList.remove('is-waiting')
        if (gone) started?.stop()
        else if (started) film.current = started
        else leave()
      })
      .catch(leave)

    return () => {
      gone = true
      window.clearTimeout(limit)
      window.clearTimeout(waiting)
      film.current?.stop?.()
      html.style.overflow = overflow
      if (page) page.inert = false
    }
  }, [])

  return (
    <div
      ref={root}
      className="rw-newyear"
      role="dialog"
      aria-modal="true"
      aria-label={words.label}
      tabIndex={-1}
      onKeyDown={(event) => {
        root.current.classList.add('has-keys')
        if (event.key === 'Escape') film.current?.skip()
      }}
    >
      <div className="rw-ny-stage" />
      <div className="rw-ny-shade" aria-hidden="true" />

      <div className="rw-ny-ui">
        <p className="rw-ny-clock" aria-hidden="true">11:59:<span>55</span> <small>pm</small></p>
        <button type="button" className="rw-ny-skip" onClick={() => film.current?.skip()}>{words.skip}</button>

        <div className="rw-ny-words">
          <p className="rw-ny-thanks">{words.thanks}</p>
          <div className="rw-ny-greeting">
            <h2 className="rw-ny-title">
              {words.title.map((part) => <span key={part}><span>{part} </span></span>)}
            </h2>
            <p className="rw-ny-line">
              {words.line.map((sentence) => <span key={sentence}>{sentence} </span>)}
            </p>
            <div className="rw-ny-go">
              <button type="button" className="rw-ny-enter">
                <i aria-hidden="true" />
                <span>{words.enter}</span>
              </button>
              <span className="rw-ny-hint">
                <span className="rw-ny-touch">{words.tap}</span>
                <span className="rw-ny-mouse">{words.click}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
