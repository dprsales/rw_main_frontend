import { useEffect } from 'react'
import { recordSiteVisit } from '../data/api'

const VISITOR_ID_KEY = 'rw_visitor_id'
const IGNORE_KEY = 'rw_ignore_visits'

/** Only the live public site is counted. Localhost, the test site and previews never are. */
const COUNTED_HOSTS = ['www.rajivwilliams.com', 'rajivwilliams.com']

/** Persisted in localStorage, not a cookie — survives across sessions/tabs so the
 * same person doesn't count as a new visitor tomorrow, but never leaves the browser
 * and carries no personal data. A private window, a different browser or a different
 * browser profile has its own storage and looks like a new visitor, same trade-off
 * every cookieless counter makes. That is why the admin calls it "unique browsers". */
function getVisitorId() {
  try {
    let id = localStorage.getItem(VISITOR_ID_KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(VISITOR_ID_KEY, id)
    }
    return id
  } catch {
    return null // Storage blocked (private mode, disabled cookies) — skip tracking rather than crash.
  }
}

/** Staff switch. Open any page with ?ignore-me=1 once to stop this browser profile being
 * counted; ?ignore-me=0 turns counting back on. Stored per browser profile, no login needed. */
function applyIgnoreSwitch() {
  try {
    const flag = new URLSearchParams(window.location.search).get('ignore-me')
    if (flag === '1') localStorage.setItem(IGNORE_KEY, '1')
    if (flag === '0') localStorage.removeItem(IGNORE_KEY)
    return localStorage.getItem(IGNORE_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Pings the backend once per app load (not per in-app route change — App.jsx mounts
 * this once at the top, above <Routes>). The backend keeps one row per browser per
 * India-time day, so a second ping the same day is a harmless no-op.
 */
export function useSiteVisitTracker() {
  useEffect(() => {
    if (applyIgnoreSwitch()) return
    if (!COUNTED_HOSTS.includes(window.location.hostname)) return
    const visitorId = getVisitorId()
    if (!visitorId) return
    recordSiteVisit({
      visitorId,
      host: window.location.hostname,
      path: window.location.pathname,
      referrer: document.referrer || '',
    }).catch(() => {
      // Tracking must never surface an error to the visitor.
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
