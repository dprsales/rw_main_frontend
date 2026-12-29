/** Shared by the enquiry form and the requirements pages. */
export const AREAS = [
  'Kokapet', 'Financial District & Neopolis', 'Narsingi', 'Gandipet & Mokila', 'Shankarpally',
  'Moinabad', 'Kollur', 'Tellapur', 'Manikonda & Puppalaguda', 'Gachibowli & Raidurg',
  'Kondapur & Madhapur', 'Jubilee Hills & Banjara Hills', 'Shamshabad', 'Tukkuguda', 'Kompally',
]
export const OTHER_AREA = 'Other area'

export const NEEDS = [
  { v: 'buy', label: 'Buy' },
  { v: 'rent', label: 'Rent' },
  { v: 'lease', label: 'Lease' },
  { v: 'develop', label: 'Develop' },
  { v: 'invest', label: 'Invest' },
  { v: 'other', label: 'Other' },
]

export const areaSlug = (name) => String(name).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** "3 days ago" in plain words. */
export function postedText(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (!(days >= 1)) return 'Posted today'
  return days === 1 ? 'Posted yesterday' : `Posted ${days} days ago`
}
