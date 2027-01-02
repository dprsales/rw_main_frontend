import { useEffect, useRef, useState } from 'react'

/**
 * An animated drawing (Lottie). Its player and its file are heavy, so both are fetched only when the
 * drawing comes near the screen. Until then its box keeps the same place, and if fetching fails the
 * box stays empty. `load` is a function that imports the drawing's JSON file.
 */
export default function AnimatedDrawing({ load, className, style, ...rest }) {
  const box = useRef(null)
  const [drawing, setDrawing] = useState(null)

  useEffect(() => {
    let gone = false
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      near.disconnect()
      Promise.all([import('./LottiePlayer'), load()])
        .then(([player, file]) => { if (!gone) setDrawing({ Player: player.default, src: file.default }) })
        .catch(() => {})
    }, { rootMargin: '600px 0px' })
    near.observe(box.current)
    return () => { gone = true; near.disconnect() }
  }, [load])

  if (!drawing) return <span ref={box} className={className} style={{ display: 'block', ...style }} aria-hidden="true" />
  return <drawing.Player src={drawing.src} className={className} style={style} {...rest} aria-hidden />
}
