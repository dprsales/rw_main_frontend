/**
 * Always-in-the-DOM nav mirroring SITE_NAV: Header's <Link>s only exist inside the
 * wheel menu portal, so crawlers see no links until it's opened. This is additive,
 * visually hidden via the clip-rect pattern (not display/visibility, which Google discounts).
 */
import { Link } from 'react-router-dom'

/** Mirrors Local SEO sitemap IA + live secondary routes (minus booking). */
const CRAWLABLE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Buy', to: '/buy' },
  { label: 'Luxury villas', to: '/buy/luxury-villas-hyderabad' },
  { label: 'Luxury apartments', to: '/buy/luxury-apartments-hyderabad' },
  { label: 'Plots and farm land', to: '/buy/plots-hyderabad' },
  { label: 'New launch projects', to: '/buy/new-launch-projects-hyderabad' },
  { label: 'NRI property investment', to: '/buy/nri-property-investment-hyderabad' },
  { label: 'All projects', to: '/projects' },
  { label: 'Areas', to: '/areas' },
  { label: 'Kokapet', to: '/areas/kokapet' },
  { label: 'Financial District and Neopolis', to: '/areas/financial-district-neopolis' },
  { label: 'Narsingi', to: '/areas/narsingi' },
  { label: 'Gachibowli', to: '/areas/gachibowli' },
  { label: 'Tellapur', to: '/areas/tellapur' },
  { label: 'Kollur', to: '/areas/kollur' },
  { label: 'Jubilee Hills', to: '/areas/jubilee-hills' },
  { label: 'Gandipet and Mokila', to: '/areas/gandipet-mokila' },
  { label: 'Sell your property', to: '/sell' },
  { label: 'Owner listings', to: '/listings' },
  { label: 'Resale', to: '/sell/resale-villas-apartments' },
  { label: 'Rent and lease', to: '/sell/rent-lease' },
  { label: 'For developers', to: '/developers' },
  { label: 'Sales mandate', to: '/developers/sales-mandate' },
  { label: 'Project marketing', to: '/developers/project-marketing' },
  { label: 'Sales consulting', to: '/developers/sales-consulting' },
  { label: 'Sales training', to: '/developers/sales-training' },
  { label: 'Investment advisory', to: '/developers/investment-advisory' },
  { label: 'Case studies', to: '/developers/case-studies' },
  { label: 'Channel partners', to: '/partner' },
  { label: 'Insights', to: '/insights' },
  { label: 'Articles', to: '/articles' },
  { label: 'FAQs', to: '/faqs' },
  { label: "Rajiv's Notes", to: '/notes' },
  { label: 'About Rajiv Williams', to: '/about' },
  { label: 'Team', to: '/about/team' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Content Library', to: '/content-library' },
  { label: 'Careers', to: '/careers' },
  { label: 'Vendor partners', to: '/vendorpartner' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms' },
  { label: 'Channel Partner Terms', to: '/partner/terms' },
  { label: 'Sales Mandate (legacy)', to: '/realty' },
  { label: 'Sales Coaching (legacy)', to: '/coaching' },
  { label: 'Sales Consulting (legacy)', to: '/consulting' },
]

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
