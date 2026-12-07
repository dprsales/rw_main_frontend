/**
 * Happening Hyderabad landing copy.
 * Strip stats: LinkedIn Page snapshot (CapSight pack, 30 Nov 2026). Organic 90-day window 31 Aug-28 Nov 2026.
 */

export const HH_LINKEDIN_COMPANY = 'https://www.linkedin.com/company/81870140/'

export const HH_WHATSAPP = 'https://wa.me/919549546568'

export const HH_HERO_VIDEO = '/happeninghyderabad/hero.mp4'

export const HH_HERO_POSTER = '/happeninghyderabad/hero-poster.jpg'

export const HH_PAGE_LOGO = '/happeninghyderabad/hh-page-logo.png?v=2'

export const HH_HERO = {
  pill: '88k+ followers on LinkedIn · 5 lakh+ organic impressions every 90 days',
  titleLead: 'Reach the people who',
  rotating: [
    'build Hyderabad.',
    'buy its best addresses',
    'run its boardrooms.',
    'move its money.',
    "decide what's next.",
  ],
  brand: 'Happening Hyderabad',
  sub: "is the LinkedIn feed the city's professionals, investors and city-builders read every day. Put your project, launch or brand inside the story they already trust.",
  primaryCta: 'Feature your brand',
  secondaryCta: "Read today's stories",
  strip: [
    { value: '88K+', label: 'Followers' },
    { value: '523,522', label: 'Impressions · 90 days' },
    { value: '7 DAYS', label: 'A week' },
  ],
}

export const HH_TICKER = [
  'LIVE · Musi rejuvenation: what changes along the riverfront',
  'Metro Phase 2 corridors, mapped',
  'West corridor: why Kokapet & Tellapur keep trending',
  'Regional Ring Road: the next growth belt',
  'New tech campuses and what they bring',
  'This weekend in Hyderabad',
]

export const HH_STORIES = {
  kicker: '01 · The city, decoded',
  heading: 'Stories that explain',
  headingAccent: 'where Hyderabad is headed.',
  lede: 'No noise. No clickbait. Every post is researched, checked and designed to be understood in ten seconds.',
  items: [
    {
      n: 'No. 01',
      tag: 'Infrastructure',
      title: 'The Musi is coming back, and the city will rearrange around it.',
      text: 'What river rejuvenation means for the neighbourhoods, commutes and land along its banks.',
      image: '/happeninghyderabad/posts/musi-river-ai-transformation.jpg',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7476831748320985089',
      tone: 'warm',
    },
    {
      n: 'No. 02',
      tag: 'Mobility',
      title: 'Metro Phase 2, explained in one scroll.',
      text: 'The new corridors, the areas they connect and the commutes they could cut.',
      image: '/happeninghyderabad/posts/metro-phase-2-two-bidders.jpg',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7520439459327270912',
      tone: 'deep',
    },
    {
      n: 'No. 03',
      tag: 'Real estate',
      title: 'Why everyone is looking west.',
      text: 'Kokapet, Neopolis and Tellapur: the demand story behind Hyderabad’s skyline.',
      image: '/happeninghyderabad/posts/raidurgam-thub-skywalk.jpg',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7426668033126973441',
      tone: 'bright',
    },
  ],
}

export const HH_TOPICS = [
  { a: 'Infrastructure', b: 'decoded' },
  { a: 'Real estate', b: 'explained' },
  { a: 'Business', b: 'tracked' },
  { a: 'City life', b: 'celebrated' },
]

export const HH_BEATS = {
  kicker: '02 · Our beats',
  heading: 'Six beats.',
  headingAccent: 'One city.',
  lede: 'From flyovers to food streets, we follow the forces reshaping how Hyderabad lives, works and invests.',
  items: [
    { n: '01', title: 'Infrastructure', text: 'Metro, ORR, RRR, flyovers and the river. Tracked from announcement to opening day.' },
    { n: '02', title: 'Real estate', text: 'Micro-markets, launches and the signals that matter to buyers and investors.' },
    { n: '03', title: 'Business & tech', text: "The companies, campuses and capital shaping Hyderabad's economy." },
    { n: '04', title: 'Policy', text: 'Government decisions, translated into what they mean for you.' },
    { n: '05', title: 'City life', text: 'Food, culture and weekends. The Hyderabad that people actually live in.' },
    { n: '06', title: 'Data stories', text: 'Numbers turned into visuals people save, share and quote.' },
  ],
}

export const HH_MAP = {
  kicker: '03 · On the map',
  heading: 'Every corner.',
  headingAccent: 'Every corridor.',
  lede: 'Our radar sweeps all of Hyderabad, from the core to the growth edges. Pick a zone to see the neighbourhoods we track.',
  zones: [
    {
      name: 'West corridor',
      note: 'neighbourhoods on the growth corridor',
      areas: ['Kokapet', 'Neopolis', 'Financial District', 'Gachibowli', 'HITEC City', 'Madhapur', 'Kondapur', 'Tellapur', 'Narsingi', 'Mokila'],
      pts: [
        [132.8, 362.2],
        [136.9, 360.2],
        [138.9, 354.1],
        [140.9, 344.0],
        [153.1, 342.0],
        [157.1, 339.9],
        [145.0, 333.8],
        [112.5, 335.9],
        [145.0, 366.3],
        [88.2, 348.0],
      ],
      lab: [135, 319],
    },
    {
      name: 'Central',
      note: 'neighbourhoods at the heart of the city',
      areas: ['Jubilee Hills', 'Banjara Hills', 'Hussain Sagar', 'Begumpet', 'Ameerpet'],
      pts: [
        [165.2, 348.0],
        [177.4, 354.1],
        [189.6, 352.1],
        [187.5, 342.0],
        [181.5, 345.2],
      ],
      lab: [180, 328],
    },
    {
      name: 'Old City & Musi',
      note: 'neighbourhoods along the river',
      areas: ['Charminar', 'Old City', 'Musi Riverfront', 'Chandrayangutta'],
      pts: [
        [191.2, 376.0],
        [187.5, 380.5],
        [201.7, 371.5],
        [197.7, 400.7],
      ],
      lab: [194, 357],
    },
    {
      name: 'East',
      note: 'neighbourhoods on the eastern side',
      areas: ['Uppal', 'LB Nagar', 'Pocharam', 'Ghatkesar'],
      pts: [
        [226.0, 360.2],
        [222.0, 380.5],
        [258.5, 348.0],
        [274.7, 339.9],
      ],
      lab: [245, 325],
    },
    {
      name: 'North & South',
      note: 'neighbourhoods on the growth edges',
      areas: ['Kompally', 'Medchal', 'Shamshabad', 'Adibatla'],
      pts: [
        [197.7, 303.4],
        [193.6, 267.0],
        [161.2, 421.0],
        [213.9, 429.1],
      ],
      lab: [191, 253],
    },
  ],
}

export const HH_FORMATS = {
  kicker: '04 · In your feed',
  heading: 'Made to stop',
  headingAccent: 'the scroll.',
  lede: 'Stories in the Happening Hyderabad style: one signature look, recognisable in a second, worth saving for later.',
  formatsLabel: 'Formats',
  formats: [
    { title: 'News creatives', text: "The day's big update in one bold visual." },
    { title: 'Carousels', text: 'Swipe-through explainers that go deep.' },
    { title: 'Reels', text: 'The city in motion, in under a minute.' },
    { title: 'Area guides', text: 'Neighbourhood snapshots for buyers and movers.' },
    { title: 'Weekly wrap', text: 'Seven days of Hyderabad, in one post.' },
  ],
  posts: [
    {
      kind: 'News creative',
      tag: 'Infra',
      caption: 'The Musi is getting a second life. Here’s what rejuvenation means for the neighbourhoods along its banks.',
      title: 'Musi Riverfront: the city’s next big transformation',
      ribbon: 'Musi Rejuvenation',
      bg: 'radial-gradient(120% 80% at 50% 0%, #3D2F12, #0A0805 70%)',
      facts: [
        { k: 'Zone', v: 'Old City' },
        { k: 'Theme', v: 'Riverfront' },
        { k: 'Focus', v: 'Revival' },
      ],
    },
    {
      kind: 'Carousel',
      tag: 'Metro',
      caption: 'Swipe through the Metro Phase 2 corridors and the areas they will connect.',
      title: 'Metro Phase 2: the corridors, explained',
      ribbon: 'Mobility',
      bg: 'radial-gradient(120% 80% at 50% 0%, #2B2010, #080705 70%)',
      facts: [
        { k: 'Type', v: 'Metro rail' },
        { k: 'Phase', v: 'Two' },
        { k: 'Impact', v: 'Commutes' },
      ],
    },
    {
      kind: 'News creative',
      tag: 'Realty',
      caption: 'Why buyers and builders keep looking west: the story behind Kokapet, Neopolis and Tellapur.',
      title: 'The west corridor keeps rising',
      ribbon: 'Kokapet · Neopolis · Tellapur',
      bg: 'radial-gradient(120% 80% at 50% 0%, #4A3816, #0A0805 70%)',
      facts: [
        { k: 'Zone', v: 'West' },
        { k: 'Segment', v: 'Luxury' },
        { k: 'Trend', v: 'Rising' },
      ],
    },
    {
      kind: 'Area guide',
      tag: 'Growth',
      caption: "The Regional Ring Road could shape Hyderabad’s next growth belt. Here’s what to watch.",
      title: 'Regional Ring Road: the next growth belt',
      ribbon: 'RRR',
      bg: 'radial-gradient(120% 80% at 50% 0%, #3D2F12, #080705 70%)',
      facts: [
        { k: 'Type', v: 'Ring road' },
        { k: 'Belt', v: 'Outer' },
        { k: 'Watch', v: 'Land' },
      ],
    },
  ],
}

export const HH_PROCESS = {
  kicker: '05 · How a story is made',
  heading: 'From headline to',
  headingAccent: '"I had no idea."',
  items: [
    {
      n: '1',
      title: 'Research',
      text: 'We start with the source: official releases, filings and on-ground context, not the forward.',
    },
    {
      n: '2',
      title: 'Design',
      text: 'Every story becomes one clear creative, built in our signature style so it is recognised in a scroll.',
    },
    {
      n: '3',
      title: 'Distribute',
      text: 'Published at the right hour, to an audience of professionals, investors and city-builders.',
    },
  ],
}

export const HH_STATS = [
  { to: 88, suffix: 'k+', label: 'Followers on LinkedIn' },
  { to: 523522, label: 'Organic impressions (90 days)' },
  { to: 7, suffix: ' days', label: 'A week of fresh city stories' },
]

export const HH_QUOTE = {
  textBefore: "Hyderabad isn't just growing.",
  textAccent: "It's being rewritten",
  textAfter: 'street by street, tower by tower. We are here to write it down.',
  attribution: 'The Happening Hyderabad desk',
}

export const HH_PARTNER = {
  kicker: '06 · Partnerships',
  heading: "Don't advertise to the city.",
  headingAccent: 'Become its story.',
  lede: "For developers, brands and launches that want to reach Hyderabad's decision-makers, in a voice they already trust.",
  cta: 'Request the partnership deck',
  enquire: 'Enquire',
  items: [
    {
      n: 'i.',
      title: 'Feature stories',
      text: 'Your project or launch, told as a Happening Hyderabad story.',
    },
    {
      n: 'ii.',
      title: 'Campaign series',
      text: "A run of posts that keeps your brand in the city’s feed for weeks.",
    },
    {
      n: 'iii.',
      title: 'Launch coverage',
      text: 'Countdown, launch-day and follow-up content around your big moment.',
    },
    {
      n: 'iv.',
      title: 'Performance reports',
      text: 'Clear reach and engagement numbers after every campaign.',
    },
  ],
}

export const HH_FAQ = {
  kicker: '07 · Questions',
  heading: 'Good to',
  headingAccent: 'know.',
  items: [
    {
      q: 'What is Happening Hyderabad?',
      a: "A LinkedIn-first media page that turns Hyderabad’s biggest developments (infrastructure, real estate, business and city life) into clear, visual stories.",
    },
    {
      q: 'Who follows the page?',
      a: 'Professionals, investors, home buyers, founders and anyone who wants to understand where the city is headed.',
    },
    {
      q: 'Can my brand or project be featured?',
      a: 'Yes. We create feature stories, campaign series and launch coverage for developers and brands. Request the partnership deck and we’ll share options.',
    },
    {
      q: 'How do I share a story idea?',
      a: 'Drop your email in the form below or message the page on LinkedIn. We read everything.',
    },
  ],
}

export const HH_CLOSE = {
  heading: "Hyderabad won't wait.",
  headingAccent: 'Neither should you.',
  lede: "Follow along for daily stories, or tell us about your project. We'll come back with ideas.",
  emailPlaceholder: 'you@company.com',
  getInTouch: 'Get in touch',
  sending: 'Sending...',
  sent: 'Check your inbox. The brief link is on its way.',
  cta: 'Start the brief',
  stroke: 'HAPPENING HYD',
}

export const HH_FORM = {
  heading: 'Feature brief',
  note:
    'Three short steps: who you are, what to feature, and a short story line. Logos, bios and production details come later if we go ahead.',
  thanks: 'Thank you. Your brief is with our team.',
  whatsappLabel: 'Chat on WhatsApp',
  send: 'Send brief',
  sending: 'Sending...',
}

export const HH_CLOSING = {
  linkedInCta: 'Message on LinkedIn',
  whatsappLabel: 'WhatsApp +91 95495 46568',
}
