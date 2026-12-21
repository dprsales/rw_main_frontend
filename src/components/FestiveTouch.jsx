import { useEffect, useMemo, useState } from 'react'
import './festive-touch.css'

/**
 * Seasonal header touch: a Santa cap on the RW logo, a few slow champagne-gold flakes
 * inside the header bar, and a one-line greeting under the brand name.
 *
 * On by itself from 20 December to 1 January (visitor's own clock), off the rest of
 * the year, so nobody has to remember to remove it. `?festive=1` / `?festive=0` force
 * it on or off for checking. Visitors who ask for reduced motion keep the cap and the
 * greeting but get no falling flakes.
 */
export const FESTIVE_GREETING = 'Merry Christmas'

export function isFestiveSeason(now = new Date()) {
  const m = now.getMonth() // 0 = Jan
  const d = now.getDate()
  return (m === 11 && d >= 20) || (m === 0 && d <= 1)
}

export function useFestive() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const force = new URLSearchParams(window.location.search).get('festive')
    if (force === '1') return setOn(true)
    if (force === '0') return setOn(false)
    setOn(isFestiveSeason())
  }, [])
  return on
}

/** Small tilted Santa cap drawn in SVG, sized from the logo box it sits on. */
export function SantaCap() {
  return (
    <svg className="rw-festive-cap" viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rwCapRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d23a2f" />
          <stop offset="1" stopColor="#8e1b16" />
        </linearGradient>
        <linearGradient id="rwCapFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#e6dccb" />
        </linearGradient>
      </defs>
      {/* cap body, drooping to the right */}
      <path d="M14 70 C 22 34, 52 10, 80 14 C 98 17, 108 30, 104 48 C 100 40, 92 34, 84 36 C 74 40, 70 56, 70 70 Z" fill="url(#rwCapRed)" />
      {/* soft fold highlight */}
      <path d="M30 62 C 38 38, 58 22, 78 22" stroke="#ffffff" strokeOpacity=".18" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* fur band */}
      <rect x="6" y="64" width="72" height="18" rx="9" fill="url(#rwCapFur)" />
      {/* pompom */}
      <circle cx="104" cy="52" r="11" fill="url(#rwCapFur)" />
    </svg>
  )
}

/**
 * Gold flakes drifting inside their parent box only (the parent must be positioned).
 * `fall` is how far a flake travels in px; `slow` stretches the timing for tall areas.
 */
export function Snowfall({ desktop = 26, phone = 10, fall = 140, slow = 1 }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    setCount(window.innerWidth < 768 ? phone : desktop)
  }, [desktop, phone])
  const flakes = useMemo(
    () => Array.from({ length: count }, (_, i) => {
      const r = (n) => {
        const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280
        return x - Math.floor(x)
      }
      return {
        left: `${(r(1) * 100).toFixed(2)}%`,
        size: (2 + r(2) * 3).toFixed(1),
        dur: ((7 + r(3) * 7) * slow).toFixed(1),
        delay: (-r(4) * 14 * slow).toFixed(1),
        drift: `${Math.round((r(5) - 0.5) * 40)}px`,
        opacity: (0.35 + r(6) * 0.45).toFixed(2),
      }
    }),
    [count],
  )
  if (!count) return null
  return (
    <div className="rw-festive-snow" aria-hidden="true" style={{ '--rw-fall': `${fall}px` }}>
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            '--rw-drift': f.drift,
          }}
        />
      ))}
    </div>
  )
}

/** The header's snow: short fall, quick. */
export function HeaderSnow() {
  return <Snowfall />
}

/** One hanging gold bauble: thin thread, cap, glossy sphere. */
function Bauble({ x, drop, size, tone, delay }) {
  const id = `rwB${x}`
  const cy = drop + size / 2 + 6
  return (
    <g className="rw-festive-bauble" style={{ transformOrigin: `${x}px 0px`, animationDelay: `${delay}s` }}>
      <line x1={x} y1="0" x2={x} y2={drop} stroke="#c39b53" strokeOpacity=".55" strokeWidth="1" />
      <rect x={x - 4} y={drop} width="8" height="7" rx="1.5" fill="#b08945" />
      <defs>
        <radialGradient id={id} cx="35%" cy="32%" r="70%">
          <stop offset="0" stopColor={tone[0]} />
          <stop offset=".55" stopColor={tone[1]} />
          <stop offset="1" stopColor={tone[2]} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={cy} r={size / 2} fill={`url(#${id})`} />
      <path d={`M${x - size / 2 + 3} ${cy} Q ${x} ${cy + size * 0.18} ${x + size / 2 - 3} ${cy}`} stroke="#fff3d6" strokeOpacity=".35" strokeWidth="1" fill="none" />
      <ellipse cx={x - size * 0.16} cy={cy - size * 0.18} rx={size * 0.1} ry={size * 0.06} fill="#fffaf0" fillOpacity=".7" transform={`rotate(-30 ${x - size * 0.16} ${cy - size * 0.18})`} />
    </g>
  )
}

const GOLD = ['#fbe9b7', '#d4a94f', '#7a5419']
const RED = ['#f08a7e', '#b3271c', '#5a0f0a']

/** A small cluster of baubles hanging from the footer's top edge, swaying gently. */
export function HangingBaubles() {
  return (
    <svg className="rw-festive-baubles" viewBox="0 0 200 110" aria-hidden="true" focusable="false">
      <Bauble x={22} drop={34} size={22} tone={GOLD} delay={0} />
      <Bauble x={64} drop={62} size={30} tone={RED} delay={-1.6} />
      <Bauble x={108} drop={22} size={20} tone={GOLD} delay={-0.8} />
      <Bauble x={150} drop={48} size={26} tone={GOLD} delay={-2.3} />
      <Bauble x={184} drop={14} size={16} tone={RED} delay={-1.1} />
    </svg>
  )
}

/** Snow plus baubles for the footer. */
export function FooterFestive() {
  return (
    <>
      <Snowfall desktop={40} phone={16} fall={900} slow={2.2} />
      <HangingBaubles />
    </>
  )
}
