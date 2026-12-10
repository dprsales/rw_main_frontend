import { useEffect, useSyncExternalStore } from 'react'
import { getHiringPosts } from './api'
import { HIRING_CAMPAIGNS } from './content'

/* Hiring posters for the careers pages (Urgent hiring strip, poster popup, role order).
   HR manages them in admin; the API returns only posts that are on and inside their dates.
   One request per visit, shared by every component. If the API cannot be reached, the
   fallback list in content.js is used, filtered by its own end dates. */

/** Today as YYYY-MM-DD in India, the same rule the API uses. */
function todayInIndia() {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

function activeFallback() {
  const today = todayInIndia()
  return HIRING_CAMPAIGNS.filter((row) => row?.title && (!row.until || row.until >= today))
}

function clean(rows) {
  return rows
    .filter((row) => row && typeof row.title === 'string' && row.title.trim())
    .map((row) => ({
      title: row.title.trim(),
      location: row.location || '',
      line: row.line || '',
      until: row.until || '',
      imageUrl: row.imageUrl || '',
    }))
}

let state = { ready: false, campaigns: [] }
let started = false
const listeners = new Set()

function setState(campaigns) {
  state = { ready: true, campaigns }
  listeners.forEach((fn) => fn())
}

function load() {
  if (started) return
  started = true
  getHiringPosts()
    .then((rows) => setState(clean(rows)))
    .catch(() => setState(activeFallback()))
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const getSnapshot = () => state

/** { ready, campaigns }. ready is false until the API has answered (or failed). */
export function useHiringCampaigns() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  useEffect(load, [])
  return snapshot
}
