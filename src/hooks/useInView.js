import { useEffect, useRef, useState } from 'react'

/** Fires once when the element crosses into the lower 94% of the viewport. */
export function useInView({ rootMargin = '0px 0px -6% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, { rootMargin })

    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return [ref, inView]
}

/** Runs `enter` once, when the top of `el` has come up to `at` percent of the screen height (or is
 *  already higher). Returns a function that stops waiting. */
export function onceInView(el, enter, at = 82) {
  const watch = new IntersectionObserver((entries) => {
    const { isIntersecting, boundingClientRect } = entries.at(-1)
    if (!isIntersecting && boundingClientRect.top > 0) return
    watch.disconnect()
    enter()
  }, { rootMargin: `0px 0px ${at - 100}% 0px` })
  watch.observe(el)
  return () => watch.disconnect()
}
