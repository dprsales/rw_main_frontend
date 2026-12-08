/**
 * Project feed for area pages. One live source: the projects API that already holds every
 * project with its locality string. Rows carry no villa or apartment tag, so the type comes
 * from two filtered calls (`propertyType=Villas`, `propertyType=Apartments`) matched by slug.
 * Never rejects: on failure it returns an empty list and the page shows a calm fallback.
 */
import { getProjectsByType } from './api'
import { fetchAllProjects, fetchProject, projectImage } from './projects'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** `date` is YYYYMMDD. Some rows are 0 or malformed (e.g. 2025212), so anything else is "unknown". */
export function parsePossession(value) {
  const s = String(value ?? '')
  if (!/^\d{8}$/.test(s)) return null
  const year = Number(s.slice(0, 4))
  const month = Number(s.slice(4, 6))
  if (year < 2000 || month < 1 || month > 12) return null
  return { year, month, label: `${MONTHS[month - 1]} ${year}` }
}

/** "Neopolis, Kokapet, " and " Kokapet " both come back from the API; tidy them for display. */
function cleanLocation(value) {
  return String(value || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .join(', ')
}

const readList = (res) => (Array.isArray(res) ? res : res?.projects) || []

export async function fetchProjectIndex() {
  const [rows, villas, apartments] = await Promise.all([
    fetchAllProjects(),
    getProjectsByType('Villas').then(readList).catch(() => []),
    getProjectsByType('Apartments').then(readList).catch(() => []),
  ])
  const villaSlugs = new Set(villas.map((p) => p.slug))
  const apartmentSlugs = new Set(apartments.map((p) => p.slug))

  return rows
    .filter((p) => p?.slug && p?.title)
    .map((p) => {
      const location = cleanLocation(p.location)
      const lower = location.toLowerCase()
      return {
        slug: p.slug,
        title: String(p.title).trim(),
        location,
        locationKey: lower,
        zone: lower.includes('neopolis') ? 'neopolis' : 'main',
        bhk: Array.isArray(p.bhk) ? p.bhk : [],
        sqft: Array.isArray(p.sqft) ? p.sqft : [],
        towers: p.towers || 0,
        rera: p.rera || '',
        image: '', // real photo is filled in later by attachPhotos(); never the transparent hero cutout
        type: villaSlugs.has(p.slug) ? 'Villas' : apartmentSlugs.has(p.slug) ? 'Apartments' : '',
        ready: Boolean(p.ocReceived),
        possession: parsePossession(p.date),
      }
    })
}

/** Projects whose locality text names any of the area's keywords. */
export function projectsInArea(index, keywords) {
  return index.filter((p) => keywords.some((k) => p.locationKey.includes(k)))
}

const num = (n) => Number(n).toLocaleString('en-IN')

export function formatBhk(bhk) {
  if (!bhk?.length) return ''
  const list = [...new Set(bhk)].sort((a, b) => a - b)
  return `${list.join(', ')} BHK`
}

export function formatSqft(sqft) {
  const [lo, hi] = sqft || []
  if (!lo) return ''
  return hi && hi !== lo ? `${num(lo)} to ${num(hi)} sq ft` : `${num(lo)} sq ft`
}

/**
 * A real exterior photo for the project, or '' when we cannot be sure. The detail record's
 * gallery lists exterior shots first and (for most projects) labels each one. Only the first
 * exterior shot is used, and only when its label says it shows the building, so a clubhouse,
 * interior or masterplan never ends up on a card as the project image.
 */
const EXTERIOR_LABEL = /tower|elevation|exterior|facade|aerial|residence|crown|villa|entrance|day|night/i
const photoCache = new Map()

function pickPhoto(detail) {
  const gallery = detail?.gallerysection || {}
  const first = gallery.exterior?.c0r0?.[0]
  const label = gallery.exteriorLabels?.[0]
  if (!first || !label || !EXTERIOR_LABEL.test(label)) return ''
  return projectImage(first) || ''
}

export function fetchProjectPhoto(slug) {
  if (!photoCache.has(slug)) {
    photoCache.set(slug, fetchProject(slug).then(pickPhoto).catch(() => ''))
  }
  return photoCache.get(slug)
}

/** Fetch photos for the given rows (5 at a time) and return a slug -> url map. */
export async function fetchPhotos(rows) {
  const out = {}
  const queue = [...rows]
  const worker = async () => {
    while (queue.length) {
      const row = queue.shift()
      const url = await fetchProjectPhoto(row.slug)
      if (url) out[row.slug] = url
    }
  }
  await Promise.all([worker(), worker(), worker(), worker(), worker()])
  return out
}
