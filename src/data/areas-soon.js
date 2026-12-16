/**
 * Hyderabad areas without a finished guide yet, kept only where a project we list or plan to list sits
 * (Banjara Hills and Fourth City stay because the sitemap names them). Each gets a card on /areas and a simple
 * coming soon page at its route (noindex until the guide ships). `near` lists finished area
 * pages close by. When an area gets projects, build it in data/areas.js and remove it here.
 */
export const AREA_SIDES = [
  { id: 'west', label: 'West and the IT corridor' },
  { id: 'central', label: 'Central Hyderabad' },
  { id: 'south', label: 'South and the airport side' },
  { id: 'north', label: 'North Hyderabad' },
  { id: 'east', label: 'East Hyderabad' },
]

const a = (slug, name, side, near = []) => ({ slug, name, side, near: near.map((s) => `/areas/${s}`), route: `/areas/${slug}` })

export const AREAS_SOON = [
  a('kondapur', 'Kondapur', 'west', ['gachibowli', 'jubilee-hills']),
  a('nallagandla', 'Nallagandla', 'west', ['tellapur', 'gachibowli']),
  a('kukatpally', 'Kukatpally', 'west'),
  a('moosapet', 'Moosapet', 'west', ['jubilee-hills', 'gachibowli']),
  a('miyapur', 'Miyapur & Nizampet', 'west', ['kollur']),
  a('bachupally', 'Bachupally', 'west', ['kollur']),
  a('bowrampet', 'Bowrampet', 'west', ['kollur']),
  a('patancheru', 'Patancheru', 'west', ['kollur']),
  a('banjara-hills', 'Banjara Hills', 'central', ['jubilee-hills', 'gachibowli']),
  a('somajiguda', 'Somajiguda', 'central', ['jubilee-hills']),
  a('mucherla-fourth-city', 'Mucherla / Fourth City', 'south', ['shamshabad', 'tukkuguda']),
  a('rajendranagar', 'Rajendranagar & Bandlaguda', 'south', ['narsingi', 'shamshabad']),
  a('turkayamjal', 'Turkayamjal', 'south', ['tukkuguda']),
  a('kompally', 'Kompally', 'north'),
  a('dundigal', 'Dundigal & Gagillapur', 'north'),
  a('medchal', 'Medchal', 'north'),
  a('kandlakoya', 'Kandlakoya', 'north'),
  a('gowdavelly', 'Gowdavelly', 'north'),
  a('pudur', 'Pudur & Munirabad', 'north'),
  a('yapral', 'Yapral', 'north'),
  a('uppal', 'Uppal', 'east'),
  a('nagole', 'Nagole', 'east'),
]

export const AREAS_SOON_BY_SLUG = Object.fromEntries(AREAS_SOON.map((x) => [x.slug, x]))
