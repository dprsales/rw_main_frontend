import { useEffect } from 'react'
import { gsap } from 'gsap'
import { onceInView } from './useInView'

/** Hero clip, counters, and section rises. Skipped when reduced motion is on. */
export function useHappeningHyderabadMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const waiting = []
        const playInView = (tween, trigger, at) => waiting.push(onceInView(trigger, () => tween.play(), at))

        gsap.fromTo(
          q('.rw-hh-hero-line'),
          { yPercent: 110 },
          { yPercent: 0, duration: 1.05, stagger: 0.1, ease: 'power4.out', delay: 0.06 },
        )

        const stats = q('.rw-hh-stats')[0]
        if (stats) {
          playInView(gsap.fromTo(q('.rw-hh-stat'), { y: 20, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.06,
            ease: 'power3.out',
            paused: true,
          }), stats, 88)

          q('.rw-hh-stat-value').forEach((node, index) => {
            const amount = Number(node.dataset.amount || 0)
            const decimals = Number(node.dataset.decimals || 0)
            const suffix = node.dataset.suffix || ''
            const counter = { value: 0 }
            playInView(gsap.to(counter, {
              value: amount,
              duration: 1.7,
              delay: 0.08 * index,
              ease: 'power2.out',
              paused: true,
              onUpdate: () => {
                const next = decimals
                  ? counter.value.toFixed(decimals)
                  : Math.round(counter.value).toLocaleString('en-IN')
                node.textContent = `${next}${suffix}`
              },
            }), stats, 88)
          })
        }

        ;[
          [q('.rw-hh-benefit'), '.rw-hh-benefit-grid'],
          [q('.rw-hh-story-card'), '.rw-hh-story-grid'],
          [q('.rw-hh-step'), '.rw-hh-step-row'],
        ].forEach(([nodes, triggerSel]) => {
          const trigger = q(triggerSel)[0]
          if (!trigger || !nodes.length) return
          playInView(gsap.fromTo(nodes, { y: 28, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: 'power3.out',
            paused: true,
          }), trigger, 84)
        })

        const form = q('.rw-hh-form-stage')[0]
        if (form) {
          playInView(gsap.fromTo(form, { y: 24, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power3.out',
            paused: true,
          }), form, 88)
        }
        return () => waiting.forEach((stop) => stop())
      })
    }, root)

    return () => ctx.revert()
  }, [rootRef])
}
