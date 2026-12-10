/**
 * Card photo per project, picked by a person from scripts/card-photos/find_candidates.py
 * contact sheets. Used when the project gallery's first exterior shot is missing, unlabeled,
 * or not the building (pool, clubhouse, amenity). Only real building or community views,
 * landscape, at least 720 px wide, no cut-outs and no text-heavy brochure pages.
 * Only used when the project has no labeled exterior shot of its own, so cards that already
 * show a photo never change. Photos found online (scripts/card-photos/find_online.py) are
 * copied to our CDN first; no watermarked or text-covered images.
 */
export const CARD_PHOTOS = {
  'aparna-one': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1763961354339_ext1.avif',
  'bayleaf': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1766996276325_6.png',
  'cinq': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1765263577447_cinq1.webp',
  'eleganza': 'https://dprstorage.b-cdn.net/gallery/1789729648894-Eleganza_1.webp',
  'high9': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1785258189536_gal-3-1.jpg',
  'iris': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1765014203429_c9_7_11zon.webp',
  'issara-belmond': 'https://dprstorage.b-cdn.net/gallery/1793854750783-view09.jpg',
  'iwa': 'https://dprstorage.b-cdn.net/gallery/1794384012105-elev-a.jpg',
  'konak': 'https://dprstorage.b-cdn.net/gallery/1795602957213-official-gallery-1.webp',
  'megaleio': 'https://dprstorage.b-cdn.net/gallery/1796881377906-megaleio-card.jpg',
  'niche-by-vamsiram-homes': 'https://dprstorage.b-cdn.net/gallery/1796881381310-niche-by-vamsiram-homes-card.jpg',
  'northstar-allura': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1770285332765_allura-gallery-new-2.jpg',
  'palatium': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1763307319340_ext4.jpg',
  'sage': 'https://dprstorage.b-cdn.net/gallery/1796881382327-sage-card.jpg',
  'signature-one': 'https://dprstorage.b-cdn.net/gallery/1796881383832-signature-one-card.jpg',
  'skyline': 'https://dprstorage.b-cdn.net/dprstorage/aboutImages/1765525562896_s2.webp',
  'songs-of-the-sun': 'https://dprstorage.b-cdn.net/gallery/1796881385223-songs-of-the-sun-card.jpg',
  'sreenidhi-luxury-park': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1767610297687_ban2.jpg',
  'sylvanor-by-bluefin': 'https://dprstorage.b-cdn.net/gallery/1796881385374-sylvanor-by-bluefin-card.jpg',
  'the-imperia-residences': 'https://dprstorage.b-cdn.net/gallery/1790331729877-ChatGPT-Image-Sep-25-2026-03_42_01-PM-2.png',
  'tribhuja': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1779439523368_4.png',
  'twins': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1765365130382_twins-building-4.jpg',
  'vajra-west-city': 'https://dprstorage.b-cdn.net/gallery/1796881385663-vajra-west-city-card.jpg',
  'villaverde': 'https://dprstorage.b-cdn.net/dprstorage/gallery/1764673558767_02.webp',
  'western-marina': 'https://dprstorage.b-cdn.net/gallery/1794300042954-outside.webp',
}
