/**
 * Reviews page (/reviews). Recommendations Rajiv Williams received on LinkedIn, shortened only:
 * the words are the writer's own. Roles are as the writer gave them.
 *
 * WORKED_WITH: people at developers Team RW has worked with. They come first.
 * Everyone else on the page comes after, then the brochure wall from About (PORTFOLIO_TESTIMONIALS).
 * RW staff are left out on purpose.
 */
import { PORTFOLIO_TESTIMONIALS } from './content'

export const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/rajivwilliams/'

export const WORKED_WITH = [
  {
    name: 'Kiiran Emmadii',
    for: ['developers', 'coaching'],
    key: 'What particularly stands out is his ability to combine industry experience with coaching and consulting.',
    date: 'Dec 2026',
    role: 'Chief Operating Officer',
    company: 'Zuari Infraworld',
    text: 'Rajiv is an accomplished professional in the real estate industry, with a strong understanding of luxury real estate sales, business development and leadership. What particularly stands out is his ability to combine industry experience with coaching and consulting.',
  },
  {
    name: 'Gaddala Rajesh',
    for: ['developers'],
    key: 'Rajiv Williams is a proven real estate consultant who has evolved into an inspiring mentor.',
    date: 'Dec 2026',
    role: 'Sr. Manager and Head Channel Sales',
    company: 'Sattva',
    text: 'Rajiv Williams is a proven real estate consultant who has evolved into an inspiring mentor. His market foresight and depth of experience are truly valuable, and he shares them generously. I wholeheartedly recommend him to anyone seeking sound guidance and a genuine industry perspective.',
  },
  {
    name: 'Sridhar Reddy Gudati',
    for: ['developers'],
    key: 'Every time I meet him, I get an opportunity to learn something new, especially about sales strategies and business development.',
    date: 'Nov 2026',
    role: 'Vice President of Sales',
    company: 'DSR Builders and Developers',
    text: 'Every time I meet him, I get an opportunity to learn something new, especially about sales strategies and business development. He is a very positive, encouraging, and effective individual with great business ideas and insights.',
  },
  {
    name: 'Sanjay Pan',
    for: ['developers'],
    key: 'One of those rare honest, hard working professionals who put work in first place.',
    date: 'Aug 2021',
    role: 'Senior Vice President',
    company: 'Candeur Group',
    text: 'Have come across people like Rajiv rarely in my long span of professional life. One of those rare honest, hard working professionals who put work in first place. Quite impressive when it comes to dealing with people, either internally or externally, and effective too.',
  },
  {
    name: 'P. Raghu Kiran',
    for: ['coaching'],
    key: 'Rajiv is a highly accomplished leadership development coach and mentor with a passion for supporting individuals and industries.',
    date: 'Jun 2023',
    role: 'CEO',
    company: 'Landmark Group India',
    text: 'Rajiv is a highly accomplished leadership development coach and mentor with a passion for supporting individuals and industries. He is ready to take any suggestions, a very straight guy, and first he is a good listener.',
  },
  {
    name: 'Shoban Babu',
    for: ['developers'],
    key: 'The best part of him is he is a people\'s person.',
    date: 'Dec 2023',
    role: 'Director of Sales and Marketing',
    company: 'Sri Aditya Homes',
    text: "Rajiv stands out as a remarkable individual, blending exceptional personal qualities with a profound understanding of Hyderabad's real estate landscape, and a comprehensive, end-to-end perspective on establishing effective sales ecosystems. The best part of him is he is a people's person.",
  },
  {
    name: 'R Naveen Kumar',
    for: ['developers'],
    key: 'Rajiv is one of the most aggressive and finest professionals in the realty industry.',
    date: 'Aug 2021',
    role: 'Chief Marketing Officer',
    company: 'Navanaami',
    text: 'Rajiv is one of the most aggressive and finest professionals in the realty industry. His energy in meeting and making new contacts, managing the team, handling business and keeping the traction on is outstanding, and the volume of business speaks for itself.',
  },
  {
    name: 'Harsha NV',
    for: ['developers'],
    key: 'Rather than calling him our Director, I would call him our mentor.',
    date: 'Nov 2021',
    role: 'GM Sales and Marketing',
    company: 'Anantha Projects',
    text: 'Rather than calling him our Director, I would call him our mentor. He is a man of positivity and a very focused individual to learn from. The way he drives and manages the system is absolutely remarkable.',
  },
  {
    name: 'Sherly Billa',
    for: ['developers'],
    key: 'His professionalism in dealing with customers is outstanding.',
    date: 'May 2023',
    role: 'Senior Manager, Office Leasing and Sales',
    company: 'Vamsiram Builders',
    text: 'Rajiv Sir cares deeply about his work and is relentless in his pursuit of excellence. His professionalism in dealing with customers is outstanding. Actively curious about new topics and a terrific listener.',
  },
]

export const INDUSTRY = [
  {
    name: 'Sarath Babu Sakhamuri',
    for: ['developers', 'coaching'],
    key: 'Anyone looking for a grounded, results-driven partner to scale real estate sales will find tremendous value in working with him.',
    date: 'Nov 2026',
    role: 'President Sales and Marketing',
    company: 'Ramky Estates and Farms',
    text: 'I have known Rajiv for over a decade in the Hyderabad real estate space, and his consistency in driving sales outcomes stands out. Anyone looking for a grounded, results-driven partner to scale real estate sales will find tremendous value in working with him.',
  },
  {
    name: 'Brigadier (Dr) Inder Sethi',
    for: ['developers'],
    key: 'When you think of trust and integrity in luxury sales, you think of Rajiv.',
    date: 'Aug 2025',
    role: 'Board of Advisors',
    company: 'IFHE Innovation and Entrepreneurship Council',
    text: "It's a rare privilege to encounter a professional who not only understands a market but actively defines it. When you think of trust and integrity in luxury sales, you think of Rajiv. He is more than a mentor; he is a growth partner.",
  },
  {
    name: 'Abhishek Gupta',
    for: ['developers'],
    key: 'What stood out immediately was the quality of Rajiv\'s insights.',
    date: 'Aug 2026',
    role: 'AGM Sales',
    company: 'Organo Eco Habitats',
    text: "What stood out immediately was the quality of Rajiv's insights. They were brutally honest, factual, and refreshingly different from the usual marketing perspectives. He seemed to know the product almost like an insider.",
  },
  {
    name: 'Krishan Malhotra',
    for: ['coaching'],
    key: 'One word that describes him for me is integrity.',
    date: 'Aug 2025',
    role: 'AVP Sales',
    company: 'The Cascades Neopolis',
    text: "I've known Rajiv Williams Sir for over a decade now. For me he has been a big brother, a mentor, a guide, a teacher and someone who pushes me to realise my own potential. One word that describes him for me is integrity.",
  },
  {
    name: 'Sateesh Kakarla',
    for: ['developers'],
    key: 'What truly stands out is his ability to understand people and build meaningful professional relationships.',
    date: 'Nov 2026',
    role: 'Head Sales and Marketing',
    company: 'Muppa Projects',
    text: 'A passionate, dynamic and highly driven professional who brings together strong industry knowledge, strategic thinking and an excellent understanding of the real estate market. What truly stands out is his ability to understand people and build meaningful professional relationships.',
  },
  {
    name: 'Achyut Lokesh',
    for: ['coaching'],
    key: 'Beyond his strong business acumen, Rajiv is an outstanding coach and mentor.',
    date: 'Jun 2026',
    role: 'Head of Sales',
    company: 'Raghava World',
    text: 'An exceptional sales and business development professional. Beyond his strong business acumen, Rajiv is an outstanding coach and mentor. He leads by example, creating a positive and high-performance culture.',
  },
]

/** Brochure quotes already on About: role and company split out, plus the same tags, key line and date. */
const ABOUT_META = {
  'SUMANTH REDDY': { role: 'Chairman', company: 'NAR India', for: ['developers'], date: 'Jun 2023', key: 'Rajiv is exceptional in what he does and consistently goes above and beyond to deliver outstanding results and ensure the success of the projects.' },
  'AMARJEET JAT': { role: 'AGM Sales & Hospitality', company: 'Moonglade', for: ['coaching'], date: 'Mar 2026', key: "His 'Luxury Sales Mastery' framework is a game-changer." },
  'SANDEEP KYLAS': { role: 'VP, Fintech & Payments · Ex-Amazon', company: 'Zenoti', for: ['buying'], date: 'May 2024', key: "I couldn't have asked for a better advisor." },
  'ARUN KUMAR ADGAPURAM': { role: 'Head of Direct Sales', company: 'Zuari Infra', for: ['developers'], client: true },
  'CHAKRAVARDHAN REDDY KESARI': { for: ['buying'], date: 'Jun 2025', key: "Rajiv's expertise in the luxury real estate market is unparalleled." },
  'SHRUTI SHARMA': { for: ['coaching'], date: 'May 2025', key: 'He taught us how to connect with each client uniquely, tailoring our approach based on their background, needs and mindset.' },
  'MALLAREDDY PUTLURI': { role: 'Sr. Sales Manager', company: 'Raghava', for: ['coaching'], date: 'Apr 2025', key: 'Having a mentor like him makes you perfect in tasks, learning and focus.' },
  'ARUN K GATTU': { role: 'VP, Sales & Marketing', company: 'Sumadhura Infracon', for: ['buying'], date: 'Mar 2025', key: 'He simplifies things and always delivers with speed and clarity.' },
  'PRASAD KLNV': { for: ['developers'], date: 'Mar 2025', key: 'A professional with a deep understanding of the business and a continuous learner.' },
  'SUMANA SOUJANYA UNDETI': { role: 'Assistant Manager, Sales', company: 'Vamsiram', for: ['coaching'], date: 'Nov 2024', client: true, key: 'His insights in high-ticket real estate sales are invaluable, and his guidance helped me tackle complex challenges with confidence.' },
  'MOHAMMED SHIRAZ': { for: ['coaching'], key: 'By far the best mentor I have come across.' },
}
const fromAbout = PORTFOLIO_TESTIMONIALS.map((t) => {
  const m = ABOUT_META[t.name] || {}
  return { name: t.name, role: m.role || t.role, company: m.company, text: t.text, for: m.for || [], key: m.key, date: m.date, client: !!m.client }
})

/** The hero quote. */
export const FEATURED = INDUSTRY[0]

/** Everyone else, developers we worked with first. `source` is LinkedIn when we have its date. */
export const REVIEWS = [
  ...WORKED_WITH.map((r) => ({ ...r, client: true })),
  ...fromAbout.filter((r) => r.client),
  ...INDUSTRY.slice(1),
  ...fromAbout.filter((r) => !r.client),
]

export const CLIENT_COUNT = REVIEWS.filter((r) => r.client).length

/** "Show reviews for" tabs, each with the next step that fits it. */
export const REVIEW_TABS = [
  { id: '', label: 'All', title: 'Every review', next: null },
  { id: 'developers', label: 'Developers', title: 'For developers: sales mandate and consulting', next: { text: 'Want this for your project?', cta: 'Talk about a sales mandate', to: '/realty', alt: { label: 'Sales consulting', to: '/consulting' } } },
  { id: 'coaching', label: 'Sales coaching', title: 'From the professionals Rajiv Williams has coached', next: { text: 'Want this for you or your team?', cta: 'See Sales Coaching', to: '/coaching', alt: { label: 'One-to-one coaching', to: '/one-to-one' } } },
  { id: 'buying', label: 'Buying advice', title: 'From buyers and investors he has advised', next: { text: 'Looking for a home in Hyderabad?', cta: 'Browse all projects', to: '/projects', alt: { label: 'Buying from abroad', to: '/buy/nri-property-investment-hyderabad' } } },
]

/** The rest of the quote after its key line, so nothing is shown twice. */
export function splitReview(r) {
  if (!r.key || !r.text.includes(r.key)) return r.text.length <= 220 ? { key: r.text, rest: '' } : { key: '', rest: r.text }
  return { key: r.key, rest: r.text.replace(r.key, '').replace(/\s{2,}/g, ' ').trim() }
}
