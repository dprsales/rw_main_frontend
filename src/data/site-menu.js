/**
 * Main menu, from the sitemap wireframe (Downloads/RajivWilliams-Wireframes/01-Sitemap.pdf):
 * For Developers, Buy, Areas, Sell, Insights, About, Contact.
 *
 * One list feeds the desktop dropdowns, the mobile wheel and the hidden crawler
 * nav, so they cannot drift apart. Labels are i18n keys in src/i18n/chrome.js.
 *
 * New launches and Plots are marked "later" on the wireframe, so they are left out.
 */
export const SITE_MENU = [
  {
    id: 'developers',
    key: 'nav.forDevelopers',
    paths: ['/developers', '/brandconsulting', '/socialmedia', '/channelpartner'],
    items: [
      { key: 'nav.mandate', to: '/developers/sales-mandate' },
      { key: 'nav.devMarketing', to: '/brandconsulting' },
      { key: 'nav.devConsulting', to: '/developers/sales-consulting' },
      { key: 'nav.devTraining', to: '/developers/sales-training' },
      { key: 'nav.devCases', to: '/developers/case-studies' },
      { key: 'nav.channelPartners', to: '/channelpartner' },
    ],
  },
  {
    id: 'buy',
    key: 'nav.buy',
    paths: ['/buy', '/projects'],
    items: [
      { key: 'nav.buyVillas', to: '/buy/luxury-villas-hyderabad' },
      { key: 'nav.buyApartments', to: '/buy/luxury-apartments-hyderabad' },
      { key: 'nav.nriBuyers', to: '/buy/nri-property-investment-hyderabad' },
      { key: 'nav.projectsHub', to: '/projects' },
      { key: 'nav.propertyEnquiry', to: '/enquire' },
    ],
  },
  {
    id: 'areas',
    key: 'nav.areas',
    hub: { to: '/areas', key: 'mega.viewAreas' },
    paths: ['/areas'],
    items: [
      { key: 'nav.areaKokapet', to: '/areas/kokapet' },
      { key: 'nav.areaFdNeopolis', to: '/areas/financial-district-neopolis' },
      { key: 'nav.areaGandipet', to: '/areas/gandipet-mokila' },
      { key: 'nav.areaNarsingi', to: '/areas/narsingi' },
      { key: 'nav.areaTellapur', to: '/areas/tellapur' },
      { key: 'nav.areaKollur', to: '/areas/kollur' },
      { key: 'nav.areaManikonda', to: '/areas/manikonda-puppalguda' },
      { key: 'nav.areaGachibowli', to: '/areas/gachibowli' },
    ],
  },
  {
    /* One item on the wireframe ("Sell your property"), so Sell is a plain link. */
    id: 'sell',
    key: 'nav.sell',
    to: '/sell',
    paths: ['/sell', '/listings', '/list-property', '/realty/listings'],
  },
  {
    id: 'insights',
    key: 'nav.insights',
    paths: ['/insights', '/articles', '/notes', '/faqs', '/happeninghyderabad'],
    items: [
      { key: 'nav.articles', to: '/articles' },
      // Market report hidden from the menu for now (page still at /insights/hyderabad-luxury-market-report).
      // { key: 'nav.marketReport', to: '/insights/hyderabad-luxury-market-report' },
      { key: 'nav.happeningHyderabad', to: '/happeninghyderabad' },
      { key: 'nav.notes', to: '/notes' },
      { key: 'nav.faqs', to: '/faqs' },
    ],
  },
  {
    id: 'about',
    key: 'nav.aboutMenu',
    hub: { to: '/about', key: 'mega.viewAbout' },
    paths: ['/about', '/reviews', '/gallery', '/careers'],
    items: [
      { key: 'nav.team', to: '/about/team' },
      { key: 'nav.reviews', to: '/reviews' },
      { key: 'nav.gallery', to: '/gallery' },
      { key: 'nav.careers', to: '/careers' },
    ],
  },
  {
    id: 'contact',
    key: 'nav.contact',
    hub: { to: '/contact', key: 'mega.viewContact' },
    paths: ['/contact'],
    items: [
      { key: 'nav.siteVisit', to: '/contact#site-visit' },
      { key: 'nav.officeMap', to: '/contact#office' },
    ],
  },
]

/** Pages that are live but not in the menu. Crawler nav only. */
export const SECONDARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Social Media Management', to: '/socialmedia' },
  { label: 'Content Library', to: '/content-library' },
  { label: 'Vendor partners', to: '/vendorpartner' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms' },
  { label: 'Channel Partner Terms', to: '/channelpartner/terms' },
]
