import lockup from '../assets/site/gold1.png'

/**
 * Full RW lockup (monogram over signature, brand gold) — the identity itself, never
 * flattened like partner logos. `size` is height in px; .rw-wordmark steps it down on
 * smaller screens. width/height attributes reserve the 461x357 box before the image
 * loads; CSS (`.rw-wordmark`) keeps it from shrinking, stretching or cropping.
 */
export default function Wordmark({ size = 72 }) {
  return (
    <img
      src={lockup}
      alt="Rajiv Williams"
      className="rw-wordmark"
      width={461}
      height={357}
      decoding="async"
      style={{ height: size, width: 'auto', display: 'block' }}
    />
  )
}
