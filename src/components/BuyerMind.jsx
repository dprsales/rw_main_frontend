import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import { useLang } from '../i18n/LangProvider'
import { container, sectionRule } from '../styles'
import { BUYER_MIND } from '../data/buyerMind'
import './service-scenes.css'

/** How far the door stands open at each of the eight steps, in degrees. */
const ANGLES = [9, 17, 26, 37, 48, 60, 73, 87]

/** Width of the opening the door leaves at an angle, in the units of the drawing. The light on the floor follows it. */
function gap(deg) {
  const a = (deg * Math.PI) / 180
  return 102 - (244 * Math.cos(a) - 142) * (900 / (900 + 244 * Math.sin(a)))
}

const swing = (deg) => ({
  '--door': `${deg}deg`,
  '--open': (deg / 87).toFixed(3),
  '--light': (gap(deg) / gap(87)).toFixed(3),
})

/* The wall, the frame and the room are one still drawing. Only the door, the light and the
   dust move, each on its own layer, so nothing is drawn again while the door swings. */
function DoorScene() {
  return (
    <div className="rw-mind-scene" aria-hidden="true">
      <div className="rw-mind-floor" />
      <div className="rw-mind-set">
        <div className="rw-mind-wash" />
        <svg viewBox="0 46 1240 614">
          <defs>
            <clipPath id="rwm-opening"><rect x="176" y="100" width="244" height="460" /></clipPath>
            <linearGradient id="rwm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C5B45" /><stop offset=".5" stopColor="#DC9A58" /><stop offset="1" stopColor="#FFE3AE" /></linearGradient>
            <linearGradient id="rwm-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9834A" /><stop offset="1" stopColor="#E2B071" /></linearGradient>
            <linearGradient id="rwm-boards" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C48B4C" /><stop offset="1" stopColor="#8A5628" /></linearGradient>
            <linearGradient id="rwm-mould" gradientUnits="userSpaceOnUse" x1="470" y1="0" x2="1200" y2="0"><stop offset="0" stopColor="#FFD59A" stopOpacity=".62" /><stop offset=".45" stopColor="#E8C97A" stopOpacity=".2" /><stop offset="1" stopColor="#E8C97A" stopOpacity=".07" /></linearGradient>
            <linearGradient id="rwm-casing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#231A12" /><stop offset=".5" stopColor="#3B2B1B" /><stop offset="1" stopColor="#5A4025" /></linearGradient>
          </defs>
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
          </g>
          <path fill="url(#rwm-casing)" d="M160 560V84H436V560H420V100H176V560Z" />
          <path fill="none" stroke="#E8C97A" strokeOpacity=".5" d="M160 560V84H436V560" />
          <path fill="none" stroke="#000" strokeOpacity=".5" d="M176 560V100H420V560" />
        </svg>
        <div className="rw-mind-doorway">
          <div className="rw-mind-glare" />
          <div className="rw-mind-leaf"><i /><i /><b /></div>
        </div>
        <div className="rw-mind-jamb" />
        <svg className="rw-mind-spill" viewBox="0 540 960 190">
          <defs>
            <linearGradient id="rwm-spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB86" stopOpacity=".95" /><stop offset=".35" stopColor="#F4AE5E" stopOpacity=".45" /><stop offset="1" stopColor="#EFA24F" stopOpacity="0" /></linearGradient>
            <filter id="rwm-soft" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          <path d="M212 560H420L910 706H46Z" fill="url(#rwm-spill)" filter="url(#rwm-soft)" />
        </svg>
      </div>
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

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      const now = entries[entries.length - 1]
      // The dust drifts only while someone can see it.
      now.target.toggleAttribute('data-live', now.isIntersecting)
      if (now.intersectionRatio >= .3) setSeen(true)
    }, { threshold: [0, .3] })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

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

        <div className="rw-mind-stage" ref={stage} style={swing(seen ? ANGLES[step] : 0)}>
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
