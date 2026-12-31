import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { useLang } from '../i18n/LangProvider'
import { container, sectionRule } from '../styles'
import { SALES_METHODS } from '../data/salesMethods'
import { startFlow } from './salesFlow'
import './service-scenes.css'

/** Where each step stands along the line, as a share of its length: [wide screens, phones]. */
const PLACES = [[.12, .1], [.32, .325], [.52, .55], [.72, .75], [.915, .93]]
const EVERY = 5
const FIRST = 3
const place = ([wide, phone]) => ({ '--at': wide, '--at-phone': phone })

/** Enquiries flow towards a booking. Tap the step where they get stuck and the method that opens it appears. */
export default function SalesMethods() {
  const { lang } = useLang()
  const words = SALES_METHODS[lang] ?? SALES_METHODS.en
  const every = words.items[EVERY]
  const [picked, setPicked] = useState(FIRST)
  const [open, setOpen] = useState(false)
  const canvas = useRef(null)
  const gates = useRef([])
  const flow = useRef(null)

  useEffect(() => {
    flow.current = startFlow(canvas.current, gates.current, { first: FIRST, onOpen: () => setOpen(true) })
    return () => flow.current.stop()
  }, [])

  const choose = (i) => {
    setPicked(i)
    setOpen(false)
    flow.current.pick(i)
  }

  return (
    <section id="sales-methods" className="rw-methods" style={sectionRule} aria-label={words.title.join('')}>
      <div className="rw-pad" style={{ ...container, padding: 'var(--rw-sy-lg) 40px' }}>
        <div className="rw-scene-head">
          <SectionHead title={words.title[0]} titleAccent={words.title[1]} titleWidth="17em" space="16px" />
          <p className="rw-scene-lead">
            {words.lead[0]}
            <button type="button" className={`rw-methods-every${picked === EVERY ? ' is-on' : ''}`} aria-pressed={picked === EVERY} onClick={() => choose(EVERY)}>{every.stage}</button>
            {words.lead[1]}
          </p>
        </div>

        <div className="rw-methods-flow">
          <div className="rw-methods-problems">
            {words.items.map((item, i) => (
              <p
                key={item.method} style={place(PLACES[i] ?? PLACES[0])}
                className={`rw-te-display${i > 1 && i < EVERY ? ' is-before' : ''}${i === picked ? ' is-on' : ''}`}
              >
                “{item.problem}”
              </p>
            ))}
          </div>
          <canvas ref={canvas} aria-hidden="true" />
          <div className="rw-methods-gates" role="group" aria-label={words.where}>
            {PLACES.map((at, i) => (
              <button
                key={at[0]} type="button" style={place(at)} aria-pressed={i === picked}
                ref={(el) => { gates.current[i] = el }}
                className={i === picked ? 'is-on' : undefined} onClick={() => choose(i)}
              >
                {words.items[i].stage}
              </button>
            ))}
            <span>{words.booking}</span>
          </div>
        </div>

        <div className="rw-methods-answer" aria-live="polite">
          {words.items.map((item, i) => (
            <article key={item.method} className={open && i === picked ? 'is-on' : undefined}>
              <div>
                <h3 className="rw-scene-name">{item.method}</h3>
                <p className="rw-methods-credit">{item.credit}</p>
              </div>
              <p className="rw-scene-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
