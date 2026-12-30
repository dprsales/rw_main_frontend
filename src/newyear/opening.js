/**
 * Runs the film: loads the scene, keeps picture and words on one GSAP clock, listens to
 * the visitor, and flies into the window they choose.
 */
import { gsap } from 'gsap'
import { BEAT } from './scene/show'
import { createTowerScene } from './scene/tower-scene'

/** Seconds the greeting stays before the website opens by itself. */
const LINGER = 7.5
const GREETED = BEAT.midnight + 1.5

export async function play({ el, markUrl, isGone, onLeave, onEnd }) {
  if (isGone()) return null
  const q = gsap.utils.selector(el)
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = Math.min(window.innerWidth, window.innerHeight) < 600

  const scene = await createTowerScene(q('.rw-ny-stage')[0], {
    markUrl, oldYear: 2026, newYear: 2027, pixels: small ? 1.35e6 : 3.2e6, onLost: onLeave,
  })
  if (isGone()) { scene.destroy(); return null }

  const { state } = scene
  const button = q('.rw-ny-enter')[0]
  const clock = q('.rw-ny-clock')[0]
  const [seconds] = q('.rw-ny-clock span')
  const [half] = q('.rw-ny-clock small')
  let closing = false
  let greeted = false

  /** The page behind rests while the film plays, so the device can give the film everything. */
  const page = document.getElementById('root')
  const rest = (on) => { if (page) page.style.visibility = on ? 'hidden' : '' }

  /* ------------------------------------------------------------- the story */

  const story = gsap.timeline({ paused: true })
  story
    .to(state, { time: 100, duration: 100, ease: 'none' }, 0)
    .to(state, { back: 1, duration: BEAT.pullBackFor, ease: 'power2.inOut' }, BEAT.pullBack)
    .to(state, { city: 1, duration: 1.5, ease: 'power1.inOut' }, 1.8)
    // the sign on the roof catches like a real one
    .fromTo(q('.rw-ny-shade'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1, ease: 'power1.inOut' }, BEAT.oldYear - 0.45)
    .to(state, { keyframes: { sign: [0, 0.7, 0.15, 0.9, 0.5, 1] }, duration: 0.55, ease: 'none' }, BEAT.midnight + 0.5)
    .fromTo(clock, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.1)
    .to(clock, { autoAlpha: 0, duration: 0.6 }, BEAT.midnight + 1.3)
    .fromTo(q('.rw-ny-thanks'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, BEAT.oldYear + 0.15)
    .to(q('.rw-ny-thanks'), { autoAlpha: 0, y: -12, duration: 0.35, ease: 'power2.in' }, BEAT.midnight - 0.25)
    .set(q('.rw-ny-greeting'), { autoAlpha: 1 }, BEAT.midnight + 0.35)
    .fromTo(q('.rw-ny-title > span > span'), { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.14 }, BEAT.midnight + 0.35)
    .fromTo(q('.rw-ny-line'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: 'power1.out' }, BEAT.midnight + 0.95)
    .fromTo(q('.rw-ny-go'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: 'power1.out' }, BEAT.midnight + 1.35)
    .to(q('.rw-ny-skip'), { autoAlpha: 0, duration: 0.4 }, BEAT.midnight + 1.35)

  const tellTime = () => {
    const left = Math.ceil(BEAT.midnight - state.time)
    const next = left > 0 ? `11:59:${60 - left}` : '12:00:00'
    if (clock.dataset.at === next) return
    clock.dataset.at = next
    clock.firstChild.data = next.slice(0, 6)
    seconds.textContent = next.slice(6)
    half.textContent = left > 0 ? 'pm' : 'am'
  }

  /* -------------------------------------------------------- into the website */

  const timer = gsap.fromTo(q('.rw-ny-enter i'), { scaleX: 0 }, {
    scaleX: 1, duration: LINGER, ease: 'none', paused: true, onComplete: () => enter(),
  })
  const resume = gsap.delayedCall(1.4, () => { if (!closing) timer.play() }).pause()

  function enter(win) {
    if (closing) return
    closing = true
    timer.pause()
    resume.pause()
    rest(false)
    if (calm) { onLeave(); return }
    scene.enter(win)
    el.classList.add('is-open')
    gsap.timeline({ onComplete: onEnd })
      .to(q('.rw-ny-ui, .rw-ny-shade'), { autoAlpha: 0, duration: 0.4, ease: 'power1.out' }, 0)
      .to(state, { dive: 1, duration: 2, ease: 'power3.inOut' }, 0)
      .to(state, { flood: 0.4, duration: 0.45, ease: 'power2.in' }, 0.92)
      .to(state, { flood: 0, duration: 0.5, ease: 'power2.out' }, 1.37)
      .to(state, { fade: 0, duration: 0.35, ease: 'power1.in' }, 1.75)
  }

  function skip() {
    if (closing) return
    closing = true
    timer.pause()
    resume.pause()
    rest(false)
    onLeave()
  }

  /* -------------------------------------------------------------- visitor */

  const stage = q('.rw-ny-stage')[0]
  let pressed = null

  const onMove = (event) => {
    if (closing) return
    scene.look((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2)
    if (state.time < BEAT.oldYear) return
    const win = event.target === scene.canvas ? scene.windowAt(event.clientX, event.clientY) : null
    stage.style.cursor = win && greeted ? 'pointer' : ''
    if (!win) return
    scene.light(win)
    if (greeted) {
      timer.pause()
      resume.restart(true)
    }
  }
  const onDown = (event) => {
    pressed = { x: event.clientX, y: event.clientY }
    onMove(event)
  }
  const onUp = (event) => {
    if (!pressed || !greeted) return
    const still = Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) < 12
    pressed = null
    // a tap on the sky or the lake counts too, so nobody is ever stuck
    if (still) enter(scene.windowAt(event.clientX, event.clientY))
  }
  const onEnter = () => enter()
  const onResize = () => { scene.resize(); if (calm) scene.render(0) }

  button.addEventListener('click', onEnter)
  window.addEventListener('resize', onResize)
  if (!calm) {
    el.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerdown', onDown)
  }
  stage.addEventListener('pointerup', onUp)

  /* ---------------------------------------------------------------- clock */

  const pace = []
  let spent = 0
  let before = 0
  let late = 0
  let steady = false

  /** Draws at a lower size when the device cannot keep up, but only while that helps. */
  const keepPace = (delta) => {
    if (steady || closing || state.time < BEAT.pullBack) return
    pace.push(delta)
    spent += delta
    if (pace.length < 18 && spent < 1200) return
    const typical = pace.sort((a, b) => a - b)[pace.length >> 1]
    pace.length = 0
    spent = 0
    late = typical < 24 ? 0 : late + 1
    // one slow moment is only the page loading behind; two in a row is the device
    if (late < 2) return
    late = 0
    const helped = !before || typical < before * 0.88
    before = typical
    if (helped && scene.ease()) return
    steady = true
    // a slideshow is worse than no film
    if (typical > 90) skip()
  }

  const tick = (_, delta) => {
    scene.render(Math.min(delta, 50) / 1000)
    tellTime()
    keepPace(delta)
  }

  if (calm) {
    // no movement: one still picture with the greeting, until the visitor goes on
    story.time(BEAT.midnight + 2.4, true)
    q('.rw-ny-clock')[0].style.display = 'none'
    greeted = true
    scene.render(0)
    button.focus({ preventScroll: true })
  } else {
    scene.render(0)
    story.call(() => {
      if (closing) return
      greeted = true
      rest(false)
      timer.play()
      button.focus({ preventScroll: true })
    }, null, GREETED)
    gsap.ticker.add(tick)
    rest(true)
    story.play()
  }
  el.classList.add('is-playing')

  return {
    skip,
    story,
    scene,
    stop() {
      rest(false)
      gsap.ticker.remove(tick)
      story.kill()
      timer.kill()
      resume.kill()
      gsap.killTweensOf(state)
      button.removeEventListener('click', onEnter)
      window.removeEventListener('resize', onResize)
      el.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerdown', onDown)
      stage.removeEventListener('pointerup', onUp)
      scene.destroy()
    },
  }
}
