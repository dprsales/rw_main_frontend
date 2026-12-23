import { Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../../i18n/LangProvider'
import { formPathForRoute } from '../../data/booking'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useListingAuth } from '../AuthContext'

function initials(user) {
  const src = (user?.name || user?.email || '?').trim()
  const parts = src.split(/[\s@._-]+/).filter(Boolean)
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || '?'
}

/**
 * Header account control.
 * Logged out: Book a strategy call (Revamap Day 1). Listings stay in Services mega / footer.
 * Logged in: compact avatar menu for listings account.
 */
export default function AccountMenu() {
  const { t } = useLang()
  const { user, ready, logout } = useListingAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const scrollToId = useSmoothScroll()

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onClick = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const goBookStrategy = () => {
    const target = formPathForRoute(pathname)
    if (target.includes('#')) {
      const [path, id] = target.split('#')
      if (!path || path === pathname) {
        scrollToId(id)
        return
      }
    }
    navigate(target, { state: { from: `${pathname}${search}` } })
  }

  if (!ready) {
    return (
      <span className="rw-cta rw-header-login rw-header-login--icon" style={{ opacity: 0.35, pointerEvents: 'none' }} aria-hidden>
        <Phone className="rw-login-icon" strokeWidth={2.2} aria-hidden />
        <span className="rw-login-text">{t('cta.bookStrategy')}</span>
      </span>
    )
  }

  if (!user) {
    return (
      <button
        type="button"
        className="rw-cta rw-header-login rw-header-login--icon"
        onClick={goBookStrategy}
      >
        <Phone className="rw-login-icon" strokeWidth={2.2} aria-hidden />
        <span className="rw-login-text">{t('cta.bookStrategy')}</span>
      </button>
    )
  }

  return (
    <div ref={ref} style={{ position: 'relative', flexShrink: 0 }}>
      <button
        type="button"
        className="rw-header-account"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="rw-header-account-avatar">{initials(user)}</span>
        <span className="rw-header-account-name">{user.name || user.email.split('@')[0]}</span>
      </button>

      {open && (
        <div className="rw-header-account-menu" role="menu">
          <div className="rw-header-account-meta">
            <strong>{user.name || 'My account'}</strong>
            <span>{user.email}</span>
          </div>
          <Link role="menuitem" to="/listings/dashboard" onClick={() => setOpen(false)}>My listings</Link>
          <Link role="menuitem" to="/listings" onClick={() => setOpen(false)}>Buy, Sell, Rent</Link>
          <button
            type="button"
            role="menuitem"
            className="rw-header-account-logout"
            onClick={() => { logout(); setOpen(false); navigate('/listings') }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
