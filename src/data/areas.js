/**
 * Area page content. One entry per area; AreaPage.jsx is the shared template.
 * `match` words are looked up in each project's locality text from the projects API,
 * so project counts and lists are always live. Copy follows the Kokapet wireframe.
 */

export const AREA_NEARBY = [
  { name: 'Financial District & Neopolis', route: '/areas/financial-district-neopolis', match: ['financial district', 'nanakramguda', 'neopolis'] },
  { name: 'Narsingi', route: '/areas/narsingi', match: ['narsingi'] },
  { name: 'Gandipet & Mokila', route: '/areas/gandipet-mokila', match: ['gandipet', 'mokila'] },
  { name: 'Kollur', route: '/areas/kollur', match: ['kollur'] },
]

export const AREAS = {
  kokapet: {
    slug: 'kokapet',
    route: '/areas/kokapet',
    name: 'Kokapet',
    match: ['kokapet', 'neopolis'],
    h1: 'Luxury apartments and villas in Kokapet, Hyderabad',
    kicker: 'Luxury apartments in Kokapet · villas in Kokapet',
    intro: [
      'Kokapet is where Hyderabad’s Financial District comes home. Set between the ORR, Gandipet lake and the city’s busiest office corridor, it has become the address of choice for senior professionals, NRIs and families moving up from Gachibowli.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, from sky villas looking over Osman Sagar to high-rise residences in Neopolis. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here, from sky villas looking over Osman Sagar to high-rise residences in Neopolis. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Next to Financial District', 'Own ORR exit', 'Near Gandipet lake'],
    map: { query: 'Kokapet, Hyderabad, Telangana', zoom: 13 },
    reach: [['Financial District', 'about 10 min'], ['Gachibowli and HITEC City', '15 to 20 min'], ['Airport via the ORR', '25 to 35 min']],
    whatsapp: 'Hi, I would like the Kokapet shortlist.',
    projects: {
      kicker: 'Projects in Kokapet · gated communities in Kokapet',
      title: 'All projects in Kokapet',
      lede: 'Every project we represent in Kokapet, in one place. Filter by villa or apartment, bedrooms, ready to move or under construction, and the part of Kokapet you prefer. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas in Kokapet · sky villas in Kokapet',
      title: 'Luxury villas in Kokapet',
      body: [
        'Luxury villas in Kokapet are rare. Land here is among the most expensive in Hyderabad, so most developers build up rather than out. Alongside a few villa communities such as Aika, what you’ll mostly find are sky villas: duplex homes on the upper floors of premium towers, with private terraces, double-height living rooms and views towards Gandipet lake.',
        'For buyers who want a villa’s space without the upkeep of an independent house, they’re the best of both worlds. If you’re set on a villa with its own land, we’ll also show you gated villa communities in neighbouring Gandipet and Mokila, 10 to 15 minutes away.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villa communities in Gandipet & Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: '3 BHK flats in Kokapet · 4 BHK flats in Kokapet',
      title: '3 BHK and 4 BHK apartments in Kokapet',
      body: [
        'Most homes in Kokapet are spacious 3 and 4 BHK apartments in gated high-rise communities. A 3 BHK ranges from about 1,500 sq ft in established communities to over 3,500 sq ft in the newest towers, and 4 BHKs go up to 6,000 sq ft and more.',
        'Clubhouses, pools and landscaped podiums are standard, and most projects are within minutes of the ORR. We’ll help you compare layouts, tower positions and possession dates side by side, so you’re choosing the right flat and not just the right project.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move flats in Kokapet',
      title: 'Ready to move homes in Kokapet',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These Kokapet homes have their occupancy certificate, so you can walk through the actual apartment, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Kokapet · schools near Kokapet · Kokapet connectivity',
      title: 'Living in Kokapet',
      lede: 'Kokapet is a roughly 1,000-acre belt between the ORR, Osman Sagar lake at Gandipet and the Financial District. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'The Financial District at Nanakramguda, with global banks, consulting firms and large IT campuses, is about 10 minutes away. Gachibowli and HITEC City are 15 to 20 minutes via the ORR.' },
        { h: 'Schools', p: 'International schools within a short drive include Oakridge, Gaudium, Indus Global and Rockwell. CBIT engineering college is right next door.' },
        { h: 'Hospitals', p: 'Continental Hospitals, Star Hospitals, Rainbow Children’s Hospital and Sankara Eye Hospital are all in the Financial District, a few minutes away.' },
        { h: 'Getting around', p: 'The Kokapet ORR interchange gives signal-free access to the airport in 25 to 35 minutes. A metro line to Neopolis has been proposed but isn’t approved yet.' },
      ],
    },
    compare: {
      kicker: 'Kokapet vs Neopolis · Kokapet real estate',
      title: 'Kokapet or Neopolis: which part suits you',
      body: [
        'Neopolis is the government-planned layout inside Kokapet, developed by HMDA with wide roads and land sold by public auction. It’s where most of the tallest, newest towers are going up, and it sits closest to the ORR and the Financial District.',
        'The rest of Kokapet, along the main road and towards Gandipet, has more established gated communities, calmer streets and lake-facing projects. Want a brand-new tower and the shortest commute? Look at Neopolis. Prefer a settled neighbourhood with more green? Look at Kokapet main road and the Gandipet side.',
        'Worth knowing: with so much construction under way, some roads are dusty and peak-hour traffic can be slow. We’ll tell you honestly which towers are least affected.',
      ],
      guide: { label: 'Financial District & Neopolis area guide', to: '/areas/financial-district-neopolis' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Kokapet property FAQs',
    faqs: [
      { q: 'Is Kokapet a good place to buy a home?', a: 'If you work in the Financial District, Gachibowli or HITEC City, it’s one of the best-connected premium addresses in Hyderabad. Average prices rose about 89% between 2019 and 2024. The trade-off is ongoing construction and peak-hour traffic.' },
      { q: 'Which are the best gated communities in Kokapet?', a: 'It depends on what matters most to you: views, tower height, possession date or the developer’s track record. Our current projects are listed above. Message us and we’ll match three to your brief.' },
      { q: 'What is the difference between Kokapet and Neopolis?', a: 'Neopolis is the government-planned layout inside Kokapet, with wide roads and the newest high-rises. The rest of Kokapet has more established communities and lake-facing projects.' },
      { q: 'How far is Kokapet from the airport?', a: 'About 26 to 30 km. Via the ORR the drive usually takes 25 to 35 minutes.' },
      { q: 'What is the price per sq ft in Kokapet?', a: 'Listings averaged roughly ₹11,900 to ₹12,400 per sq ft in 2026, with the newest luxury towers above that.' },
    ],
    cta: {
      title: 'Want the Kokapet shortlist?',
      body: 'Tell us villa or apartment, how many bedrooms, and when you want to move. We’ll send three Kokapet projects that fit, with floor plans, and set up the site visits.',
    },
  },
}
