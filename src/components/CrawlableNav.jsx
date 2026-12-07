/**
 * Always-in-the-DOM nav mirroring the header menu: Header's <Link>s only exist inside the
 * wheel menu portal, so crawlers see no links until it's opened. This is additive,
 * visually hidden via the clip-rect pattern (not display/visibility, which Google discounts).
 */
import { Link } from 'react-router-dom'
import { SECONDARY_LINKS, SITE_MENU } from '../data/site-menu'
import { chrome } from '../i18n/chrome'

/* Same menu as the header (src/data/site-menu.js), plus live pages that are not in it.
 * Labels are English on purpose: this list is for crawlers, not people. */
const CRAWLABLE_LINKS = (() => {
  const seen = new Set()
  const out = []
  const add = (label, to) => {
    const path = String(to).split('#')[0]
    if (!path || seen.has(path)) return
    seen.add(path)
    out.push({ label, to: path })
  }
  for (const section of SITE_MENU) {
    if (section.to) add(chrome.en[section.key], section.to)
    if (section.hub) add(chrome.en[section.hub.key], section.hub.to)
    for (const item of section.items || []) add(chrome.en[item.key], item.to)
  }
  for (const link of SECONDARY_LINKS) add(link.label, link.to)
  return out
})()

const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

export default function CrawlableNav() {
  return (
    <nav aria-label="Site" style={visuallyHidden}>
      <ul>
        {CRAWLABLE_LINKS.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { CRAWLABLE_LINKS }
