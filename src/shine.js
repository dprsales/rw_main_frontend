import goldLight from './assets/site/gold-light.webp'

/* These two glows can only be redrawn by the processor. They move ten times a second, which looks the
   same on a soft glow, and only while they are on the screen. */
const GLOWS = new Set(['rw-cta-live', 'rw-chips-pulse'])
const lit = new Map()
let clock

function moveGlows() {
  for (const glows of lit.values()) {
    for (const glow of glows) {
      if (glow.playState !== 'idle') glow.currentTime = document.timeline.currentTime
    }
  }
}

function watchGlows(entries) {
  for (const { target, isIntersecting } of entries) {
    const glows = target.getAnimations().filter((glow) => GLOWS.has(glow.animationName))
    for (const glow of glows) glow.pause()
    if (isIntersecting) lit.set(target, glows)
    else lit.delete(target)
  }
  clearInterval(clock)
  if (lit.size) clock = setInterval(moveGlows, 100)
}

/**
 * The light that runs around every gold button. Each .rw-cta gets a one pixel ring with a small
 * picture of the light turning behind it, which the graphics chip does on its own. Redrawing the ring
 * in the processor kept a phone busy all the time, on every page. The still ring of .rw-cta::before
 * stays underneath, so a button without this light is only a button that stands still.
 */
export function startLights() {
  const ring = document.createElement('span')
  ring.className = 'rw-cta-light'
  ring.setAttribute('aria-hidden', 'true')
  ring.append(Object.assign(new Image(), { src: goldLight, alt: '' }))
  const light = (button) => {
    if (!button.querySelector(':scope > .rw-cta-light')) button.append(ring.cloneNode(true))
  }

  // Runs before the page is drawn, so a new button has its light from the first moment. It also gives
  // the light back when React replaces the words inside a button ("Send" to "Sending").
  new MutationObserver((changes) => {
    for (const { target, addedNodes } of changes) {
      if (target.classList.contains('rw-cta')) light(target)
      for (const node of addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue
        if (node.classList.contains('rw-cta')) light(node)
        node.querySelectorAll('.rw-cta').forEach(light)
      }
    }
  }).observe(document.body, { childList: true, subtree: true })

  const onScreen = new IntersectionObserver(watchGlows)
  document.addEventListener('animationstart', ({ target, animationName }) => {
    if (!GLOWS.has(animationName)) return
    onScreen.unobserve(target)
    onScreen.observe(target)
  })
}
