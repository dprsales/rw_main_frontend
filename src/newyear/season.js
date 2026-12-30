/**
 * New Year 2027 opening: when it plays, and for whom.
 *
 * Home page only, once a day for each visitor, and it switches itself off after 10 January.
 * Preview any time with ?newyear=1, turn off with ?newyear=0.
 */
const FROM = new Date(2026, 11, 30)
const UNTIL = new Date(2027, 0, 11)
const KEY = 'rw-newyear-2027-seen'

let canvas = null

/** The canvas of the film, if it plays. */
export const filmCanvas = () => canvas

/** Needs a real graphics chip: drawn by the processor alone, the film would be a slideshow. */
function canRun() {
  try {
    const view = document.createElement('canvas')
    const gl = view.getContext('webgl2', {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true,
    })
    const ok = !!gl && !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))
    if (ok) canvas = view
    else gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return ok
  } catch {
    return false
  }
}

function seenToday() {
  try { return window.localStorage.getItem(KEY) === new Date().toDateString() } catch { return false }
}

function decide() {
  if (typeof window === 'undefined' || window.location.pathname !== '/') return false
  const asked = new URLSearchParams(window.location.search).get('newyear')
  if (asked === '1') return canRun()
  const now = new Date()
  if (asked === '0' || now < FROM || now >= UNTIL || seenToday()) return false
  if (navigator.connection?.saveData) return false
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return false
  return canRun()
}

let plays

/** Decided once per page load, so the loader and the opening always agree. */
export function newYearPlays() {
  if (plays === undefined) plays = decide()
  return plays
}

export function markNewYearSeen() {
  try { window.localStorage.setItem(KEY, new Date().toDateString()) } catch { /* storage blocked: it plays again next time */ }
}
