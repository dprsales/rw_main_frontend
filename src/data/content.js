import teamSridevi from '../assets/site/Sridevi.jpeg'
import teamPriyanka from '../assets/site/panda.webp'

/** The /assessment page tees off to KRISAH's platform. Production join link — anyone who clicks is auto-added as a Rajiv Williams company participant on the KRISAH side. */
export const KRISAH_ASSESSMENT_URL = 'https://app.krisah.com/in/join/org/rajiv-williams'

/** The 5 most essential areas of KRISAH's AI interview, shown as a quick preview on
 *  /coaching so the "start assessment" ask is explained inline instead of being a bare
 *  button with no context. The full report still scores six areas (see Assessment.jsx). */
export const ASSESSMENT_AREAS = [
  { n: '1', title: 'What you know', desc: 'Pricing, regulations, project details. What a buyer expects you to know before they trust you.' },
  { n: '2', title: 'How you structure your answers', desc: 'Clear and easy to follow, or rambling and hard to act on.' },
  { n: '3', title: 'How you communicate', desc: 'Tone, vocabulary, and presence. Buyers form trust early in the conversation.' },
  { n: '4', title: 'How you carry yourself', desc: 'Confidence under pressure. Whether your delivery matches the price point you sell.' },
  /* T25: the page promised "six areas" but listed five; "relevance" is the scoring model's sixth (coachingCategories.js). */
  { n: '5', title: 'How relevant you stay', desc: "Whether your answers stay on the buyer's question and situation, or drift into a generic pitch." },
  { n: '6', title: 'How you handle objections', desc: 'How you respond when a buyer pushes back. This separates closers from order-takers.' },
]

/**
 * Home-page blog cards, shown only until the live feed (`data/blogs.js`)
 * resolves. Left empty rather than faking placeholder posts that all linked to the same generic feed.
 */
export const BLOGS = []

export const HERO_COPY =
  '₹2,700 Cr generated. 1,200 professionals coached. 16+ years at the top of Hyderabad real estate.'

/** The three services. `title` carries the positioning line; the service name reads from `kicker` and the CTA. */
export const WAYS = [
  { k: 'I', kicker: 'Sales Coaching', title: 'Your ticket size is a ceiling you built. Break it.', line: 'Sales coaching for developers, senior sales leadership, and top closers done with volume games.', to: '/coaching' },
  { k: 'II', kicker: 'Sales Consulting', title: 'Right product, wrong velocity. That is fixable.', line: 'Sales consulting on the part of the business the brochure never fixes.', to: '/consulting' },
  { k: 'III', kicker: 'Sales Mandate', title: 'You build. We sell, end to end.', line: 'We own sales strategy, put a dedicated team onsite, and run the funnel to closure.', to: '/realty' },
]

export const HOME_TESTIMONIALS = [
  {
    name: 'SUMANTH REDDY',
    role: 'Chairman, National Association of Realtors India',
  },
  {
    name: 'ARUN K GATTU',
    role: 'VP Sales & Marketing',
  },
  {
    name: 'AMARJEET JAT',
    role: 'AGM Sales, Urbanrise',
  },
  {
    name: 'BRIGADIER (DR) INDER SETHI',
    role: 'Head of Direct Sales, Zuari Infra',
  },
  {
    name: 'KRISHAN MALHOTRA',
    role: 'AVP Sales, The Cascades Neopolis',
  },
]

export const MARQUEE_ITEMS = [
  'TGRERA licensed realtor',
  "Member · HRA, NAR India",
  '₹2,700 Cr+ generated',
  '1,200 professionals coached',
  '16+ years at the top',
]

/* Fallback only. Hiring posters now live in MongoDB (hiring_posts) and HR edits them in
   admin (Careers → Hiring posters). The site reads them through src/data/hiring.js and uses
   this list only when the API cannot be reached. Posters are on the Bunny CDN under careers/. */
const HIRING_CDN = 'https://dprstorage.b-cdn.net/careers/'
export const HIRING_CAMPAIGNS = [
  {
    title: 'Social Media Manager',
    location: 'Hyderabad',
    line: 'Calendar, reels, growth, and insights. Salary ₹30K – ₹45K.',
    until: '2026-12-31',
    imageUrl: `${HIRING_CDN}1796902390600-hiring-social.webp`,
  },
  {
    title: 'Digital Marketing Executive',
    location: 'Hyderabad',
    line: 'Plan campaigns. Social, leads, and performance.',
    until: '2026-12-31',
    imageUrl: `${HIRING_CDN}1796902393772-hiring-digital.webp`,
  },
  {
    title: 'Pre Sales Executive',
    location: 'Hyderabad',
    line: 'Call and qualify leads. Site visits. CRM follow-up.',
    until: '2026-12-31',
    imageUrl: `${HIRING_CDN}1796902393368-hiring-presales.webp`,
  },
  {
    title: 'Finance & Account Manager',
    location: 'Hyderabad',
    line: 'Billing, payroll, P&L, and the books.',
    until: '2026-11-30',
    imageUrl: `${HIRING_CDN}1796902391099-hiring-finance.webp`,
  },
  {
    title: 'Management Trainee',
    location: 'Hyderabad',
    line: 'Ops, sales support, and real estate training.',
    until: '2026-11-30',
    imageUrl: `${HIRING_CDN}1796902392969-hiring-trainee.webp`,
  },
]

/** Hiring strip and first-visit poster: the main careers page only. Role apply links
 *  (/careers/apply, /careers/<role>) skip them so the applicant goes straight to the form. */
export function showHiringRail(pathname) {
  const path = String(pathname || '').replace(/\/+$/, '') || '/'
  return path === '/careers'
}

/* Order is Z-scan display order: 1 2 3 on row one, 4 5 6 on row two. */
export const ACHIEVE = [
  { title: 'Increase Sales Revenue', body: 'Move from inconsistent wins to structured, repeatable conversions backed by a clear sales framework.' },
  { title: 'Strengthen Cash Flow & Margins', body: 'Position your product or service with authority so pricing becomes a decision, not a negotiation.' },
  { title: 'Build High-Value Clientele', body: 'Learn how to guide high-value buyers with clarity, control, and long-term relationship thinking.' },
  { title: 'Operate With Authority', body: 'Develop the confidence, communication discipline, and positioning required to lead in competitive markets.' },
  { title: 'Master Sales Psychology', body: 'Understand how decision-makers think at higher ticket sizes and adapt conversations accordingly.' },
  { title: 'Eliminate Revenue Leaks', body: 'Identify where deals slow down or break and install systems that prevent loss of momentum.' },
]

/* T14 — facts supplied by the user on 26 Sep 2026 (see COACHING_OFFER_FACT_SHEET.md).
   Unconfirmed items (group format, number of sessions, pricing) are deliberately left out. */
export const COACHING_PROGRAMS = [
  {
    k: 'I',
    audience: 'For Developers & Luxury Real-Estate Sales Professionals',
    title: 'Luxury Sales Mastery', subtitle: '1st Opportunity · For Developers & Luxury Real-Estate Sales Professionals · Hyderabad',
    description: 'The edge that holds premium price and closes luxury buyers on trust.',
    features: ['Luxury buyer psychology', 'Premium positioning', 'Trust & rapport', 'High-value negotiation & closing'],
    outcome: 'A sharper luxury close: buyer read, premium stance, and negotiation that protects ticket.',
    session: '90-120 mins session',
  },
  {
    k: 'II',
    audience: 'For Developers & Real-Estate Sales Professionals',
    title: 'High Ticket Sales Mastery', subtitle: '2nd Opportunity · For Developers & Real-Estate Sales Professionals · Hyderabad',
    description: 'Turn more of the high-ticket pipeline you already work into closes.',
    features: ['Client psychology', 'Objection handling', 'Negotiation', 'Confidence & high-value closing'],
    outcome: 'Stronger conversion on deals you already chase: objections, negotiation, and close under pressure.',
    session: '90-120 mins session',
  },
  {
    k: 'III',
    audience: 'For CXOs, Senior Leadership & Aspiring Sales Professionals',
    title: 'One-to-One Mentoring', subtitle: "3rd Opportunity · For CXOs, Senior Leadership & Aspiring Sales Professionals · Hyderabad",
    description: '1-to-1 mentoring on your live deals, leadership priorities, and next actions.',
    features: ['Strategy & gap analysis', 'Identify key areas', 'Targeted mentoring', 'Strategic execution plan'],
    outcome: 'Targeted mentoring and a strategic execution plan with step-by-step guidance for the week ahead.',
    session: '90-120 mins · 1-to-1',
  },
]

/** The full syllabus (Coaching's "What's covered"), six numbered categories. Order follows the programme's own sequence. */
export const CURRICULUM = [
  {
    n: '01', title: 'Foundation & Mindset',
    groups: [
      { label: 'Buyer Psychology', items: ['Understanding the Mid-to-Luxury Buyer Mindset', 'Buyer Behavior Deep-Dive & Decision Patterns'] },
      { label: 'Confidence & Personal Readiness', items: ['Confidence Building for High-Ticket Sales', 'Emotional Intelligence in Sales Conversations'] },
    ],
  },
  {
    n: '02', title: 'Communication & Rapport',
    groups: [
      { label: 'First-Level Connection', items: ['First Impressions & Ice Breakers', 'Advanced Rapport & Trust Building'] },
      { label: 'Messaging & Influence', items: ['Messaging Skills & Information Delivery', 'Persuasive Communication Frameworks', 'NLP Techniques for Sales Influence'] },
    ],
  },
  {
    n: '03', title: 'Lead Handling & Conversion',
    groups: [
      { label: 'Prospecting & Lead Response', items: ['Handling New, Cold & Digital Leads', 'Strategic Follow-Ups for Conversion'] },
      { label: 'Closing Conversations', items: ['Site Visit Conversions & Closing Techniques', 'Structured Negotiation Techniques'] },
    ],
  },
  {
    n: '04', title: 'Objection Handling & Client Management',
    groups: [
      { label: 'Objection Resolution', items: ['Objection Handling for Price, Location & Delays'] },
      { label: 'Complex Client Scenarios', items: ['Handling High-Involvement Clients & Families'] },
    ],
  },
  {
    n: '05', title: 'Presentation & Practical Selling',
    groups: [
      { label: 'Property Selling Skills', items: ['High-Impact Property Presentation Skills'] },
      { label: 'Practice & Real-World Coaching', items: ['Live Deal Coaching & Simulation'] },
    ],
  },
  {
    n: '06', title: 'Process & Pipeline Management',
    groups: [
      { label: 'Sales Operations', items: ['CRM Discipline & Lead Pipeline Management'] },
    ],
  },
]

export const COACHING_TESTIMONIALS = [
  { text: 'Working with Mr. Rajiv Williams is a constant learning experience. He always says, "do it with your passion and heart or else don’t do it." Having a mentor like him makes you perfect in terms of tasks, learning, and focus.', name: 'MALLAREDDY PUTLURI' },
  { text: 'I had the pleasure of being mentored by Mr. Rajiv Williams in developing my interpersonal skills. He pushed me to expand my skills and always made time to offer support. By far the best mentor I have come across.', name: 'MOHAMMED SHIRAZ' },
]

/** The developer challenge as pairs - each row states the problem and the answer side by side. */
export const DEVELOPER_SHIFTS = [
  { n: '01', from: 'Random conversions', to: 'Strategic Sales Architecture', note: 'A defined architecture replaces guesswork.' },
  { n: '02', from: 'Discount-driven closures', to: 'Conversion-First Execution', note: 'Value holds the price, not the discount.' },
  { n: '03', from: 'Team dependency', to: 'Channel & Team Alignment', note: 'The system performs, not just the star closer.' },
  { n: '04', from: 'Poor visibility', to: 'Data-Led Growth & Visibility', note: 'Every stage of the pipeline is S.M.A.R.T.', noteExpand: 'Specific · Measurable · Attainable · Relevant · Trackable' },
]

/** The consulting framework - four phases in the order an engagement runs: audit, build, deploy, tune. */
export const ECOSYSTEM = [
  {
    phase: '1', title: 'Audit & Discovery',
    line: 'We map what exists (the process, the tech, the team, the journey) and find where performance leaks.',
    points: [
      'Sales process audit & operational review',
      'CRM, reporting structure & technology assessment',
      'Team capability mapping & gap analysis',
      'Go-to-market strategy & positioning review',
      'Customer journey, site visit & experience evaluation',
    ],
  },
  {
    phase: '2', title: 'Process Design',
    line: 'We design the systems that were missing, including strategy, conversion, pipeline and documented SOPs.',
    points: [
      'End-to-end sales strategy framework design',
      'HNI & Ultra-HNI conversion systems',
      'Lead generation, follow-up & tracking structures',
      'Pipeline visibility & sales forecasting frameworks',
      'SOP creation, process documentation & workflow structuring',
    ],
  },
  {
    phase: '3', title: 'Implementation & Deployment',
    line: 'We deploy the systems into daily operation, including CRM, automation, team onboarding and site experience.',
    points: [
      'CRM setup, onboarding & dashboard integration',
      'Workflow automation & operational process deployment',
      'Team onboarding & execution alignment',
      'HR, HRMS & performance tracking structure',
      'Site experience choreography & customer engagement systems',
    ],
  },
  {
    phase: '4', title: 'Refinement & Scale',
    line: 'We tune against live sales data and align leadership so performance compounds.',
    points: [
      'KPI tracking, review systems & performance analysis',
      'Process refinement through live sales data',
      'Leadership alignment & workforce optimization',
      'Brand narrative, market perception & positioning enhancement',
    ],
  },
]

/** "& More" - additional strategic support services, from the brochure's support-services list. */
export const SUPPORT_SERVICES = [
  { title: 'Social Media & Brand Presence', desc: 'Built to improve visibility, positioning, and long-term market recall.', to: '/socialmedia' },
  { title: 'Performance Marketing', desc: 'Campaigns engineered for reach, lead generation, and qualified conversions.' },
  { title: 'Media & PR Collaborations', desc: 'Strategic visibility partnerships and media collaborations (including platforms like Happening Hyderabad) to strengthen brand reach and market presence.' },
  { title: 'Organic Video Marketing', desc: 'Content designed to improve engagement, trust, and brand perception.' },
  { title: 'Podcasts & Authority Building', desc: 'Positioning founders and leadership voices with stronger market credibility.' },
  { title: 'Channel Partner Networking', desc: 'Broker ecosystem activation, designed to accelerate market movement.' },
  { title: 'Vendor Management', desc: 'Reliable execution enabled through trusted partner ecosystems.' },
  { title: 'Sales Hiring', desc: 'Capability-focused recruitment for high-performance sales environments.' },
  { title: 'Workforce Structuring', desc: 'Operational alignment built for scalable and efficient growth.' },
  { title: 'Brand Positioning & Market Narratives', desc: 'Crafting perception, differentiation, and premium market identity.' },
]

/** What an exclusive sales mandate covers, from the brochure's inclusions. */
export const MANDATE_SCOPE = [
  { n: '01', title: 'Complete ownership of sales strategy, positioning & execution' },
  { n: '02', title: 'A trained, dedicated sales team deployed onsite' },
  { n: '03', title: 'End-to-end funnel management from lead to closure' },
  { n: '04', title: 'Pricing strategy & deal structuring' },
  { n: '05', title: 'High-ticket negotiation support & deal intervention' },
  { n: '06', title: 'Site visit design & conversion optimisation' },
  { n: '07', title: 'CRM setup, management & daily reporting' },
  { n: '08', title: 'Market narrative & perception building with HNI & NRI segments' },
]

/** Organisations Team Rajiv Williams has worked with. Order follows the brochure Clients page; names without a logo come last. */
export const ORGANISATIONS_WORKED = [
  'Trump Tower', 'Tribhuja', 'Skyven', 'MSN One', 'Skyline by Candeur', 'Vamsiram',
  'Vamsiram Homes', 'The Trilight', 'Sri Aditya', 'Blue Fin Realty', 'IRA', 'Zuari Infraworld',
  'Landmark Group', 'Suchirindia', 'Kolla', 'Haneesh Constructions', 'Anantha Projects', 'Gangothri',
  'Rohas Ventures', 'e-Infra', 'Celestial', 'Navanaami', 'Promenade Villas', 'Vantage',
  'The Twins by DSR', 'SkyMarq by DSR', 'Sridhaam', 'Brigade Gateway', 'Candeur Constructions', 'Manbhum',
  'Nesta Developers', 'Tejase Developers', 'Avani', 'Identity', 'CSK Builders & Developers',
  'Mirai Infracon',
]

/** The full testimonial wall - every brochure review, condensed. `highlight: true` marks the lines pulled out large. */
export const PORTFOLIO_TESTIMONIALS = [
  { text: 'Rajiv is exceptional in what he does and consistently goes above and beyond to deliver outstanding results and ensure the success of the projects. I wholeheartedly recommend him.', name: 'SUMANTH REDDY', role: 'Chairman, NAR India', highlight: true },
  { text: "His 'Luxury Sales Mastery' framework is a game-changer. It shifts the focus from chasing the lead to commanding the room, with psychological precision and consultative grace. The result? A massive boost in my conversion rates.", name: 'AMARJEET JAT', role: 'AGM Sales & Hospitality, Moonglade', highlight: true },
  { text: "I couldn't have asked for a better advisor. Rajiv's deep understanding of the local market dynamics gave us a very good perspective on the opportunities in Hyderabad.", name: 'SANDEEP KYLAS', role: 'VP, Fintech & Payments, Zenoti · Ex-Amazon', highlight: true },
  { text: 'His ability to streamline systems, build effective strategies, and guide teams with clarity makes a significant impact on organizational success, especially in consultative selling and process-driven execution.', name: 'ARUN KUMAR ADGAPURAM', role: 'Head of Direct Sales, Zuari Infra' },
  { text: "Rajiv's expertise in the luxury real estate market is unparalleled. His ability to connect with clients uniquely, tailoring his approach to their mindset, is truly remarkable.", name: 'CHAKRAVARDHAN REDDY KESARI', role: 'Data Engineering Lead' },
  { text: 'He taught us how to connect with each client uniquely, tailoring our approach based on their background, needs and mindset. His guidance helped us build trust and long-term relationships.', name: 'SHRUTI SHARMA', role: 'Legal Consultant · Real Estate & REIT Compliance' },
  { text: 'He always says, "do it with your passion and heart or else don’t do it." His dedication inspires everyone to give our best. Having a mentor like him makes you perfect in tasks, learning and focus.', name: 'MALLAREDDY PUTLURI', role: 'Sr. Sales Manager, Raghava' },
  { text: "Need market insights? He's got them. Have a real estate query at midnight? Don't be surprised if he replies in seconds. He simplifies things and always delivers with speed and clarity.", name: 'ARUN K GATTU', role: 'VP, Sales & Marketing' },
  { text: 'A professional with a deep understanding of the business and a continuous learner. Very good at relationship management, time and task management, and structured case analysis.', name: 'PRASAD KLNV', role: 'Business Consultant · 25+ Years in Sales & Operations' },
  { text: 'He has an exceptional ability to inspire and motivate. His insights in high-ticket real estate sales are invaluable, and his guidance helped me tackle complex challenges with confidence.', name: 'SUMANA SOUJANYA UNDETI', role: 'Assistant Manager, Sales' },
  { text: 'His expertise and guidance were instrumental in my professional growth. He pushed me to expand my skills and always made time to offer support. By far the best mentor I have come across.', name: 'MOHAMMED SHIRAZ', role: 'Sales & Strategic Management · 14 Years' },
]

/**
 * Team Rajiv Williams. Not currently rendered - <TeamSection /> is commented
 * out on Portfolio until headshots are supplied. Roles are intentionally
 * absent (empty title slots read as unfinished); add a `role` string and the card picks it up automatically.
 */
export const TEAM = [
    { name: 'Priyanka Panda', photo: teamPriyanka, linkedin: 'https://www.linkedin.com/in/priyanka-panda-238451259/', title: 'Director of Sales', for: ['Realty'], bio: '8+ yrs in luxury real estate sales & marketing sells by positioning, excels at high-value closures. Under her leadership, we run high-value sales mandates end to end, from go-to-market strategy to a client experience that keeps your cash flows smooth.' },
  { name: 'Sridevi Vinjimur', photo: teamSridevi, linkedin: 'https://www.linkedin.com/in/sridevi-vinjimur-147125270/', title: 'Director of Operations', for: ['Coaching', 'Consulting', 'Realty'], bio:'With 10+ yrs across industries, most of them in real estate, Ms. Sridevi leads back-end operations at Rajiv Williams: hiring, finance, administration and client management. She brings deep expertise in branding, marketing, sales, technology, AI and digital platforms, and is the steady hand who leads the team through every challenge.'},

]

/* TEAM mapped to ChromaGrid's item shape. Every card uses the same gold
 * border/gradient rather than the multicoloured demo set, per the site's single-accent rule. */
export const TEAM_CHROMA = TEAM.map((member) => ({
  image: member.photo,
  title: member.name,
  subtitle: member.title || 'Team Rajiv Williams',
  location: member.for?.join(' · '),
  url: member.linkedin,
  bio: member.bio,
  borderColor: '#C39B53',
  gradient: 'linear-gradient(165deg, rgba(195,155,83,.22), #0B0A09 62%)',
}))

export const CREDENTIALS = ['TGRERA Licensed Realtor', "Member, Hyderabad Realtors' Association", '130+ written recommendations', 'Founder, Design Sharks, Happening hyderabad']

/* Careers - copy for /careers. */

/* Why the room is worth joining. Deliberately four, for two even rows at every breakpoint. */
export const CAREER_REASONS = [
  { title: 'Premium inventory only', body: 'You sell what the market already respects, luxury and high-ticket projects carried on exclusive mandates, not a scattered listing sheet.' },
  { title: 'Trained, not thrown in', body: 'Our coaching frameworks run in-house first. Every person on the Team RW floor is trained on the same method before they touch a live mandate.' },
  { title: 'Earnings without a ceiling', body: 'A fixed base plus an incentive structure written against closings. Higher ticket sizes mean the same effort is worth more.' },
  { title: 'Access to the top of the market', body: 'HNI and NRI buyers, developer leadership, and channel networks, all in the room from your first quarter.' },
]

/* The statement band under the intro - two lines, kept here for single-place editing. */
export const CAREER_HOOK = {
  lead: 'We don’t hire employees.',
  accent: 'We are looking for closers & leaders of tomorrow.',
}

/* Life on the floor - the full-bleed culture band. */
export const CAREER_CULTURE = {
  eyebrow: 'THE FLOOR',
  title: 'A culture of standards, not slogans.',
  body: 'Mornings are pipeline review, afternoons are site visits, and the deals that matter are worked jointly. Nobody is left alone with a negotiation they have not been prepared for.',
  cta: 'See how the floor runs',
}

// Role filters; `All` is prepended by the page. Values must match a role's `category` below.
export const CAREER_CATEGORIES = ['Sales', 'Marketing', 'Operations', 'Freelancer']

// Open roles; an empty array renders the "no openings" state.
export const CAREER_ROLES = [
  {
    title: 'Sr. Sales Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Senior',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Own high-ticket conversations end to end, from qualification and site visits through negotiation and closure, on live luxury mandates.',
    requirements: ['3+ years selling residential or commercial real estate', 'A closing record you can walk through deal by deal', 'Comfort with HNI and NRI buyers'],
  },
  {
    title: 'Pre Sales Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Entry – Junior',
    experience: '1–3 years',
    location: 'Hyderabad',
    description: 'Call and qualify property leads, schedule site visits, follow up with prospects, and keep CRM and lead status up to date for us in Hyderabad. Salary ₹20K – ₹35K.',
    requirements: [
      'Call and qualify property leads',
      'Schedule site visits',
      'Follow up with prospects',
      'Update CRM and lead status',
      '1–3 years experience',
      'Real estate experience preferred',
      'Strong communication skills',
      'Target-driven and persistent',
    ],
  },
  {
    title: 'Sales Executive',
    category: 'Sales',
    level: 'Junior – Mid',
    experience: '1-3 years',
    location: 'Hyderabad',
    description: 'Guide qualified buyers through project discovery, site visits, and follow-up while building a dependable sales pipeline.',
    requirements: ['Experience in real estate, hospitality, or consultative sales', 'Clear communication and disciplined follow-up', 'Comfort meeting clients and working toward monthly targets'],
  },
  {
    title: 'Sales Manager',
    category: 'Sales',
    level: 'Manager',
    experience: '5-8 years',
    location: 'Hyderabad',
    description: 'Run daily sales execution across lead allocation, pipeline reviews, site visits, and coaching to deliver project targets.',
    requirements: ['Experience leading a real estate sales team', 'Strong pipeline management and forecasting skills', 'Ability to coach, motivate, and hold a team accountable'],
  },
  {
    title: 'Assistant Sales Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Assistant Manager',
    experience: '3–5 years',
    location: 'Hyderabad',
    description: 'Support the sales manager on live mandates. Handle your own buyers from first call to site visit and close, and help keep the team’s follow-ups on track.',
    requirements: ['Experience in real estate or high-value consultative sales', 'Comfort running site visits and closing conversations', 'Disciplined follow-up and clear daily reporting'],
  },
  {
    title: 'Senior Sales Manager',
    category: 'Sales',
    level: 'Senior Manager',
    experience: '7-10 years',
    location: 'Hyderabad',
    description: 'Own sales strategy and revenue delivery for premium mandates, leading managers and key client conversations from launch to closure.',
    requirements: ['Proven leadership in premium real estate sales', 'A record of building and delivering high-value sales pipelines', 'Strong stakeholder management with developers and senior buyers'],
  },
  {
    title: 'Channel Partner Closing Sales Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Manager',
    experience: '5–8 years',
    location: 'Hyderabad',
    description: 'Close buyers who come through channel partners. Run the site visit, the negotiation, and the close on live mandates.',
    requirements: ['A closing record on partner-sourced luxury deals', 'Comfort working with brokers through to registration', 'Clear pipeline discipline and follow-up'],
  },
  {
    title: 'Asst. Channel Sales Manager - Commercial',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Manager',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Support channel sales on commercial inventory. Work with partners on visits, follow-up, and the close on live commercial mandates.',
    requirements: ['Experience in channel or partner-led commercial real estate sales', 'Comfort on site with brokers and commercial buyers', 'Clear follow-up through to close'],
  },
  {
    title: 'Asst. Channel Sales Manager - Residential',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Manager',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Support channel sales on residential inventory. Work with partners on visits, follow-up, and the close on live residential mandates.',
    requirements: ['Experience in channel or partner-led residential real estate sales', 'Comfort on site with brokers and home buyers', 'Clear follow-up through to close'],
  },
  {
    title: 'Asst. Sourcing Manager - Commercial',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Manager',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Source and keep channel partners active for commercial inventory. Bring brokers onto live commercial mandates and hold the weekly sourcing number.',
    requirements: ['Experience sourcing a broker network for commercial real estate', 'Relationships with brokers who work commercial inventory', 'Ability to convert introductions into active partners'],
  },
  {
    title: 'Asst. Sourcing Manager - Residential',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Manager',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Source and keep channel partners active for residential inventory. Bring brokers onto live residential mandates and hold the weekly sourcing number.',
    requirements: ['Experience sourcing a broker network for residential real estate', 'Relationships with brokers who work residential inventory', 'Ability to convert introductions into active partners'],
  },
  {
    title: 'Channel Partner Sourcing Head',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Head',
    experience: '8–12 years',
    location: 'Hyderabad',
    description: 'Build and run the channel-partner network. Find brokers, bring them onto live mandates, and keep them active.',
    requirements: ['A record of building a channel-partner network in residential sales', 'Relationships with active Hyderabad brokers', 'Ability to hire and hold a sourcing team to a number'],
  },
  {
    title: 'Channel Partner Closing Sales Head',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'Head',
    experience: '8–12 years',
    location: 'Hyderabad',
    description: 'Lead the team that closes channel-partner business. Own the partner-sourced pipeline from visit to registration.',
    requirements: ['Led a closing team on partner-sourced luxury inventory', 'A record you can walk through deal by deal', 'Comfort with developers, brokers, and senior buyers in the same conversation'],
  },
  {
    title: 'Assistant General Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'AGM',
    experience: '8–12 years',
    location: 'Hyderabad',
    description: 'Run a sales desk under the general manager. Own daily execution, manager reviews, and the number on live mandates.',
    requirements: ['Led sales managers on premium residential inventory', 'A pipeline you can account for week by week', 'Comfort coaching closers on site and in review'],
  },
  {
    title: 'General Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'GM',
    experience: '10–15 years',
    location: 'Hyderabad',
    description: 'Own sales delivery for the mandates in your charge. The managers and the revenue number sit with you.',
    requirements: ['Ran a multi-team sales floor in luxury residential sales', 'A record of revenue across more than one project', 'Clear reporting to developers and to the leadership above you'],
  },
  {
    title: 'Associate Vice President',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'AVP',
    experience: '12–16 years',
    location: 'Hyderabad',
    description: 'Lead a sales vertical. Set the plan, hold the general managers to it, and step into the conversations that decide the large deals.',
    requirements: ['Led general managers or equivalent on a luxury sales floor', 'A record across launches, not a single project', 'Judgement with developers, channel partners, and senior buyers'],
  },
  {
    title: 'Vice President',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'VP',
    experience: '14–18 years',
    location: 'Hyderabad',
    description: 'Own the sales organisation for the mandates you are given. Strategy, leadership, and the revenue number sit at this desk.',
    requirements: ['Built or run a sales organisation in premium real estate', 'A record of revenue you can explain year by year', 'Authority with developers and with your own leadership team'],
  },
  {
    title: 'Senior Vice President',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Sales',
    level: 'SVP',
    experience: '15–20 years',
    location: 'Hyderabad',
    description: 'Lead the sales practice. The vertical heads, the mandate plan, and the standard of the floor report here.',
    requirements: ['Held vice president or equivalent charge in luxury residential sales', 'A record of building the team, not only closing your own book', 'Trusted by developers on pricing, absorption, and leadership'],
  },
  {
    title: 'Brand & Account Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Mid – Senior',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Own brand relationships, campaign delivery, and account growth across premium real estate mandates.',
    requirements: ['Experience managing brand or client accounts', 'Strong campaign coordination and communication', 'Confidence presenting work to stakeholders'],
  },
  {
    title: 'Brand Strategist',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Mid – Senior',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Shape the brand narrative and positioning across project launches, campaigns, and the company identity.',
    requirements: ['Experience in brand strategy or brand management', 'Strong storytelling and positioning skills', 'Ability to translate brand thinking into campaigns'],
  },
  {
    title: 'Brand Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Manager',
    experience: '4–7 years',
    location: 'Hyderabad',
    description: 'Own the Rajiv Williams brand and the brands of the projects we market. Keep every launch, campaign, and post on brand, and work with the design, social, and sales teams to deliver it.',
    requirements: ['Experience managing a brand, ideally in real estate or a premium category', 'Strong judgement on positioning, tone, and visual identity', 'Comfort running briefs with designers, agencies, and the social team'],
  },
  {
    title: 'Digital Marketing Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Mid – Senior',
    experience: '4–8 years',
    location: 'Hyderabad',
    description: 'Lead the digital function end to end, covering channel strategy, budgets, team, and the enquiry pipeline across every project launch.',
    requirements: ['4+ years running digital marketing, with time leading a team', 'Proven ownership of paid, organic, and CRM-led funnels', 'Comfort reporting numbers to founders and developer partners'],
  },
  {
    title: 'Digital Marketing Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '3–5+ years',
    location: 'Hyderabad',
    description: 'Plan and execute digital campaigns, manage social media platforms, generate and nurture leads, and track campaign performance for us in Hyderabad.',
    requirements: [
      'Plan and execute digital campaigns',
      'Manage social media platforms',
      'Generate and nurture leads',
      'Track campaign performance',
      '3–5+ years experience',
      'Real estate experience preferred',
      'Creative and analytical mindset',
      'High energy and a growth mindset',
    ],
  },
  {
    title: 'Social Media Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '2–4+ years',
    location: 'Hyderabad',
    description: 'Plan and run the social media calendar, create reels, posts and campaigns, grow followers and engagement, and track insights for us in Hyderabad. Salary ₹30K – ₹45K.',
    requirements: [
      'Plan and run the social media calendar',
      'Create reels, posts, and campaigns',
      'Grow followers and engagement',
      'Track insights and report results',
      '2–4+ years experience',
      'Instagram, LinkedIn, and Meta Ads',
      'Content and trend awareness',
      'Real estate experience preferred',
    ],
  },
  {
    title: 'Social Media Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior',
    experience: '1–3 years',
    location: 'Hyderabad',
    description: 'Run our day-to-day social media in Hyderabad: post on schedule, help create reels and stories, reply to comments and messages, and share what is working with the team. 1–3 years of experience.',
    requirements: [
      'Post daily across our social media pages',
      'Help plan and create reels, stories, and carousels',
      'Write clear captions in simple English',
      'Reply to comments and messages on time',
      'Pass property enquiries to the sales team the same day',
      'Track reach, engagement, and followers every week',
      '1–3 years experience',
      'Instagram, Facebook, LinkedIn, and YouTube',
      'Canva and basic video editing',
      'Real estate experience preferred',
    ],
  },
  {
    title: 'Social Media Intern',
    type: 'INTERNSHIP · HYDERABAD',
    category: 'Marketing',
    level: 'Intern',
    experience: 'Internship',
    location: 'Hyderabad',
    description: 'Run our socials on the floor: reels, carousels, stories, and LinkedIn in a luxury real estate voice. Use current AI tools to draft, edit, caption, and cut faster, then publish, reply, and track what actually lands.',
    requirements: [
      'Daily posting on Instagram, LinkedIn, and YouTube Shorts',
      'Short-form video: hooks, captions, on-screen text, and simple cuts',
      'AI-assisted workflow for drafts, captions, and edits (ChatGPT, Claude, CapCut, Canva, or equivalent)',
      'Image and video generation used with taste, not spam',
      'Human captions, first comments, and comment or DM replies',
      'Hand qualified social enquiries to sales the same day',
      'Read basic analytics: reach, watch time, saves, profile visits, and what to post next',
      'Comfort with Meta Business Suite and a weekly content calendar',
      'Strong written English; Telugu or Hindi is a plus',
      'A small portfolio of personal, college, or freelance social work',
      'Onsite Hyderabad internship, 3 to 6 months, full days with the marketing desk',
    ],
  },
  {
    title: 'Content Strategist',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Mid – Senior',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Own the content calendar and editorial voice across films, social, email, and launch collateral for premium real estate mandates.',
    requirements: ['Experience planning and running content programmes', 'Sharp writing and editing across long and short form', 'Ability to brief designers, editors, and performance teams'],
  },
  {
    title: 'Performance Marketing Specialist',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Run paid acquisition across Meta, Google, and programmatic, covering bidding, creative testing, and cost per qualified lead on live mandates.',
    requirements: ['Hands-on ownership of Meta and Google Ads budgets', 'Strong grasp of attribution, CPL, and funnel metrics', 'Disciplined experimentation and reporting'],
  },
  {
    title: 'Video Editor',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '1–4 years',
    location: 'Hyderabad',
    description: 'Cut project films, reels, and brand motion content into polished stories for launches and digital channels.',
    requirements: ['Portfolio of edited video work', 'Strong command of editing and motion tools', 'Good sense of pacing, sound, and colour'],
  },
  {
    title: 'Human Resources',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Build a dependable employee experience across hiring, onboarding, people operations, and team culture.',
    requirements: ['Experience across HR operations and recruitment', 'Strong communication and discretion', 'Careful handling of people processes'],
  },
  {
    title: 'HR Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Executive',
    experience: '3+ years',
    location: 'Hyderabad',
    description: 'Run day-to-day HR for the team: end-to-end recruitment and hiring, onboarding and employee records, attendance, leave and payroll inputs, and employee engagement and policies.',
    requirements: ['3+ years of HR experience', 'MBA / PG in HR preferred', 'Good communication skills', 'Real estate experience preferred'],
  },
  {
    title: 'Executive Assistant (EA)',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Junior – Mid',
    experience: '2–3 years',
    location: 'Hyderabad',
    description: 'Manage the calendar and meetings, prepare for client meetings and keep notes, handle research, SOWs and presentations, and follow up with teams.',
    requirements: ['Organised and good with details', 'Uses AI tools in daily work', 'Strong communication', 'Real estate background preferred'],
  },
  {
    title: 'Jr. Operations Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Junior',
    experience: '2–4 years',
    location: 'Hyderabad',
    description: 'Research and prepare project SOWs, prepare for client meetings and keep notes, coordinate with teams and vendors, and update trackers and follow up.',
    requirements: ['Research mindset', 'Uses AI tools in daily work', 'Clear communication', 'Real estate background preferred'],
  },
  {
    title: 'Head of Human Resources',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Head',
    experience: '10–15 years',
    location: 'Hyderabad',
    description: 'Lead people strategy end to end: hiring, culture, performance, and HR systems. Title varies by organisation; this seat is the same as CHRO or Chief Officer - People and Culture in many firms.',
    requirements: [
      'Head of HR or equivalent people leadership experience',
      'Ownership of recruitment, onboarding, performance, and employee relations',
      'Judgement with founders and senior leadership on culture and structure',
    ],
  },
  {
    title: 'CHRO',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'CHRO',
    experience: '12–18 years',
    location: 'Hyderabad',
    description: 'Chief Human Resources Officer seat. Own people strategy, leadership talent, culture, and HR governance. Same senior people role organisations may also call Head of Human Resources or Chief Officer - People and Culture.',
    requirements: [
      'CHRO or Head of HR track record',
      'Built or scaled people systems across hiring, performance, and culture',
      'Comfort advising leadership on organisation design and people risk',
    ],
  },
  {
    title: 'Chief Officer - People and Culture',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Chief Officer',
    experience: '12–18 years',
    location: 'Hyderabad',
    description: 'Lead People and Culture at chief-officer level. Hiring standards, employee experience, and the culture of the floor sit here. Equivalent senior seat to Head of Human Resources or CHRO, depending on the organisation.',
    requirements: [
      'Chief people / culture leadership experience',
      'A record of shaping culture alongside hiring and performance systems',
      'Ability to partner with founders and functional heads',
    ],
  },
  {
    title: 'Accounts & Finance Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Keep the commercial engine precise through disciplined reporting, reconciliations, payables, and financial coordination.',
    requirements: ['Experience in accounts or finance operations', 'Comfort with reconciliations, reporting, and documentation', 'Strong attention to detail and confidentiality'],
  },
  {
    title: 'Finance & Account Manager',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Manager',
    experience: '3–6 years',
    location: 'Hyderabad',
    description: 'Own billing and payment follow-ups, P&L and cashflow, payroll, vendor coordination, and the accounting records that leadership reads from.',
    requirements: ['3+ years in accounts or finance', 'Tally and comfort with everyday finance tools', 'Hindi and Telugu, and flexibility to travel', 'Real estate experience preferred'],
  },
  {
    title: 'CRM Executive',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Junior',
    experience: '1–3 years',
    location: 'Hyderabad',
    description: 'Manage bookings and client records, handle agreements and documents, follow up on payments, and see each customer through a smooth handover, for us in Hyderabad. Salary and incentives: industry-leading.',
    requirements: ['1–3 years of CRM experience, real estate CRM preferred', 'Comfort with MS Excel and CRM software', 'Good communication skills'],
  },
  {
    title: 'GM - CRM',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'GM',
    experience: '10-15 years',
    location: 'Hyderabad',
    description: 'Run the CRM desk at general-manager level. Own the process, the team, and the numbers leadership reads from.',
    requirements: ['Led a CRM or customer-operations team at GM level', 'A record of SOPs, KPI frameworks, and dashboards that a floor actually uses', 'Comfort reporting to senior leadership on lifecycle and revenue'],
  },
  {
    title: 'VP - Customer Experience & Post-Sales Operations',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'VP',
    experience: '12-16 years',
    location: 'Hyderabad',
    description: 'Own customer experience and post-sales at vice-president level. From handover through after-sales, the standard of the desk sits with you.',
    requirements: ['Vice-president charge of customer experience or post-sales', 'A record of running handover, after-sales, and stakeholder reporting', 'Judgement with senior leadership and with the floor'],
  },
  {
    title: 'Head of CRM & Customer Experience',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Head',
    experience: '8-12 years',
    location: 'Hyderabad',
    description: 'Own CRM and the customer experience after first contact. Process, SOPs, and the quality of every follow-up sit here.',
    requirements: ['Headed CRM or customer-experience operations', 'Clear ownership of lifecycle, handover, and service standards', 'Ability to partner across sales, marketing, and leadership'],
  },
  {
    title: 'CRM, Customer Experience and Business Operations Leader',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Leader',
    experience: '8-12 years',
    location: 'Hyderabad',
    description: 'Lead CRM, customer experience, and business operations as one desk. Process, the team, and the customer lifecycle sit with you.',
    requirements: ['Lead and develop a cross-functional team of up to 30', 'Establish CRM processes, SOPs, KPI frameworks, and management dashboards', 'Strengthen customer lifecycle management, revenue governance, and operational efficiency', 'Partner with senior leadership on performance and customer experience'],
  },
  {
    title: 'Management Trainee',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Operations',
    level: 'Entry – Junior',
    experience: '0–2 years',
    location: 'Hyderabad',
    description: 'Support day-to-day business operations, assist the sales and marketing teams, coordinate with clients and team members, and learn real estate sales and management.',
    requirements: ['Support day-to-day business operations', 'Assist the sales and marketing teams', 'Coordinate with clients and team members', 'Learn real estate sales and management', 'Real estate exposure preferred, not required', 'Good communication and interpersonal skills', 'High energy and a growth mindset'],
  },
  {
    title: 'Web Developer',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Build and improve the digital experiences that bring our projects, services, and brand to life online.',
    requirements: ['Experience with modern frontend development', 'Strong eye for responsive visual detail', 'Comfort working with APIs and content systems'],
  },
  {
    title: 'Graphic Designer',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Create the visual language for project launches, social content, presentations, and the brand system.',
    requirements: ['Strong portfolio across digital and print design', 'Confidence with common design tools', 'An eye for premium visual craft'],
  },
  {
    title: 'AI Video Editor',
    type: 'FREELANCE · REMOTE',
    category: 'Freelancer',
    level: 'Junior – Mid',
    experience: '1–4 years',
    location: 'Remote',
    description: 'Cut project films, reels, and launch clips with AI-assisted editing. Remote freelance, brief to delivery.',
    requirements: ['Portfolio of edited or AI-assisted video work', 'Comfort with editing tools and current AI video workflows', 'Good sense of pacing, sound, and a brief'],
  },
  {
    title: 'Motion Graphic Designer',
    type: 'FREELANCE · REMOTE',
    category: 'Freelancer',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Remote',
    description: 'Turn project stories and brand campaigns into polished motion content. Remote freelance, brief to delivery.',
    requirements: ['Portfolio of motion or video work', 'Strong command of animation and editing tools', 'Good sense of timing, composition, and sound'],
  },
  {
    title: 'SEO Specialist',
    type: 'FULL-TIME · HYDERABAD',
    category: 'Marketing',
    level: 'Junior – Mid',
    experience: '2–5 years',
    location: 'Hyderabad',
    description: 'Grow qualified discovery through technical SEO, content optimisation, and measurable search performance.',
    requirements: ['Hands-on technical and on-page SEO experience', 'Comfort with analytics and search tools', 'Ability to turn data into clear actions'],
  },
]

/* The hiring process, stated plainly. */
export const CAREER_PROCESS = [
  { n: '01', title: 'Application', body: 'Send your profile with the role named. Every application is read.' },
  { n: '02', title: 'Screening call', body: 'A twenty-minute conversation on your record and what you want next.' },
  { n: '03', title: 'Working session', body: 'A live pitch or a real scenario from the floor. We watch how you think.' },
  { n: '04', title: 'Offer & onboarding', body: 'Terms, incentive structure, and a two-week induction into the frameworks.' },
]

/* Résumé data - carried over from the previous site's Resume page. */

/* `location` dropped since every role is Hyderabad-based; stated once instead.
 * `phase` groups roles into the arc EXPERIENCE_PHASES defines (most recent first). */
export const EXPERIENCE = [
  { company: 'Rajiv Williams · Luxury Sales Mastery', role: 'Luxury Sales Mentor · Coach & Consultant', phase: 'practice', current: true },
  { company: 'Dezign Shark', role: 'Business Owner', phase: 'practice' },
  { company: 'Tejase Developers', role: 'Sales Mentor', phase: 'advisory' },
  { company: 'IRA Realty India', role: 'Sales & Marketing Mentor', phase: 'advisory' },
  { company: 'TAR Group', role: 'Organizational Mentor', phase: 'advisory' },
  { company: 'Suchirindia', role: 'Business Mentor', phase: 'advisory' },
  { company: 'Ornate Interiors', role: 'Strategic Partner', phase: 'advisory' },
  { company: 'Landmark Group India', role: 'Organizational Mentor', phase: 'advisory' },
  { company: 'Avani Projects', role: 'Strategic Partner', phase: 'advisory' },
  { company: 'Magnifiq Properties', role: 'Strategic Partner', phase: 'advisory' },
  { company: 'PVR Developers India', role: 'Director, Sales, Marketing & Business Development', phase: 'leadership' },
  { company: 'Systel', role: 'Operations & Client Relations Manager', phase: 'foundations' },
  { company: 'Dell', role: 'Sr. Process Executive', phase: 'foundations' },
]

/* The four stages of the track, most recent first. `dense` phases render as a
 * compact two-column grid - the eight advisory mandates would otherwise dominate by sheer count. */
export const EXPERIENCE_PHASES = [
  { key: 'practice', label: 'The practice today', note: 'Independent coaching & consulting' },
  { key: 'advisory', label: 'Mentoring & advisory', note: 'Retained across eight developer and design businesses', dense: true },
  { key: 'leadership', label: 'Developer sales leadership', note: 'Owning the number, not advising on it' },
  { key: 'foundations', label: 'Enterprise foundations', note: 'Where the process discipline came from' },
]

export const ASSOCIATIONS = [
  { name: 'Hyderabad Realtors Association', role: 'Member' },
  { name: 'National Association of Realtors (India)', role: 'Member' },
  { name: 'TGRERA', role: 'Licensed Realtor' },
  { name: 'Dezign Shark', role: 'Founder', href: 'https://dezignshark.com/' },
  { name: 'Happening Hyderabad', role: 'Owner', desc: "Curated community of GCC around 86,000+ of active followers", href: 'https://www.linkedin.com/company/hyderabad1st/' },
]

/* Project portfolio - the luxury inventory Rajiv's team has represented,
 * mentored on, or held mandates for across Hyderabad. */

/**
 * The territory map. `x`/`y` are percentages on a 100×100 canvas, roughly matching where each
 * locality sits relative to the others (west corridor on the left, airport side bottom right,
 * Uppal far right). SCHEMATIC only, not to scale and not survey coordinates.
 */
export const LOCALITIES = [
  { name: 'Shankarpally', x: 6, y: 26 },
  { name: 'Mokila', x: 19, y: 36 },
  { name: 'Kollur', x: 30, y: 10 },
  { name: 'Neopolis', x: 34, y: 27 },
  { name: 'Gandipet', x: 31, y: 52 },
  { name: 'Kokapet', x: 44, y: 41 },
  { name: 'Manchirevula', x: 43, y: 58 },
  { name: 'Raidurgam', x: 50, y: 16 },
  { name: 'Narsingi', x: 57, y: 49 },
  { name: 'Financial District', x: 56, y: 31 },
  { name: 'Puppalaguda', x: 68, y: 41 },
  { name: 'HITEC City', x: 64, y: 8 },
  { name: 'Shaikpet', x: 76, y: 22 },
  { name: 'APPA Junction', x: 60, y: 64 },
  { name: 'Tukkuguda', x: 90, y: 74 },
  { name: 'Mamidipally', x: 76, y: 84 },
  { name: 'Tellapur', x: 25, y: 14 },
  { name: 'Gaganpahad', x: 74, y: 70 },
  { name: 'Gopanpally', x: 42, y: 20 },
  { name: 'Jubilee Hills', x: 86, y: 14 },
  { name: 'Shamshabad', x: 64, y: 86 },
  { name: 'Thummaloor', x: 96, y: 88 },
  { name: 'Uppal', x: 97, y: 30 },
]

/** Collapses sub-localities and alternate spellings to one node per real place. */
export const AREA_TO_LOCALITY = {
  'Kokapet': 'Kokapet',
  'Golden Mile, Kokapet': 'Kokapet',
  'Neopolis': 'Neopolis',
  'Neopolis, Kokapet': 'Neopolis',
  'Financial District': 'Financial District',
  'Narsingi, Financial District': 'Narsingi',
  'Narsingi': 'Narsingi',
  'Raidurg - Gachibowli': 'Raidurgam',
  'Raidurgam': 'Raidurgam',
  'Green Hills Road, HITEC City': 'HITEC City',
  'HITEC City': 'HITEC City',
  'Shaikpet': 'Shaikpet',
  'Kollur': 'Kollur',
  'Mokila': 'Mokila',
  'Manchirevula': 'Manchirevula',
  'Gandipet': 'Gandipet',
  'Puppalaguda': 'Puppalaguda',
  'Shankarpally': 'Shankarpally',
  'APPA Junction': 'APPA Junction',
  'TGSPA Junction': 'APPA Junction',
  'Tukkuguda': 'Tukkuguda',
  'Mamidipally': 'Mamidipally',
  'Tellapur': 'Tellapur',
  'Gaganpahad': 'Gaganpahad',
  'Gaganpahad, Rajendranagar Mandal': 'Gaganpahad',
  'Gopanpally': 'Gopanpally',
  'Velimela / Tellapur': 'Tellapur',
  'Narsingi / Golconda': 'Narsingi',
  'Nanakramguda': 'Financial District',
  'Raidurg': 'Raidurgam',
  'Osman Nagar, Tellapur': 'Tellapur',
  'Tellapur, Gopanpally': 'Tellapur',
  'Jubilee Hills': 'Jubilee Hills',
  'Shamshabad': 'Shamshabad',
  'Thummaloor': 'Thummaloor',
  'Uppal': 'Uppal',
}

/** Maps free-text `location` strings from the API onto the curated locality keys. */
const LOCATION_TO_LOCALITY = {
  'neopolis': 'Neopolis',
  'kokapet': 'Kokapet',
  'financial district': 'Financial District',
  'nanakramguda': 'Financial District',
  'narsingi': 'Narsingi',
  'raidurg': 'Raidurgam',
  'rai durg': 'Raidurgam',
  'gachibowli': 'Raidurgam',
  'green hills': 'HITEC City',
  'hitec city': 'HITEC City',
  'shaikpet': 'Shaikpet',
  'kollur': 'Kollur',
  'tellapur': 'Tellapur',
  'mokila': 'Mokila',
  'manchirevula': 'Manchirevula',
  'gandipet': 'Gandipet',
  'puppalaguda': 'Puppalaguda',
  'shankarpally': 'Shankarpally',
  'appa junction': 'APPA Junction',
  'tspa': 'APPA Junction',
  'tgpa': 'APPA Junction',
  'appa': 'APPA Junction',
  'tukkuguda': 'Tukkuguda',
  'mamidpally': 'Mamidipally',
  'mamidipally': 'Mamidipally',
  'gaganpahad': 'Gaganpahad',
  'rajendranagar': 'Gaganpahad',
  'gopanpally': 'Gopanpally',
  'velimela': 'Tellapur',
  'osman nagar': 'Tellapur',
  'jubilee hills': 'Jubilee Hills',
  'shamshabad': 'Shamshabad',
  'thummaloor': 'Thummaloor',
  'uppal': 'Uppal',
}

/**
 * Best-effort: resolve a raw API `location` string to a LOCALITIES node name.
 * Returns null for anything unrecognised — an unresolved project is left off the
 * map entirely (still counted in totals) rather than dumped into a wrong locality,
 * which is what a "default to Kokapet" fallback used to do.
 */
export function resolveLocality(location = '') {
  const text = String(location).toLowerCase()
  for (const [key, ls] of Object.entries(LOCATION_TO_LOCALITY)) {
    if (text.includes(key)) return ls
  }
  return null
}

export const PROJECTS = [
  { name: 'Acasa', area: 'Kokapet', status: 'Active' },
  { name: 'Amaris', area: 'Financial District', status: 'Active' },
  { name: 'Promenade Villas', area: 'Kollur', status: 'Active' },
  { name: 'Aparna One', area: 'Shaikpet', status: 'Active' },
  { name: 'Niche', area: 'Shaikpet', status: 'Active' },
  { name: 'Palatium', area: 'APPA Junction', status: 'Ready for Interiors' },
  { name: 'Rainbow Waters', area: 'Raidurg - Gachibowli', status: 'Under Construction' },
  { name: 'Megaleio', area: 'APPA Junction', status: 'Under Construction' },
  { name: 'Villa Verde', area: 'Green Hills Road, HITEC City', status: 'Mandate' },
  { name: 'MSN One', area: 'Neopolis', status: 'Mandate' },
  { name: 'Skymarq', area: 'Puppalaguda', status: 'Mandate' },
  { name: 'CINQ', area: 'Financial District', status: 'Mandate' },
  { name: 'Sylvanor', area: 'Mokila', status: 'Mandate' },
  { name: 'Iris', area: 'Raidurgam', status: 'Under Construction' },
  { name: 'Trilight', area: 'Golden Mile, Kokapet', status: 'Mandate' },
  { name: 'Skyline', area: 'Financial District', status: 'Under Construction' },
  { name: 'Songs of the Sun', area: 'Nanakramguda', status: 'Under Construction' },
  { name: 'Rise With 9', area: 'Kokapet', status: 'Under Construction' },
  { name: 'Bayleaf', area: 'Manchirevula', status: 'Under Construction' },
  { name: 'Yula Globus', area: 'Kokapet', status: 'Under Construction' },
  { name: 'Sage', area: 'Kollur', status: 'Mandate' },
  { name: 'Bridge Epsilon', area: 'Tukkuguda', status: 'Mandate' },
  { name: 'Allura', area: 'Kokapet', status: 'Mandate' },
  { name: 'Luxury Park II', area: 'Mamidipally', status: 'Mandate' },
  { name: 'ONE OAK', area: 'Manchirevula', status: 'Mandate' },
  { name: 'The Twins', area: 'Puppalaguda', status: 'Mandate' },
  { name: 'IQON West', area: 'Shankarpally', status: 'Mandate' },
  { name: 'Konak', area: 'Shankarpally', status: 'Mandate' },
  { name: 'NSL East Luxoria', area: 'Uppal', status: 'Mandate' },
  { name: 'Evara', area: 'Terpole, Sangareddy', status: 'Mandate' },
  { name: 'DSR Altitudes', area: 'Osman Nagar, Tellapur', status: 'Mandate' },
  { name: 'Auro Anantha', area: 'Raidurg', status: 'Mandate' },
  { name: 'Som Boulevard', area: 'Mokila', status: 'Mandate' },
  { name: 'Godrej Epoque', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'Brigade Barcelona', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'Cascades', area: 'Neopolis', status: 'Mandate' },
  { name: 'Bliss in the Woods', area: 'Tukkuguda', status: 'Mandate' },
  { name: 'Mirai Mist', area: 'Kokapet', status: 'Mandate' },
  { name: 'High9', area: 'Tellapur', status: 'Under Construction' },
  { name: 'IWA', area: 'Puppalaguda', status: 'Mandate' },
  { name: 'Prestige Clairemont', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'Alekhya Rise', area: 'Narsingi', status: 'Mandate' },
  { name: 'Dukes Deevyashakti', area: 'Kokapet', status: 'Mandate' },
  { name: 'Sree Varaaha Aurum', area: 'Nanakramguda', status: 'Mandate' },
  { name: 'DSR Ciel', area: 'Gopanpally', status: 'Mandate' },
  { name: 'Vantage', area: 'Manchirevula', status: 'Mandate' },
  { name: 'Amora', area: 'Narsingi', status: 'Mandate' },
  { name: 'Prestige Golden Grove', area: 'Velimela / Tellapur', status: 'Mandate' },
  { name: 'Amaracasa', area: 'Mokila', status: 'Mandate' },
  { name: 'Srivari Meadows', area: 'Mokila', status: 'Mandate' },
  { name: 'Alora', area: 'Mokila', status: 'Mandate' },
  { name: 'Aika', area: 'Kokapet', status: 'Mandate' },
  { name: 'Aranya', area: 'Manchirevula', status: 'Mandate' },
  { name: 'Eka One', area: 'Kokapet', status: 'Mandate' },
  { name: 'Sonthalia', area: 'Kokapet', status: 'Mandate' },
  { name: 'Issara Belmond', area: 'Shamshabad', status: 'Mandate' },
  { name: 'Vanamaali', area: 'Thummaloor', status: 'Mandate' },
  { name: 'Pavani Mirai', area: 'Puppalaguda', status: 'Mandate' },
  { name: 'SAS Crown', area: 'Kokapet', status: 'Mandate' },
  { name: 'Trump Towers', area: 'Kokapet', status: 'Mandate' },
  { name: 'Western Marina', area: 'Puppalaguda', status: 'Mandate' },
  { name: 'Brigade Gateway', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'The World', area: 'Jubilee Hills', status: 'Mandate' },
  { name: 'My Home Avali', area: 'Tellapur, Gopanpally', status: 'Mandate' },
  { name: 'Anvita Ivana', area: 'Kollur', status: 'Mandate' },
  { name: 'Hallmark Pinnacle', area: 'Kollur', status: 'Mandate' },
  { name: 'Hallmark 5A', area: 'Kollur', status: 'Mandate' },
  { name: 'Hallmark Vesta', area: 'Kollur', status: 'Mandate' },
  { name: 'Radhey Raaga', area: 'Kollur', status: 'Mandate' },
  { name: 'Radhey Skye', area: 'Kollur', status: 'Mandate' },
  { name: 'Mayfair Sunrise', area: 'Kollur', status: 'Mandate' },
  { name: 'Myra', area: 'Kollur', status: 'Mandate' },
  { name: 'My Home Apas', area: 'Kokapet', status: 'Mandate' },
  { name: 'My Home Nishada', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'Rajapushpa Aurelia', area: 'Tellapur', status: 'Mandate' },
  { name: 'Rajapushpa Pristinia', area: 'Kokapet', status: 'Mandate' },
  { name: 'Aparna Sarovar Zicon', area: 'Nallagandla', status: 'Mandate' },
  { name: 'Aparna Sarovar Towers', area: 'Nallagandla', status: 'Mandate' },
  { name: 'Rolling Meadows', area: 'Tukkuguda', status: 'Mandate' },
  { name: 'My Home 99', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'Sattva Lakeridge', area: 'Neopolis, Kokapet', status: 'Mandate' },
  { name: 'GHR Callisto', area: 'Kollur', status: 'Mandate' },
  { name: 'Poulomi Palazzo', area: 'Kokapet', status: 'Mandate' },
  { name: 'Rajapushpa Imperia', area: 'Tellapur', status: 'Mandate' },
  { name: 'Aparna NewLands', area: 'Tellapur', status: 'Mandate' },
  { name: 'Kolla Luxor Exclusive', area: 'Miyapur & Nizampet', status: 'Mandate' },
  { name: 'AR Homes Rise', area: 'Kollur', status: 'Mandate' },
  { name: 'Vertex Kingston Park', area: 'Nallagandla', status: 'Mandate' },
  { name: 'IRA Miracle', area: 'Kollur', status: 'Mandate' },
  { name: 'IRA Aspiration', area: 'Kollur', status: 'Mandate' },
  { name: 'Vajra West City', area: 'Osman Nagar, Tellapur', status: 'Mandate' },
]
