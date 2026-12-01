import { useEffect } from 'react'
import { gsap } from 'gsap'

function reducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

function bindZoom(el) {
  if (el.dataset.hhTilt === 'on') return () => {}
  el.dataset.hhTilt = 'on'
  const media = el.querySelector('.rw-hh-story-thumb img, .rw-hh-promo-media img')

  const onEnter = () => {
    if (media) gsap.to(media, { scale: 1.05, duration: 0.7, ease: 'power3.out', overwrite: true })
  }
  const onLeave = () => {
    if (media) gsap.to(media, { scale: 1, duration: 0.7, ease: 'power3.out', overwrite: true })
  }

  el.addEventListener('pointerenter', onEnter)
  el.addEventListener('pointerleave', onLeave)
  el.addEventListener('blur', onLeave)

  return () => {
    el.removeEventListener('pointerenter', onEnter)
    el.removeEventListener('pointerleave', onLeave)
    el.removeEventListener('blur', onLeave)
    delete el.dataset.hhTilt
  }
}

/** Subtle image zoom on story and promo frames. */
export function useHappeningHyderabadHover(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reducedMotion()) return undefined

    let cleanups = []
    const bindAll = () => {
      cleanups.forEach((fn) => fn())
      cleanups = Array.from(root.querySelectorAll('.rw-hh-story-card, .rw-hh-promo-media')).map(bindZoom)
}
