import { Link } from 'react-router-dom'
import ImageSlot from './ImageSlot'
import Reveal from './Reveal'
import plateWhiteboardImage from '../assets/site/plate-whiteboard.webp'
import plateDeskImage from '../assets/site/plate-desk.webp'
import plateReadingImage from '../assets/site/plate-reading.webp'
import SectionHead from './SectionHead'
import { container, headLink } from '../styles'

/**
 * Glimpses mosaic, shared by Home (teaser linking to portfolio) and Portfolio itself.
 * On Portfolio pass `linkTo={null}` and `showCta={false}` to avoid self-links.
 */
const GLIMPSES = [
  { tag: 'FIG 01', src: plateWhiteboardImage, alt: 'Rajiv running a session at the whiteboard', placeholder: 'Mentoring', caption: 'Training session', position: 'center 32%' },
  { tag: 'FIG 02', src: plateDeskImage, alt: 'Rajiv working at his desk', placeholder: 'At the desk', caption: 'Between calls', position: 'center 30%' },
  // Only vertical portrait in the set, so it takes a tall frame instead of a wide crop.
  { tag: 'FIG 03', src: plateReadingImage, alt: 'Rajiv preparing before a session', placeholder: 'Preparation', caption: 'Before the room', position: 'center 30%' },
  /* No plate supplied yet - falls back to ImageSlot's designed placeholder. */
  { tag: 'FIG 04', alt: 'The Rajiv Williams team', placeholder: 'The team', caption: 'Hyderabad office', position: 'center 32%' },
]

export default function GlimpsesSection({ showCta = true, linkTo = '/about' }) {
  const frameStyle = { display: 'block', height: '100%', border: '1px solid var(--line)', overflow: 'hidden' }

  return (
    <section className="rw-pad" style={{ ...container, padding: 'var(--rw-sy) 40px' }}>
      <SectionHead
        eyebrow="GLIMPSES"
        space={30}
        title="Where the work "
        titleAccent="happens."
        aside={showCta && linkTo && (
          <Link to={linkTo} className="rw-nav-link" style={headLink}>
            VIEW FULL PORTFOLIO →
          </Link>
        )}
      />
      <div className="rw-glimpses">
        {GLIMPSES.map((g, i) => {
          const inner = <ImageSlot src={g.src} alt={g.alt} placeholder={g.placeholder} caption={g.caption} tag={g.tag} position={g.position} />
          return (
            <Reveal key={g.tag} delay={i * 80} className="rw-glimpse">
              {linkTo
                ? <Link to={linkTo} className="rw-figure" data-cursor="hot" style={frameStyle}>{inner}</Link>
                : <div className="rw-figure" style={frameStyle}>{inner}</div>}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
