/**
 * Temporary hub for Local SEO sitemap routes until full page copy ships.
 */
import { Link, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import PageIntro from '../components/PageIntro'
import Seo from '../components/Seo'
import { FOOTER_LINKS, mono, text } from '../theme'
import { container } from '../styles'

const HUBS = {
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
      { to: '/areas/banjara-hills', label: 'Banjara Hills' },
      { to: '/areas/manikonda-puppalguda', label: 'Manikonda & Puppalguda' },
      { to: '/areas/shamshabad', label: 'Shamshabad' },
      { to: '/areas/mucherla-fourth-city', label: 'Mucherla / Fourth City' },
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
      { to: '/partner', label: 'Channel partners' },
    ],
  },
  '/insights': {
    title: 'Insights',
    lede: 'Property posts, market notes, and buyer–seller FAQs.',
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
      { to: '/investmentadvisory', label: 'Projects in Hyderabad' },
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
      { to: '/realty', label: 'Sales mandate' },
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
  '/areas/banjara-hills': { title: 'Banjara Hills', parent: '/areas' },
  '/areas/manikonda-puppalguda': { title: 'Manikonda & Puppalguda', parent: '/areas' },
  '/areas/shamshabad': { title: 'Shamshabad', parent: '/areas' },
  '/areas/mucherla-fourth-city': { title: 'Mucherla / Fourth City', parent: '/areas' },
  '/sell/resale-villas-apartments': { title: 'Resale villas and apartments', parent: '/sell' },
  '/sell/rent-lease': { title: 'Rent and lease', parent: '/sell' },
  '/insights/hyderabad-luxury-market-report': {
    title: 'Hyderabad luxury market report',
    parent: '/insights',
  },
}

function leafMeta(pathname) {
  const hub = HUBS[pathname]
  if (!hub) {
    return {
      title: 'Coming soon',
      lede: 'This page is on the new sitemap. Full copy is still being written.',
      links: [{ to: '/', label: 'Back to home' }],
    }
  }
  if (hub.links) return hub
  const parent = hub.parent ? HUBS[hub.parent] : null
  return {
    title: hub.title,
    lede: 'Full page copy for this sitemap URL is next. Use the links below meanwhile.',
    links: [
      ...(hub.parent ? [{ to: hub.parent, label: parent?.title || 'Section hub' }] : []),
      { to: '/contact', label: 'Contact' },
    ],
  }
}

export default function SitemapHub() {
  const { pathname } = useLocation()
  const meta = leafMeta(pathname)

  return (
    <div>
      <Seo title={`${meta.title} | Rajiv Williams`} description={meta.lede} />
      <Header />
      <PageIntro
        eyebrow="SITEMAP"
        headline={meta.title}
        lede={meta.lede}
      />
      <section className="rw-pad" style={{ ...container, padding: '0 40px 72px' }}>
        <p style={{ ...mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: text.faint, marginBottom: 18 }}>
          Related links
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10, maxWidth: 420 }}>
          {(meta.links || []).map((link) => (
            <li key={link.to}>
              <Link to={link.to} style={{ color: 'var(--copper)', textDecoration: 'none', fontSize: 16 }}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
