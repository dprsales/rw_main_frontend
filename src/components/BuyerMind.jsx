import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { useLang } from '../i18n/LangProvider'
import { container, sectionRule } from '../styles'
import { BUYER_MIND } from '../data/buyerMind'
import './service-scenes.css'

/** How far the door stands open at each of the eight steps, in degrees. */
const ANGLES = [9, 17, 26, 37, 48, 60, 73, 87]

/* The door leaf is a flat board swung away from us and drawn in simple perspective. */
const DOOR = { x: 176, y: 100, w: 244, h: 460, eyeX: 318, eyeY: 330, eye: 900 }
const PANELS = [[.13, .06, .87, .53], [.18, .085, .82, .505], [.13, .62, .87, .94], [.18, .645, .82, .915]]

function point(u, v, a) {
  const s = DOOR.eye / (DOOR.eye + DOOR.w * u * Math.sin(a))
  return [
    DOOR.eyeX + (DOOR.x + DOOR.w * u * Math.cos(a) - DOOR.eyeX) * s,
    DOOR.eyeY + (DOOR.y + DOOR.h * v - DOOR.eyeY) * s,
  ]
}

const quad = (u0, v0, u1, v1, a) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
  .map(([u, v]) => point(u, v, a).map((n) => n.toFixed(1)).join()).join(' ')

function setLine(el, [x1, y1], [x2, y2]) {
  el.setAttribute('x1', x1); el.setAttribute('y1', y1)
  el.setAttribute('x2', x2); el.setAttribute('y2', y2)
}

function drawDoor(stage, deg) {
  const a = (deg * Math.PI) / 180
  const open = Math.min(1, deg / 87)
  const lit = deg > 1 ? 1 : 0
  const part = (name) => stage.querySelector(`[data-part="${name}"]`)

  part('leaf').setAttribute('points', quad(0, 0, 1, 1, a))
  stage.querySelectorAll('[data-part="panel"]').forEach((el, i) => el.setAttribute('points', quad(...PANELS[i], a)))
  const top = point(1, 0, a)
  const foot = point(1, 1, a)
  setLine(part('rim'), top, foot)
  setLine(part('rim-glow'), top, foot)
  const p = point(.935, .49, a)
  const q = point(.935, .63, a)
  setLine(part('pull'), p, q)
  setLine(part('pull-shade'), [p[0] + 3, p[1] + 3], [q[0] + 3, q[1] + 3])

  const gap = Math.min(420, foot[0])
  part('spill').setAttribute('points', `${gap},560 420,560 ${430 + 60 * lit + 420 * open},706 ${gap - 16 - 150 * open},706`)
  part('spill').style.opacity = lit * (.45 + .55 * open)
  part('wash').style.opacity = .12 * lit + .88 * open
  part('glare').style.opacity = 1 - .78 * open
  part('jamb').style.opacity = lit * (.5 + .5 * open)
  part('rim').style.opacity = lit
  part('rim-glow').style.opacity = lit
  stage.style.setProperty('--open', open.toFixed(3))
}

function DoorScene() {
  return (
    <div className="rw-mind-scene" aria-hidden="true">
      <div className="rw-mind-floor" />
      <svg viewBox="0 46 1240 614">
        <defs>
          <clipPath id="rwm-opening"><rect x="176" y="100" width="244" height="460" /></clipPath>
          <linearGradient id="rwm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C5B45" /><stop offset=".5" stopColor="#DC9A58" /><stop offset="1" stopColor="#FFE3AE" /></linearGradient>
          <linearGradient id="rwm-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9834A" /><stop offset="1" stopColor="#E2B071" /></linearGradient>
          <linearGradient id="rwm-boards" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C48B4C" /><stop offset="1" stopColor="#8A5628" /></linearGradient>
          <linearGradient id="rwm-leaf"><stop offset="0" stopColor="#17100A" /><stop offset=".75" stopColor="#2C1E13" /><stop offset="1" stopColor="#47301B" /></linearGradient>
          <linearGradient id="rwm-inset"><stop offset="0" stopColor="#120C08" /><stop offset="1" stopColor="#2A1C11" /></linearGradient>
          <radialGradient id="rwm-glare" gradientUnits="userSpaceOnUse" cx="372" cy="300" r="300"><stop offset="0" stopColor="#FFF3D6" /><stop offset=".45" stopColor="#FFD693" stopOpacity=".85" /><stop offset="1" stopColor="#E39A45" stopOpacity=".5" /></radialGradient>
          <radialGradient id="rwm-wash" gradientUnits="userSpaceOnUse" cx="430" cy="400" r="660"><stop offset="0" stopColor="#FFBE73" stopOpacity=".46" /><stop offset=".3" stopColor="#EFA24F" stopOpacity=".17" /><stop offset="1" stopColor="#EFA24F" stopOpacity="0" /></radialGradient>
          <linearGradient id="rwm-spill" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="700"><stop offset="0" stopColor="#FFCB86" stopOpacity=".95" /><stop offset=".35" stopColor="#F4AE5E" stopOpacity=".45" /><stop offset="1" stopColor="#EFA24F" stopOpacity="0" /></linearGradient>
          <linearGradient id="rwm-mould" gradientUnits="userSpaceOnUse" x1="470" y1="0" x2="1200" y2="0"><stop offset="0" stopColor="#FFD59A" stopOpacity=".62" /><stop offset=".45" stopColor="#E8C97A" stopOpacity=".2" /><stop offset="1" stopColor="#E8C97A" stopOpacity=".07" /></linearGradient>
          <linearGradient id="rwm-casing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#231A12" /><stop offset=".5" stopColor="#3B2B1B" /><stop offset="1" stopColor="#5A4025" /></linearGradient>
          <filter id="rwm-soft" x="-30%" y="-60%" width="160%" height="260%"><feGaussianBlur stdDeviation="7" /></filter>
          <filter id="rwm-rim" x="-900%" y="-10%" width="1900%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>

        <rect data-part="wash" x="-600" y="-160" width="2440" height="720" fill="url(#rwm-wash)" />
        <g className="rw-mind-mould" fill="none" stroke="url(#rwm-mould)" strokeWidth="1.2">
          <g className="rw-mind-mould-frame"><path d="M520 78H1200V500H520Z" /><path d="M530 88H1190V490H530Z" opacity=".55" /></g>
          <path d="M434 536H1840" opacity=".5" /><path d="M434 543H1840" opacity=".3" />
        </g>
        <path d="M-600 78H112V500H-600M-600 536H162M-600 543H162" fill="none" stroke="#F2EFE9" strokeOpacity=".05" strokeWidth="1.2" />

        <g clipPath="url(#rwm-opening)">
          <path fill="#8E6236" d="M176 100H420V170H176Z" />
          <path fill="url(#rwm-room)" d="M176 168H420V486H176Z" />
          <path fill="url(#rwm-boards)" d="M176 484H420V564H176Z" />
          <path stroke="#6E431D" strokeOpacity=".5" d="M250 484L214 562M290 484L276 562M330 484L336 562M370 484L398 562M410 484L460 562" />
          <path fill="url(#rwm-sky)" d="M262 206H402V468H262Z" />
          <path fill="#8A5B36" fillOpacity=".62" d="M262 468V392h16v-20h18v34h12v-58h8v-12h12v12h7v74h10v-46h20v22h12v-52h16v40h9v82z" />
          <path fill="#6C4325" fillOpacity=".72" d="M262 468v-34h22v-14h18v22h20v-34h14v26h24v-18h18v28h24v24z" />
          <path fill="none" stroke="#5B3A1F" strokeWidth="4" d="M262 206H402V468H262ZM332 206V468M262 292H402" />
          <path stroke="#4A2F18" strokeWidth="1.6" d="M240 100V186" /><path fill="#4A2F18" d="M225 201c1-10 7-15 15-15s14 5 15 15z" />
          <circle cx="240" cy="206" r="22" fill="#FFE9BC" fillOpacity=".5" /><circle cx="240" cy="204" r="4.5" fill="#FFF6DF" />
          <ellipse cx="338" cy="526" rx="86" ry="13" fill="#F0CD98" fillOpacity=".5" />
          <path stroke="#4A2F18" strokeWidth="3" d="M303 496V506M391 496V506" />
          <rect x="299" y="436" width="96" height="48" rx="10" fill="#7B4C27" /><rect x="304" y="466" width="86" height="24" rx="7" fill="#935F36" />
          <rect x="289" y="456" width="19" height="42" rx="8" fill="#6A401F" /><rect x="386" y="456" width="19" height="42" rx="8" fill="#6A401F" />
          <rect x="314" y="446" width="24" height="22" rx="5" fill="#D9A45C" transform="rotate(-9 326 457)" />
          <rect data-part="glare" x="176" y="100" width="244" height="460" fill="url(#rwm-glare)" />
          <polygon data-part="leaf" fill="url(#rwm-leaf)" />
          {PANELS.map((_, i) => (
            <polygon
              key={i} data-part="panel" fill={i % 2 ? 'none' : 'url(#rwm-inset)'}
              stroke="#C39B53" strokeOpacity={i % 2 ? .22 : .55} strokeWidth="1.1"
            />
          ))}
          <line data-part="rim-glow" stroke="#FFC774" strokeWidth="9" filter="url(#rwm-rim)" />
          <line data-part="rim" stroke="#FFE3B3" strokeWidth="1.8" />
          <line data-part="pull-shade" stroke="#000" strokeOpacity=".5" strokeWidth="7" strokeLinecap="round" />
          <line data-part="pull" stroke="#D9B469" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path fill="url(#rwm-casing)" d="M160 560V84H436V560H420V100H176V560Z" />
        <path fill="none" stroke="#E8C97A" strokeOpacity=".5" d="M160 560V84H436V560" />
        <path fill="none" stroke="#000" strokeOpacity=".5" d="M176 560V100H420V560" />
        <line data-part="jamb" x1="420.5" x2="420.5" y1="101" y2="560" stroke="#FFE0AC" strokeWidth="1.6" />
        <polygon data-part="spill" fill="url(#rwm-spill)" filter="url(#rwm-soft)" />
      </svg>
      <div className="rw-mind-dust">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>
    </div>
  )
}

/** Eight habits of a buyer's mind. Each one the reader opens swings the door a little further. */
export default function BuyerMind() {
  const { lang } = useLang()
  const words = BUYER_MIND[lang] ?? BUYER_MIND.en
  const count = words.items.length
  const [step, setStep] = useState(0)
  const [seen, setSeen] = useState(false)
  const stage = useRef(null)
  const tabs = useRef([])
  const angle = useRef(0)

  useEffect(() => {
    drawDoor(stage.current, angle.current)
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setSeen(true)
      io.disconnect()
    }, { threshold: .3 })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!seen) return undefined
    const from = angle.current
    const change = ANGLES[step] - from
    const ms = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1100
    let start
    let frame
    const swing = (now) => {
      start ??= now
      const k = Math.min(1, (now - start) / ms)
      angle.current = from + change * (k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2)
      drawDoor(stage.current, angle.current)
      if (k < 1) frame = requestAnimationFrame(swing)
    }
    frame = requestAnimationFrame(swing)
    return () => cancelAnimationFrame(frame)
  }, [seen, step])

  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!move) return
    e.preventDefault()
    const to = (step + move + count) % count
    setStep(to)
    tabs.current[to]?.focus()
  }

  return (
    <section id="buyer-mind" className="rw-mind" style={sectionRule} aria-label={words.title.join('')}>
      <div className="rw-pad" style={{ ...container, padding: 'var(--rw-sy-lg) 40px' }}>
        <div className="rw-scene-head">
          <SectionHead title={words.title[0]} titleAccent={words.title[1]} titleWidth="17em" space="16px" />
          <p className="rw-scene-lead">{words.lead}</p>
        </div>

        <div className="rw-mind-stage" ref={stage}>
          <DoorScene />
          <div className="rw-mind-frame">
            <div className="rw-mind-texts" aria-live="polite">
              {words.items.map((item, i) => (
                <article key={item.name} id={`rw-mind-${i}`} role="tabpanel" aria-labelledby={`rw-mind-tab-${i}`} className={i === step ? 'is-on' : undefined}>
                  <p className="rw-mind-when">{item.when}</p>
                  <p className="rw-mind-thought rw-te-display">“{item.thought}”</p>
                  <h3 className="rw-scene-name">{item.name}</h3>
                  <p className="rw-scene-text">{item.text}</p>
                </article>
              ))}
            </div>
            <button type="button" className="rw-mind-next" onClick={() => setStep((step + 1) % count)}>
              <span>{step < count - 1 ? `${words.next} ${words.items[step + 1].name}` : words.again}</span>
            </button>
          </div>
        </div>

        <div className="rw-mind-path" role="tablist" aria-label={words.list} onKeyDown={onKeyDown}>
          {words.items.map((item, i) => (
            <button
              key={item.name} type="button" role="tab" id={`rw-mind-tab-${i}`} aria-controls={`rw-mind-${i}`}
              ref={(el) => { tabs.current[i] = el }}
              aria-selected={i === step} tabIndex={i === step ? 0 : -1}
              className={i === step ? 'is-on' : i < step ? 'is-done' : undefined}
              onClick={() => setStep(i)}
            >
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
