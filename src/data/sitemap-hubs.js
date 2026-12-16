/**
 * Sitemap hub and coming-soon routes. Shared by SitemapHub.jsx (render) and the
 * build-time SEO prerender (vite.config.js), so keep this file free of JSX.
 */
import { AREAS_SOON } from './areas-soon.js'

export const HUBS = {
  '/buy': {
    title: 'Buy property in Hyderabad',
    lede: 'Luxury villas, apartments, plots, new launches, and NRI buying support.',
    links: [
      { to: '/buy/luxury-villas-hyderabad', label: 'Luxury villas' },
      { to: '/buy/luxury-apartments-hyderabad', label: 'Luxury apartments' },
      { to: '/buy/plots-hyderabad', label: 'Plots and farm land' },
      { to: '/buy/new-launch-projects-hyderabad', label: 'New launch projects' },
      { to: '/buy/nri-property-investment-hyderabad', label: 'NRI investment' },
      { to: '/projects', label: 'All projects' },
    ],
  },
  '/areas': {
    title: 'Hyderabad areas',
    lede: 'Micro-market guides for the corridors we cover most often.',
    links: [
      { to: '/areas/kokapet', label: 'Kokapet' },
      { to: '/areas/financial-district-neopolis', label: 'Financial District & Neopolis' },
      { to: '/areas/narsingi', label: 'Narsingi' },
      { to: '/areas/gachibowli', label: 'Gachibowli' },
      { to: '/areas/tellapur', label: 'Tellapur' },
      { to: '/areas/kollur', label: 'Kollur' },
      { to: '/areas/jubilee-hills', label: 'Jubilee Hills' },
      { to: '/areas/gandipet-mokila', label: 'Gandipet & Mokila' },
      { to: '/areas/manikonda-puppalguda', label: 'Manikonda & Puppalguda' },
      { to: '/areas/shamshabad', label: 'Shamshabad' },
      { to: '/areas/tukkuguda', label: 'Tukkuguda' },
    ],
  },
  '/sell': {
    title: 'Sell or list your property',
    lede: 'Owner listings, resale, and rent or lease paths with Team RW.',
    links: [
      { to: '/listings', label: 'Owner listings' },
      { to: '/sell/resale-villas-apartments', label: 'Resale' },
      { to: '/sell/rent-lease', label: 'Rent and lease' },
    ],
  },
  '/developers': {
    title: 'For developers',
    lede: 'Mandates, project marketing, consulting, training, and advisory.',
    links: [
      { to: '/developers/sales-mandate', label: 'Sales mandate' },
      { to: '/developers/project-marketing', label: 'Project marketing' },
      { to: '/developers/sales-consulting', label: 'Sales consulting' },
      { to: '/developers/sales-training', label: 'Sales training' },
      { to: '/developers/investment-advisory', label: 'Investment advisory' },
      { to: '/developers/case-studies', label: 'Case studies' },
      { to: '/channelpartner', label: 'Channel partners' },
    ],
  },
  '/insights': {
    title: 'Insights',
    lede: 'Property posts, market notes, and buyer and seller FAQs.',
    links: [
      { to: '/articles', label: 'Property posts' },
      { to: '/faqs', label: 'Buyer and seller FAQs' },
    ],
  },
  '/notes': {
    title: "Rajiv's Notes",
    lede: 'Mindset and personal writing, separate from property Insights.',
    links: [{ to: '/articles', label: 'Browse articles for now' }],
  },
  '/projects': {
    title: 'All projects',
    lede: 'Live Hyderabad projects. Open a project page from advisory or area guides.',
    links: [
      { to: '/developers/investment-advisory', label: 'Projects in Hyderabad' },
      { to: '/buy', label: 'Buy hub' },
      { to: '/areas', label: 'Areas hub' },
    ],
  },
  '/about/team': {
    title: 'Team RW',
    lede: 'Dedicated team page is next. Meet us on About for now.',
    links: [{ to: '/about', label: 'About Rajiv Williams' }],
  },
  '/reviews': {
    title: 'Client reviews',
    lede: 'Master review list is coming. Reach out if you need references meanwhile.',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  '/developers/case-studies': {
    title: 'Case studies',
    lede: 'Anonymised absorption stories will land here once approved.',
    links: [
      { to: '/developers', label: 'Developer hub' },
      { to: '/developers/sales-mandate', label: 'Sales mandate' },
    ],
  },
  '/buy/luxury-villas-hyderabad': { title: 'Luxury villas in Hyderabad', parent: '/buy' },
  '/buy/luxury-apartments-hyderabad': { title: 'Luxury apartments in Hyderabad', parent: '/buy' },
  '/buy/plots-hyderabad': { title: 'Plots and farm land', parent: '/buy' },
  '/buy/new-launch-projects-hyderabad': { title: 'New launch projects', parent: '/buy' },
  '/buy/nri-property-investment-hyderabad': { title: 'NRI property investment', parent: '/buy' },
  '/areas/kokapet': { title: 'Kokapet', parent: '/areas' },
  '/areas/financial-district-neopolis': { title: 'Financial District & Neopolis', parent: '/areas' },
  '/areas/narsingi': { title: 'Narsingi', parent: '/areas' },
  '/areas/gachibowli': { title: 'Gachibowli', parent: '/areas' },
  '/areas/tellapur': { title: 'Tellapur', parent: '/areas' },
  '/areas/kollur': { title: 'Kollur', parent: '/areas' },
  '/areas/jubilee-hills': { title: 'Jubilee Hills', parent: '/areas' },
  '/areas/gandipet-mokila': { title: 'Gandipet & Mokila', parent: '/areas' },
  '/areas/manikonda-puppalguda': { title: 'Manikonda & Puppalguda', parent: '/areas' },
  '/areas/shamshabad': { title: 'Shamshabad', parent: '/areas' },
  '/areas/tukkuguda': { title: 'Tukkuguda', parent: '/areas' },
  '/sell/resale-villas-apartments': { title: 'Resale villas and apartments', parent: '/sell' },
  '/sell/rent-lease': { title: 'Rent and lease', parent: '/sell' },
  '/insights/hyderabad-luxury-market-report': {
    title: 'Hyderabad luxury market report',
    parent: '/insights',
  },
}

export function leafMeta(pathname) {
  const hub = HUBS[pathname]
  if (!hub) {
    return {
      title: 'This page',
      lede: 'Full copy for this sitemap URL is still being written.',
      links: [{ to: '/', label: 'Back to home' }],
    }
  }
  if (hub.links) return hub
  if (hub.lede) return { ...hub, links: [{ to: hub.parent || '/', label: 'Back' }] }
  const parent = hub.parent ? HUBS[hub.parent] : null
  return {
    title: hub.title,
    lede: 'This guide is on the new sitemap. The full page is being written.',
    links: [
      ...(hub.parent ? [{ to: hub.parent, label: parent?.title || 'Section hub' }] : []),
      { to: '/contact', label: 'Contact' },
    ],
  }
}

/* Areas with no guide yet: noindex coming soon pages (see data/areas-soon.js). */
for (const x of AREAS_SOON) {
  HUBS[x.route] = { title: `Homes in ${x.name}, Hyderabad`, parent: '/areas', lede: `Our ${x.name} area guide is coming soon. Tell us what you are looking for in ${x.name} and we will share what we have.` }
}

export const HUB_ROUTES = Object.keys(HUBS)
