import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import CtaButton from './CtaButton'
import { showHiringRail } from '../data/content'
import { useHiringCampaigns } from '../data/hiring'
import { careerRolePath } from '../data/jobs'

export const HIRE_OPEN = 'rw-open-hire'
const SLIDE_MS = 5000

export function openHiringModal(title) {
  window.dispatchEvent(new CustomEvent(HIRE_OPEN, { detail: { title } }))
}

function seenKey(campaigns) {
  return `rw-hire-seen-${campaigns.map((row) => row.until || row.title).join('|') || 'open'}`
}

function wasSeen(campaigns) {
  try { return window.sessionStorage.getItem(seenKey(campaigns)) === '1' } catch { return false }
}

function markSeen(campaigns) {
  try { window.sessionStorage.setItem(seenKey(campaigns), '1') } catch { /* private mode */ }
}

function loaderBlocking() {
  const el = document.querySelector('.rw-site-loader')
  return !!(el && !el.classList.contains('is-leaving'))
}

/** First-visit hiring poster. Close for the session; header rail can open it again. */
export default function HiringModal() {
  const { ready, campaigns } = useHiringCampaigns()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const row = campaigns[index] || campaigns[0]
  const href = row ? careerRolePath(row.title) : '/careers'

  const close = () => {
    if (campaigns.length) markSeen(campaigns)
    setOpen(false)
  }

  useEffect(() => {
    const onOpen = (event) => {
      const title = event?.detail?.title
      if (title) {
        const hit = campaigns.findIndex((item) => item.title === title)
        if (hit >= 0) setIndex(hit)
      }
      setPaused(false)
      setOpen(true)
    }
    window.addEventListener(HIRE_OPEN, onOpen)
    return () => window.removeEventListener(HIRE_OPEN, onOpen)
  }, [campaigns])

  useEffect(() => {
    // Wait for the API so a poster HR has switched off never flashes up.
    if (!ready || !campaigns.length || !showHiringRail(pathname)) return
    if (wasSeen(campaigns)) return

    let interval
    const failsafe = window.setTimeout(() => setOpen(true), 6500)
    const tryOpen = () => {
      if (loaderBlocking()) return
      window.clearTimeout(failsafe)
      window.clearInterval(interval)
      setOpen(true)
    }
    if (!loaderBlocking()) {
      const wait = 200
      const start = window.setTimeout(tryOpen, wait)
      return () => { window.clearTimeout(start); window.clearTimeout(failsafe) }
    }
    interval = window.setInterval(tryOpen, 200)
    return () => { window.clearInterval(interval); window.clearTimeout(failsafe) }
  }, [ready, campaigns, pathname])

  useEffect(() => {
    if (!open || paused || campaigns.length < 2) return
    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % campaigns.length)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [open, paused, campaigns.length])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!row || !open) return null

  const seeAllRoles = () => {
    close()
    // After the page can scroll again (the popup locks it while open).
    window.setTimeout(() => document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  const shell = document.getElementById('rw-app-shell') || document.body

  return createPortal(
    <div className="rw-hire-modal" role="dialog" aria-modal="true" aria-label="Urgent hiring">
      <button type="button" className="rw-hire-modal-back" aria-label="Close" onClick={close} />
      {/* Stop the slides while someone is about to tap, so the role cannot change under their finger. */}
      <div
        className="rw-hire-modal-card"
        onPointerEnter={() => setPaused(true)}
        onPointerDown={() => setPaused(true)}
        onFocus={() => setPaused(true)}
      >
        <button type="button" className="rw-hire-modal-x" onClick={close} aria-label="Close">×</button>
        <Link className="rw-hire-modal-poster" to={href} onClick={close}>
          {row.imageUrl ? (
            <img key={row.title} src={row.imageUrl} alt={`${row.title}, apply now`} />
          ) : (
            <span className="rw-hire-modal-text">
              <span className="rw-hire-modal-kicker">We are hiring</span>
              <strong>{row.title}</strong>
              {row.location ? <span>{row.location}</span> : null}
              {row.line ? <span>{row.line}</span> : null}
            </span>
          )}
        </Link>
        {campaigns.length > 1 && (
          <div className="rw-hire-modal-dots" role="group" aria-label="Hiring slides">
            {campaigns.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={`rw-hire-dot${i === index ? ' is-on' : ''}`}
                aria-label={`Show ${item.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => { setPaused(true); setIndex(i) }}
              />
            ))}
          </div>
        )}
        <div className="rw-hire-modal-actions">
          <CtaButton to={href} className="rw-cta" onClick={close}>Apply for {row.title}</CtaButton>
          <CtaButton type="button" variant="secondary" onClick={seeAllRoles}>See all open roles</CtaButton>
        </div>
      </div>
    </div>,
    shell,
  )
}
