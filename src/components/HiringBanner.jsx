import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { showHiringRail } from '../data/content'
import { useHiringCampaigns } from '../data/hiring'
import { careerRolePath } from '../data/jobs'
import { useLang } from '../i18n/LangProvider'
import { hireLineKey } from '../i18n/pages'
import { openHiringModal } from './HiringModal'

/** Scroll speed in pixels per second. The strip's length changes with the number of posters
 *  and their lines, so the time for one loop is worked out from its width, keeping the speed
 *  the same however many posters HR adds. */
const SCROLL_PX_PER_SEC = 70

/** Time-bound hiring rail. Both open roles scroll as one strip; each Apply
 *  jumps straight into that role’s careers form. Poster opens from the title. */
export default function HiringBanner() {
  const { t } = useLang()
  const { pathname } = useLocation()
  const { campaigns } = useHiringCampaigns()
  const onRail = showHiringRail(pathname)
  const trackRef = useRef(null)
  const moving = campaigns.length > 1

  useEffect(() => {
    const track = trackRef.current
    if (!track || !moving) return undefined
    const setSpeed = () => {
      // The list is drawn twice and the animation moves by half the width.
      const distance = track.scrollWidth / 2
      if (distance > 0) track.style.animationDuration = `${Math.max(12, distance / SCROLL_PX_PER_SEC)}s`
    }
    setSpeed()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(setSpeed)
    observer.observe(track)
    return () => observer.disconnect()
  }, [moving, campaigns, onRail])

  if (!onRail || !campaigns.length) return null

  const loop = campaigns.length > 1 ? [...campaigns, ...campaigns] : campaigns

  return (
    <div className="rw-hire-bar" role="region" aria-label={t('hire.urgent')}>
      <div className="rw-hire-bar-inner">
        <span className="rw-hire-tag">{t('hire.urgent')}</span>
        <div className="rw-hire-marquee" aria-live="off">
          <div ref={trackRef} className={`rw-hire-track${moving ? ' is-moving' : ''}`}>
            {loop.map((row, i) => (
              <div key={`${row.title}-${i}`} className="rw-hire-item">
                <button
                  type="button"
                  className="rw-hire-copy"
                  onClick={() => openHiringModal(row.title)}
                >
                  <strong>{row.title}</strong>
                  {row.location ? <span className="rw-hire-meta"> · {row.location}</span> : null}
                  {row.line ? (
                    <span className="rw-hire-line">
                      {' · '}{hireLineKey(row.title, row.line) ? t(hireLineKey(row.title, row.line)) : row.line}
                    </span>
                  ) : null}
                </button>
                <Link className="rw-hire-go" to={careerRolePath(row.title)}>
                  {t('hire.apply')}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
