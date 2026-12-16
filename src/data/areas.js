/**
 * Area page content. One entry per area; AreaPage.jsx is the shared template.
 * `match` words are looked up in each project's locality text from the projects API,
 * so project counts and lists are always live. Copy follows the Kokapet wireframe.
 */

export const AREA_NEARBY = [
  { name: 'Kokapet', route: '/areas/kokapet', match: ['kokapet', 'neopolis'] },
  { name: 'Financial District & Neopolis', route: '/areas/financial-district-neopolis', match: ['financial district', 'nanakramguda', 'neopolis'] },
  { name: 'Narsingi', route: '/areas/narsingi', match: ['narsingi', 'manchirevula', 'appa junction', 'tgpa', 'tspa'] },
  { name: 'Gandipet & Mokila', route: '/areas/gandipet-mokila', match: ['gandipet', 'mokila', 'shankarpally'] },
  { name: 'Kollur', route: '/areas/kollur', match: ['kollur'] },
  { name: 'Tellapur', route: '/areas/tellapur', match: ['tellapur', 'osman nagar', 'gopanpally'] },
  { name: 'Puppalaguda & Manikonda', route: '/areas/manikonda-puppalguda', match: ['puppal', 'manikonda'] },
  { name: 'Gachibowli & Raidurg', route: '/areas/gachibowli', match: ['raidurg', 'rai durg', 'gachibowli'] },
  { name: 'Jubilee Hills & Shaikpet', route: '/areas/jubilee-hills', match: ['jubilee hills', 'shaikpet'] },
]

export const AREAS = {
  kokapet: {
    slug: 'kokapet',
    route: '/areas/kokapet',
    name: 'Kokapet',
    match: ['kokapet', 'neopolis'],
    zones: {
      label: 'Part of Kokapet',
      parts: [
        { id: 'neopolis', label: 'Neopolis', match: ['neopolis'] },
        { id: 'main', label: 'Kokapet main road' },
      ],
    },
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
        'For buyers who want a villa’s space without the upkeep of an independent house, they’re the best of both worlds. If you’re set on a villa with its own land, we’ll also show you gated villa communities in neighbouring Gandipet and Mokila, a short drive west.',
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
      zoneLink: { id: 'neopolis', label: 'Neopolis projects in Kokapet' },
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
  'gandipet-mokila': {
    slug: 'gandipet-mokila',
    route: '/areas/gandipet-mokila',
    name: 'Gandipet & Mokila',
    match: ['gandipet', 'mokila', 'shankarpally'],
    zones: {
      label: 'Gandipet, Mokila or Shankarpally',
      parts: [
        { id: 'gandipet', label: 'Gandipet', match: ['gandipet'] },
        { id: 'shankarpally', label: 'Shankarpally', match: ['shankarpally'] },
        { id: 'mokila', label: 'Mokila' },
      ],
    },
    hero: {
      src: 'https://dprstorage.b-cdn.net/dprstorage/gallery/1793365545134-srivari-meadows-hero-preview.jpg',
      alt: 'Villas at Srivari Meadows, Mokila',
    },
    h1: 'Luxury villas in Gandipet and Mokila, Hyderabad',
    kicker: 'Villas in Mokila · villas in Gandipet · gated villa communities',
    intro: [
      'Gandipet and Mokila are where west Hyderabad slows down. Just past Kokapet and Narsingi, on the road towards Shankarpally, this belt of gated villa communities sits near Osman Sagar lake, a short drive from the ORR and the Financial District.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, mostly gated villa communities with 4 and 5 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here, mostly gated villa communities with 4 and 5 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Gated villa communities', 'Near Osman Sagar lake', 'Close to the ORR'],
    map: { query: 'Mokila, Hyderabad, Telangana', zoom: 12 },
    reach: [['Financial District', 'about 20 km'], ['Kokapet', 'about 20 km'], ['Airport via the ORR', 'about 45 km']],
    whatsapp: 'Hi, I would like the Gandipet and Mokila villa shortlist.',
    projects: {
      kicker: 'Projects in Gandipet and Mokila · gated communities in Mokila',
      title: 'All projects in Gandipet and Mokila',
      lede: 'Every project we represent in Gandipet and Mokila, in one place. Filter by villa or apartment, bedrooms, ready to move or under construction, and whether you prefer Gandipet or Mokila. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas in Mokila · villas in Gandipet · 4 and 5 BHK villas',
      title: 'Luxury villas in Gandipet and Mokila',
      body: [
        'This is one of west Hyderabad’s main villa belts. Unlike Kokapet, where land prices push most developers into towers, here you’ll find independent villas on their own plots inside gated communities, most of them 4 and 5 BHK, from about 3,500 sq ft to well over 10,000 sq ft in the largest homes.',
        'Communities come with clubhouses, landscaped streets and security, so you get the space of an independent house without managing it all yourself. We’ll help you compare plot sizes, facing, layouts and possession dates side by side.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Sky villas in Kokapet', to: '/areas/kokapet' },
    },
    apartments: {
      kicker: 'Apartments in Mokila · 3 BHK flats in Mokila',
      title: 'Apartments in Gandipet and Mokila',
      body: [
        'Apartments are fewer here. The ones we work with are gated communities with 2, 3 and 4 BHK homes, a good fit if you want the green and quiet of Mokila without the size of a villa.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move homes in Mokila',
      title: 'Ready to move homes in Gandipet and Mokila',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Mokila · living in Gandipet · connectivity',
      title: 'Living in Gandipet and Mokila',
      lede: 'Gandipet and Mokila sit west of Kokapet and Narsingi, between Osman Sagar lake and the road to Shankarpally. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'Kokapet and the Financial District are the nearest big office hubs, about 20 km from Mokila by road and closer from the Gandipet side. Gachibowli and HITEC City are a little further.' },
        { h: 'Schools and colleges', p: 'Schools in Narsingi, Kokapet and the Financial District are the nearest choices for most families here. CBIT engineering college is in Gandipet, beside Osman Sagar lake.' },
        { h: 'Hospitals', p: 'The nearest large hospitals are in the Financial District and Gachibowli. For day-to-day care there are clinics along the Narsingi and Kokapet roads.' },
        { h: 'Getting around', p: 'The ORR at Kokapet and Narsingi is a short drive from most communities and gives signal-free access to the Financial District, Gachibowli and the airport. Public transport is limited, so most families here drive.' },
      ],
    },
    compare: {
      kicker: 'Gandipet vs Mokila · villas in west Hyderabad',
      title: 'Gandipet or Mokila: which suits you',
      body: [
        'Gandipet sits closer to Osman Sagar lake and Kokapet, so it is nearer the ORR and the office corridor. Mokila is a little further west towards Shankarpally, with larger plots and a quieter, more open feel.',
        'Both are mainly villa addresses. If a shorter commute matters most, start with Gandipet. If you want more space and greenery and don’t mind a longer drive, look at Mokila.',
        'Worth knowing: roads inside the belt are still catching up with the new communities, and shops and restaurants are fewer than in Kokapet. We’ll tell you honestly how each project is placed.',
      ],
      zoneLink: { id: 'gandipet', label: 'Projects in Gandipet' },
      guide: { label: 'Kokapet area guide', to: '/areas/kokapet' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Gandipet and Mokila property FAQs',
    faqs: [
      { q: 'Is Mokila a good place to buy a villa?', a: 'If you want an independent villa in a gated community with more space than the city allows, it’s one of the main villa belts in west Hyderabad. The trade-off is a longer drive to offices and fewer shops nearby than in Kokapet.' },
      { q: 'What is the difference between Gandipet and Mokila?', a: 'Gandipet is closer to Osman Sagar lake, Kokapet and the ORR. Mokila is further west towards Shankarpally, with larger plots and a quieter feel. Both are mainly villa communities.' },
      { q: 'How far is Mokila from the Financial District?', a: 'About 20 km by road. Drive time depends on the community and the traffic.' },
      { q: 'Are there apartments in Mokila?', a: 'Yes, a few gated apartment communities with 2, 3 and 4 BHK homes, but most of what is here is villas.' },
      { q: 'Are there ready to move villas in Gandipet and Mokila?', a: 'Some communities are complete and others are under construction. Use the status filter above, or message us and we’ll tell you which homes you can visit and move into soonest.' },
    ],
    cta: {
      title: 'Want the Gandipet and Mokila shortlist?',
      body: 'Tell us villa or apartment, how many bedrooms and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  'financial-district-neopolis': {
    slug: 'financial-district-neopolis',
    route: '/areas/financial-district-neopolis',
    name: 'Financial District & Neopolis',
    match: ['financial district', 'nanakramguda', 'neopolis'],
    zones: {
      label: 'Financial District or Neopolis',
      parts: [
        { id: 'neopolis', label: 'Neopolis', match: ['neopolis'] },
        { id: 'fd', label: 'Financial District and Nanakramguda' },
      ],
    },
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1796314116932-hero-source-full-towers.jpg',
      alt: 'Godrej Epoque towers, Neopolis',
    },
    h1: 'Luxury apartments in the Financial District and Neopolis, Hyderabad',
    kicker: 'Apartments in the Financial District · flats in Neopolis · luxury towers in Nanakramguda',
    intro: [
      'The Financial District and Neopolis are where west Hyderabad works and, more and more, where it lives. Offices in Nanakramguda and the Financial District sit minutes from the new high-rise towers of Neopolis, with the ORR on one side and Gachibowli on the other.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, all of them luxury apartment towers, mostly 4 BHK, with some 3 BHK and a few 5 and 6 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here, all of them luxury apartment towers, mostly 4 BHK, with some 3 BHK and a few 5 and 6 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Short commute to offices', 'High-rise luxury towers', 'Next to the ORR'],
    map: { query: 'Financial District, Nanakramguda, Hyderabad, Telangana', zoom: 13 },
    reach: [['Gachibowli', 'about 4 km'], ['HITEC City', 'about 9 km'], ['Airport via the ORR', 'about 30 km']],
    whatsapp: 'Hi, I would like the Financial District and Neopolis apartment shortlist.',
    projects: {
      kicker: 'Projects in the Financial District · projects in Neopolis',
      title: 'All projects in the Financial District and Neopolis',
      lede: 'Every project we represent in the Financial District, Nanakramguda and Neopolis, in one place. Filter by bedrooms, ready to move or under construction, and whether you prefer Neopolis or the Financial District. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas near the Financial District',
      title: 'Looking for a villa near the Financial District?',
      body: [
        'Land here is priced for towers, so the Financial District and Neopolis are apartment addresses. If you want an independent villa with a short drive to these offices, the nearest villa belt is Gandipet and Mokila, just west of Kokapet.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Gandipet and Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: 'Apartments in the Financial District · 4 BHK flats in Neopolis',
      title: 'Luxury apartments in the Financial District and Neopolis',
      body: [
        'Everything we represent here is a high-rise apartment community. Most homes are 4 BHK, from about 2,000 sq ft to around 12,000 sq ft, with some 3 BHK and a few 5 and 6 BHK homes, plus the clubhouses, pools and security you would expect at this level.',
        'Towers here differ a lot in density, ceiling heights, views and possession dates. We’ll help you compare floor plans, homes per floor and builder track record side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move apartments in the Financial District',
      title: 'Ready to move homes in the Financial District and Neopolis',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in the Financial District · living in Neopolis · connectivity',
      title: 'Living in the Financial District and Neopolis',
      lede: 'The Financial District and Nanakramguda sit between Gachibowli and the ORR, with Neopolis just across in Kokapet. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'This is one of Hyderabad’s main office hubs. Many residents work in the Financial District itself, with Gachibowli and HITEC City a short drive away, so commutes are shorter than in most of the city.' },
        { h: 'Schools and colleges', p: 'Schools in the Financial District, Gachibowli, Kokapet and Narsingi are within a short drive. The University of Hyderabad and other institutes in Gachibowli are close too.' },
        { h: 'Hospitals', p: 'Large multi-speciality hospitals are in the Financial District and Gachibowli, so major care is close by for most homes here.' },
        { h: 'Getting around', p: 'The ORR runs along the edge of the area, giving signal-free access to the airport and the rest of the city. Inside, peak-hour traffic on office roads is the main thing to plan around.' },
      ],
    },
    compare: {
      kicker: 'Financial District vs Neopolis · luxury apartments in west Hyderabad',
      title: 'Financial District or Neopolis: which suits you',
      body: [
        'The Financial District and Nanakramguda are established: offices, hospitals and shops are already here. Neopolis is the newer layout in Kokapet planned by HMDA, where most towers are still being built, with a planned road network and its own ORR link at Narsingi.',
        'If you want to be close to work in an area that is already built up, start with the Financial District. If you want a newer tower and can wait for possession, look at Neopolis.',
        'Worth knowing: construction around Neopolis will go on for some years, and office-hour traffic in the Financial District is heavy. We’ll tell you honestly how each project is placed.',
      ],
      zoneLink: { id: 'neopolis', label: 'Projects in Neopolis' },
      guide: { label: 'Kokapet area guide', to: '/areas/kokapet' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Financial District and Neopolis property FAQs',
    faqs: [
      { q: 'Is the Financial District a good place to buy an apartment?', a: 'If you or your family work in the Financial District, Gachibowli or HITEC City, it gives one of the shortest commutes in Hyderabad, with hospitals and schools close by. The trade-offs are office-hour traffic and higher prices than areas further out.' },
      { q: 'Is Neopolis part of Kokapet?', a: 'Yes. Neopolis is a layout in Kokapet planned and auctioned by HMDA, next to the Financial District. Many new luxury towers in west Hyderabad are being built there.' },
      { q: 'What is the difference between the Financial District and Neopolis?', a: 'The Financial District is the established office and residential area around Nanakramguda. Neopolis is newer, with mostly under-construction towers and a planned road layout.' },
      { q: 'Are there villas in the Financial District?', a: 'The projects we represent here are all apartments. For villas with an easy drive to the Financial District, look at Gandipet and Mokila.' },
      { q: 'Are there ready to move apartments in the Financial District?', a: 'Most of the projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes you can visit and move into soonest.' },
    ],
    cta: {
      title: 'Want the Financial District and Neopolis shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  'manikonda-puppalguda': {
    slug: 'manikonda-puppalguda',
    route: '/areas/manikonda-puppalguda',
    name: 'Puppalaguda & Manikonda',
    match: ['puppal', 'manikonda'],
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1794384018585-overview.webp',
      alt: 'IWA towers, Puppalaguda',
    },
    h1: 'Luxury apartments in Puppalaguda and Manikonda, Hyderabad',
    kicker: 'Apartments in Puppalaguda · flats in Manikonda · luxury towers near the Financial District',
    intro: [
      'Puppalaguda and Manikonda sit right behind the Financial District, between Narsingi, Gachibowli and the ORR. It is a more residential pocket that is still close to the offices, and a new set of luxury towers is rising here.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, all of them luxury apartment towers, mostly 3 and 4 BHK, with a few very large homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here, all of them luxury apartment towers, mostly 3 and 4 BHK, with a few very large homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Behind the Financial District', 'High-rise luxury towers', 'Close to the ORR'],
    map: { query: 'Puppalaguda, Hyderabad, Telangana', zoom: 13 },
    reach: [['Financial District', 'about 6 to 8 km'], ['Gachibowli', 'about 8 to 10 km'], ['Airport via the ORR', 'about 25 to 30 km']],
    whatsapp: 'Hi, I would like the Puppalaguda and Manikonda apartment shortlist.',
    projects: {
      kicker: 'Projects in Puppalaguda · projects in Manikonda',
      title: 'All projects in Puppalaguda and Manikonda',
      lede: 'Every project we represent in Puppalaguda and Manikonda, in one place. Filter by bedrooms and by ready to move or under construction. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas near Puppalaguda',
      title: 'Looking for a villa near Puppalaguda?',
      body: [
        'The projects we represent in Puppalaguda and Manikonda are all apartments. If you want an independent villa within an easy drive, the nearest villa belt is Gandipet and Mokila, just past Narsingi and Kokapet.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Gandipet and Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: 'Apartments in Puppalaguda · 4 BHK flats near the Financial District',
      title: 'Luxury apartments in Puppalaguda and Manikonda',
      body: [
        'Everything we represent here is a high-rise apartment community. Most homes are 3 and 4 BHK, from about 2,300 sq ft to around 11,000 sq ft, and one project, The Twins, offers 6 BHK homes.',
        'Towers here differ in density, views, amenities and possession dates. We’ll help you compare floor plans, homes per floor and builder track record side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move apartments in Puppalaguda',
      title: 'Ready to move homes in Puppalaguda and Manikonda',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Puppalaguda · living in Manikonda · connectivity',
      title: 'Living in Puppalaguda and Manikonda',
      lede: 'Puppalaguda and Manikonda sit between the Financial District, Narsingi and Gachibowli. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'The Financial District is just next door, and Gachibowli and HITEC City are a short drive. For most people who work in west Hyderabad, the commute is short.' },
        { h: 'Schools and colleges', p: 'Schools in Manikonda, Narsingi, Gachibowli and the Financial District are all within a short drive, so families have a good range of choices.' },
        { h: 'Hospitals', p: 'Large multi-speciality hospitals in the Financial District and Gachibowli are close by, with clinics and pharmacies on the Manikonda side for everyday care.' },
        { h: 'Getting around', p: 'The ORR is close by at the Narsingi interchange, giving signal-free access to the airport and the rest of the city. Approach roads differ from project to project, so check them on your site visit.' },
      ],
    },
    compare: {
      kicker: 'Puppalaguda vs Manikonda · apartments near the Financial District',
      title: 'Puppalaguda or Manikonda: which suits you',
      body: [
        'Manikonda is the older, more built-up side, with more shops, restaurants and everyday conveniences already in place. Puppalaguda is where most of the new luxury towers are being built.',
        'If you want everything on your doorstep, Manikonda feels more lived-in. If you want a newer tower and don’t mind a short drive for errands, look at Puppalaguda.',
        'Worth knowing: a lot of construction is going on in Puppalaguda, and approach roads vary from project to project. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Financial District and Neopolis guide', to: '/areas/financial-district-neopolis' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Puppalaguda and Manikonda property FAQs',
    faqs: [
      { q: 'Is Puppalaguda a good place to buy an apartment?', a: 'If you work in the Financial District, Gachibowli or HITEC City, it gives a short commute from a more residential setting than the office areas themselves. The trade-offs are ongoing construction and approach roads that vary by project.' },
      { q: 'How far is Puppalaguda from the Financial District?', a: 'About 6 to 8 km by road, depending on the project. Drive time depends on the traffic.' },
      { q: 'What is the difference between Puppalaguda and Manikonda?', a: 'Manikonda is the older, more built-up side with more shops and restaurants. Puppalaguda is where most of the new luxury towers are.' },
      { q: 'Are there villas in Puppalaguda?', a: 'The projects we represent here are all apartments. For villas with an easy drive, look at Gandipet and Mokila.' },
      { q: 'Are there ready to move apartments in Puppalaguda?', a: 'Most of the projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes you can visit and move into soonest.' },
    ],
    cta: {
      title: 'Want the Puppalaguda and Manikonda shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  kollur: {
    slug: 'kollur',
    route: '/areas/kollur',
    name: 'Kollur',
    match: ['kollur'],
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1796881382327-sage-card.jpg',
      alt: 'Villas at Sage, Kollur',
    },
    h1: 'Luxury villas and apartments in Kollur, Hyderabad',
    kicker: 'Villas in Kollur · apartments in Kollur · gated communities near the ORR',
    intro: [
      'Kollur sits at ORR exit 2 on the western edge of Hyderabad, next to Tellapur and Osman Nagar. Open land here has brought both gated villa communities and high-rise apartment communities, with the ORR connecting it to the Financial District, Gachibowli and the airport.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here: gated villa communities with 4 BHK homes and apartment communities with 2.5 to 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here: gated villa communities with 4 BHK homes and apartment communities with 2.5 to 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['On the ORR', 'Villas and apartments', 'Next to Tellapur'],
    map: { query: 'Kollur, Hyderabad, Telangana', zoom: 13 },
    reach: [['Tellapur', 'about 6 km'], ['Financial District', 'about 17 km'], ['Airport via the ORR', 'about 40 to 45 km']],
    whatsapp: 'Hi, I would like the Kollur villa and apartment shortlist.',
    projects: {
      kicker: 'Projects in Kollur · gated communities in Kollur',
      title: 'All projects in Kollur',
      lede: 'Every project we represent in Kollur, in one place. Filter by villa or apartment, bedrooms, and ready to move or under construction. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas in Kollur · 4 BHK villas near the ORR',
      title: 'Luxury villas in Kollur',
      body: [
        'The gated villa communities we work with in Kollur offer 4 BHK villas, from about 4,000 sq ft to around 6,400 sq ft, with clubhouses, landscaped streets and security.',
        'You get the space of an independent home with an ORR ride to the office corridor. We’ll help you compare plot sizes, facing, layouts and possession dates side by side.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Gandipet and Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: 'Apartments in Kollur · 3 BHK flats in Kollur',
      title: 'Apartments in Kollur',
      body: [
        'The apartment communities we work with in Kollur are high-rise, with 2.5, 3 and 4 BHK homes from about 1,400 sq ft to around 3,100 sq ft and large amenity spaces. They suit families who want new construction and plenty of open space.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move homes in Kollur',
      title: 'Ready to move homes in Kollur',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Kollur · connectivity',
      title: 'Living in Kollur',
      lede: 'Kollur sits on the western ORR, beside Tellapur and Osman Nagar. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'The Financial District, Gachibowli and Kokapet are reached over the ORR. The Financial District is about 17 km by road, and drive time depends on the project and traffic.' },
        { h: 'Schools and colleges', p: 'Schools in Tellapur, Kollur and Nallagandla are within a short drive, and more are opening as the area fills in.' },
        { h: 'Hospitals', p: 'For major care, the large hospitals in Gachibowli and the Financial District are the nearest. Clinics on the Tellapur side cover everyday needs.' },
        { h: 'Getting around', p: 'The ORR is the big advantage: signal-free access to offices and the airport. Shops, restaurants and public transport are still catching up, so most families here drive.' },
      ],
    },
    compare: {
      kicker: 'Villa or apartment in Kollur',
      title: 'Villa or apartment in Kollur: which suits you',
      body: [
        'In Kollur you can choose either. Villas give you your own plot and privacy; apartment communities give you large amenity spaces and less upkeep.',
        'If space and privacy matter most, start with the villas. If you want a newer home with a big clubhouse and lower upkeep, look at the apartments.',
        'Worth knowing: Kollur is still developing, so daily conveniences are fewer than in Tellapur or Kokapet for now. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Tellapur area guide', to: '/areas/tellapur' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Kollur property FAQs',
    faqs: [
      { q: 'Is Kollur a good place to buy property?', a: 'If you want new construction and more space, with ORR access to the Financial District and Gachibowli, it is worth a look. The trade-off is that shops, schools and services are still catching up.' },
      { q: 'How far is Kollur from the Financial District?', a: 'About 17 km by road over the ORR. Drive time depends on the project and the traffic.' },
      { q: 'Are there villas in Kollur?', a: 'Yes. Kollur has gated villa communities with 4 BHK villas, as well as high-rise apartment communities.' },
      { q: 'What is the difference between Kollur and Tellapur?', a: 'Tellapur is more established, with more schools, shops and completed communities. Kollur is next door, newer and more open, with both villas and apartments.' },
      { q: 'Are there ready to move homes in Kollur?', a: 'Most of the projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes you can visit and move into soonest.' },
    ],
    cta: {
      title: 'Want the Kollur shortlist?',
      body: 'Tell us villa or apartment, how many bedrooms and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  tellapur: {
    slug: 'tellapur',
    route: '/areas/tellapur',
    name: 'Tellapur',
    match: ['tellapur', 'osman nagar', 'gopanpally'],
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1796403420799-banner-wide.png',
      alt: 'My Home Avali towers, Tellapur',
    },
    h1: 'Luxury apartments in Tellapur, Hyderabad',
    kicker: 'Apartments in Tellapur · flats in Osman Nagar · gated communities near Gachibowli',
    intro: [
      'Tellapur is a popular family address in west Hyderabad. Between Gachibowli, Nallagandla and the ORR, it has grown into a belt of large gated apartment communities, with Gopanpally and Osman Nagar on either side.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, all of them gated apartment communities with 2, 3 and 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects here, all of them gated apartment communities with 2, 3 and 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Gated apartment communities', 'Near Gachibowli', 'Close to the ORR'],
    map: { query: 'Tellapur, Hyderabad, Telangana', zoom: 13 },
    reach: [['Financial District', 'about 8 km'], ['Gachibowli', 'about 9 to 11 km'], ['Airport via the ORR', 'about 38 km']],
    whatsapp: 'Hi, I would like the Tellapur apartment shortlist.',
    projects: {
      kicker: 'Projects in Tellapur · projects in Osman Nagar',
      title: 'All projects in Tellapur',
      lede: 'Every project we represent in Tellapur, Gopanpally and Osman Nagar, in one place. Filter by bedrooms and by ready to move or under construction. Each project page has floor plans, RERA details and real site photos.',
    },
    villas: {
      kicker: 'Villas near Tellapur',
      title: 'Looking for a villa near Tellapur?',
      body: [
        'The projects we represent in Tellapur are all apartments. For gated villa communities close by, look next door in Kollur, or at Gandipet and Mokila.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Kollur', to: '/areas/kollur' },
    },
    apartments: {
      kicker: 'Apartments in Tellapur · 3 BHK flats in Tellapur',
      title: 'Apartments in Tellapur',
      body: [
        'Tellapur is mostly large gated apartment communities from well-known builders, with 2, 3 and 4 BHK homes, big clubhouses and plenty of open space. Many are high-rise, with a few towers still under construction.',
        'Communities here differ in size, density, amenities and possession dates. We’ll help you compare floor plans, homes per floor and builder track record side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move apartments in Tellapur',
      title: 'Ready to move homes in Tellapur',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Tellapur · connectivity',
      title: 'Living in Tellapur',
      lede: 'Tellapur sits between Gachibowli, Nallagandla and the ORR, with Gopanpally and Osman Nagar on either side. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'The Financial District and Gachibowli are the nearest office hubs, about 8 to 11 km by road depending on the project. HITEC City is a little further.' },
        { h: 'Schools and colleges', p: 'Tellapur and nearby Nallagandla have several schools within a short drive. The University of Hyderabad is close by in Gachibowli.' },
        { h: 'Hospitals', p: 'Hospitals in Nallagandla and Gachibowli, including Citizens Hospital in Nallagandla, are within a short drive, with clinics and pharmacies around Tellapur for everyday care.' },
        { h: 'Getting around', p: 'The ORR is a short drive away, giving signal-free access to the airport and the rest of the city. The Nallagandla road into Gachibowli gets busy at peak hours.' },
      ],
    },
    compare: {
      kicker: 'Tellapur vs Kollur · apartments in west Hyderabad',
      title: 'Tellapur or Kollur: which suits you',
      body: [
        'Tellapur is the more established of the two, with more schools, shops and completed communities, and it is closer to Gachibowli. Kollur is next door on the ORR, newer and more open, with villas as well as apartments.',
        'If you want an apartment in a settled neighbourhood with schools nearby, start with Tellapur. If you want more space or a villa, look at Kollur.',
        'Worth knowing: Tellapur has grown fast, so some internal roads are busy at school and office hours. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Kollur area guide', to: '/areas/kollur' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Tellapur property FAQs',
    faqs: [
      { q: 'Is Tellapur a good place to buy an apartment?', a: 'It is a popular family area, with large gated communities, schools nearby and about 8 to 11 km to the Financial District and Gachibowli. The trade-off is busy roads at peak hours.' },
      { q: 'How far is Tellapur from Gachibowli?', a: 'About 9 to 11 km by road, depending on the project. Drive time depends on the traffic.' },
      { q: 'Is Osman Nagar part of Tellapur?', a: 'Osman Nagar sits right next to Tellapur, near the ORR. Projects there are usually grouped with Tellapur, so we list them on this page.' },
      { q: 'Are there villas in Tellapur?', a: 'The projects we represent here are all apartments. For villas close by, look at Kollur or Gandipet and Mokila.' },
      { q: 'Are there ready to move apartments in Tellapur?', a: 'Most of the projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes you can visit and move into soonest.' },
    ],
    cta: {
      title: 'Want the Tellapur shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  narsingi: {
    slug: 'narsingi',
    route: '/areas/narsingi',
    name: 'Narsingi',
    match: ['narsingi', 'manchirevula', 'appa junction', 'tgpa', 'tspa'],
    zones: {
      label: 'Narsingi, Manchirevula or Appa Junction',
      parts: [
        { id: 'narsingi', label: 'Narsingi', match: ['narsingi'] },
        { id: 'appa', label: 'Appa Junction', match: ['appa junction', 'tgpa', 'tspa'] },
        { id: 'manchirevula', label: 'Manchirevula' },
      ],
    },
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1793854744931-hero-bg.webp',
      alt: 'Vantage towers, Manchirevula near Narsingi',
    },
    h1: 'Luxury apartments and villas in Narsingi, Hyderabad',
    kicker: 'Apartments in Narsingi · villas in Manchirevula · near the Financial District',
    intro: [
      'Narsingi sits on the ORR in west Hyderabad, between Kokapet and the Financial District, with Manchirevula right next door. It is one of the closest residential pockets to the Financial District, which is why it has filled up with high-rise towers and a few private villa enclaves.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects in Narsingi and Manchirevula, from boutique towers with a few homes per floor to 5 BHK villa communities. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects in Narsingi and Manchirevula, from boutique towers with a few homes per floor to 5 BHK villa communities. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['On the ORR', 'Next to the Financial District', 'Apartments and villas'],
    map: { query: 'Narsingi, Hyderabad, Telangana', zoom: 14 },
    reach: [['Financial District', 'about 6 to 8 km'], ['Gachibowli', 'about 8 to 9 km'], ['Airport via the ORR', 'about 25 km']],
    whatsapp: 'Hi, I would like the Narsingi shortlist.',
    projects: {
      kicker: 'Projects in Narsingi · projects in Manchirevula',
      title: 'All projects in Narsingi',
      lede: 'Every project we represent in Narsingi and Manchirevula, in one place. Filter by villa or apartment, bedrooms, status and amenities. Each project page has floor plans, RERA details and site photos.',
    },
    villas: {
      kicker: 'Villas in Narsingi · villas in Manchirevula',
      title: 'Luxury villas in Narsingi',
      body: [
        'The villa communities we represent here are small, private enclaves of 5 BHK homes, a few dozen villas each rather than hundreds. Aranya in Manchirevula sits beside the green edge of Mrugavani National Park.',
        'Villas this close to the Financial District are rare, so there are only a few to choose from. We’ll compare plot sizes, built-up area and possession dates for you.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villa communities in Gandipet & Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: '3 BHK flats in Narsingi · 4 BHK flats in Manchirevula',
      title: 'Apartments in Narsingi and Manchirevula',
      body: [
        'The apartment projects we represent here range from 2 and 3 BHK homes in boutique buildings to 4 and 5 BHK residences in large high-rise communities. Some towers have only two homes per floor.',
        'Projects differ a lot in size, density and possession dates. We’ll help you compare floor plans, homes per floor and the builder’s track record side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move flats in Narsingi',
      title: 'Ready to move homes in Narsingi',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Narsingi · Narsingi connectivity',
      title: 'Living in Narsingi',
      lede: 'Narsingi sits between Kokapet and the Financial District on the ORR, with Manchirevula and Mrugavani National Park to the south. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'The Financial District is about 6 to 8 km by road and Gachibowli about 8 to 9 km, depending on the project. HITEC City is a little further.' },
        { h: 'Schools', p: 'Several schools in Narsingi, Kokapet and Gachibowli are within a short drive. Ask us and we’ll tell you which are closest to each project.' },
        { h: 'Hospitals', p: 'The larger hospitals are in Gachibowli and the Financial District, a short drive away, with clinics and pharmacies around Narsingi for everyday care.' },
        { h: 'Getting around', p: 'The Narsingi ORR exit is close by, giving signal-free access to the airport, about 25 km away, and the rest of the city. Local roads into the Financial District get busy at peak hours.' },
      ],
    },
    compare: {
      kicker: 'Narsingi vs Manchirevula · Narsingi real estate',
      title: 'Narsingi or Manchirevula: which suits you',
      body: [
        'Narsingi is closer to the ORR and the Financial District, and busier, with more shops and towers around it. Manchirevula is next door to the south, quieter and greener, near Mrugavani National Park.',
        'If a short drive to work matters most, start with Narsingi. If you want a calmer setting and don’t mind a few more minutes on the road, look at Manchirevula.',
        'Worth knowing: both have grown fast, so some roads are busy at office hours and construction is still going on around several projects. We’ll tell you honestly how each project is placed.',
      ],
      zoneLink: { id: 'manchirevula', label: 'Projects in Manchirevula' },
      guide: { label: 'Kokapet area guide', to: '/areas/kokapet' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Narsingi property FAQs',
    faqs: [
      { q: 'Is Narsingi a good place to buy a home?', a: 'It suits people who work in the Financial District or Gachibowli, about 6 to 9 km away, and want quick ORR access. The trade-off is busy roads at peak hours and ongoing construction nearby.' },
      { q: 'How far is Narsingi from the Financial District?', a: 'About 6 to 8 km by road, depending on the project. Drive time depends on the traffic.' },
      { q: 'Is Manchirevula part of Narsingi?', a: 'Manchirevula is right next to Narsingi, to the south. Projects there are often grouped with Narsingi, so we list them on this page and you can filter by either.' },
      { q: 'Are there villas in Narsingi?', a: 'Yes, but only a few. The villa communities we represent here are small enclaves of 5 BHK homes in Narsingi and Manchirevula.' },
      { q: 'Are there ready to move homes in Narsingi?', a: 'The projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes are closest to handover.' },
    ],
    cta: {
      title: 'Want the Narsingi shortlist?',
      body: 'Tell us villa or apartment, how many bedrooms, your budget and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  shamshabad: {
    slug: 'shamshabad',
    route: '/areas/shamshabad',
    name: 'Shamshabad',
    match: ['shamshabad', 'mamidpally', 'mamidipally', 'gaganpahad'],
    nearby: [], // the west side area pages are not near; Tukkuguda is linked from the compare section
    zones: {
      label: 'Part of the airport side',
      parts: [
        { id: 'shamshabad', label: 'Shamshabad', match: ['shamshabad'] },
        { id: 'mamidipally', label: 'Mamidipally', match: ['mamid'] },
        { id: 'gaganpahad', label: 'Gaganpahad', match: ['gaganpahad'] },
      ],
    },
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1793854750783-view09.jpg',
      alt: 'Villas at Issara Belmond, Shamshabad',
    },
    h1: 'Luxury homes in Shamshabad, Hyderabad',
    kicker: 'Villas in Shamshabad · apartments in Gaganpahad · homes near the airport',
    intro: [
      'Shamshabad is home to Hyderabad’s Rajiv Gandhi International Airport, on the city’s southern edge. Around it, along the ORR and the Bengaluru highway through Mamidipally and Gaganpahad, open land has brought gated villa communities and a few apartment projects.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects around Shamshabad, gated villa communities and apartment homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with projects around Shamshabad, gated villa communities and apartment homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Next to the airport', 'On the Bengaluru highway', 'On the ORR'],
    map: { query: 'Shamshabad, Hyderabad, Telangana', zoom: 12 },
    reach: [['Airport', 'about 7 to 9 km'], ['Charminar and the old city', 'about 17 to 20 km'], ['Financial District', 'about 24 km']],
    whatsapp: 'Hi, I would like the Shamshabad shortlist.',
    projects: {
      kicker: 'Projects in Shamshabad · projects in Gaganpahad',
      title: 'All projects in Shamshabad',
      lede: 'Every project we represent around Shamshabad, Mamidipally and Gaganpahad, in one place. Filter by villa or apartment, bedrooms, status and the part of the area you prefer. Each project page has floor plans, RERA details and site photos.',
    },
    villas: {
      kicker: 'Villas in Shamshabad · villas in Mamidipally',
      title: 'Luxury villas in Shamshabad',
      body: [
        'The villa communities we work with around Shamshabad and Mamidipally are gated, with clubhouses and landscaped streets, a short drive from the airport.',
        'If you want an independent home with room around it and a short drive to the airport, start here. We’ll help you compare plot sizes, facing, layouts and possession dates side by side.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Tukkuguda', to: '/areas/tukkuguda' },
    },
    apartments: {
      kicker: 'Apartments in Gaganpahad · flats near Shamshabad',
      title: 'Apartments near Shamshabad',
      body: [
        'The apartment homes we work with here are at Gaganpahad, on the Bengaluru highway between the city and Shamshabad, with 3 and 4 BHK homes from about 2,160 sq ft to around 3,700 sq ft.',
        'For a wider choice of apartment towers, the west side has far more. We’ll show you both if you’re undecided.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move villas near the airport',
      title: 'Ready to move homes in Shamshabad',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Shamshabad · connectivity',
      title: 'Living in Shamshabad',
      lede: 'This is the airport side of Hyderabad: open, quieter and built around the highways. Here’s what everyday life looks like.',
      cards: [
        { h: 'The airport', p: 'Shamshabad and Mamidipally are about 7 to 9 km from the airport by road, so flights are a short drive away. It suits frequent flyers and families who travel often.' },
        { h: 'Getting around', p: 'The ORR runs past Shamshabad and the Bengaluru highway runs through Shamshabad and Gaganpahad towards the city. Most families here drive.' },
        { h: 'Offices', p: 'The Financial District is about 24 km from Shamshabad by road, mostly over the ORR. Daily office commuters to the west side should weigh this.' },
        { h: 'Schools, hospitals and shops', p: 'Everyday shops and clinics are in Shamshabad town. For a wider choice of schools and larger hospitals, families often look towards the city. Ask us what is closest to each project.' },
      ],
    },
    compare: {
      kicker: 'Shamshabad or Tukkuguda · airport side or west side',
      title: 'Shamshabad or Tukkuguda: which suits you',
      body: [
        'Shamshabad, Mamidipally and Gaganpahad sit closest to the airport and the Bengaluru highway, and Gaganpahad is the nearest to the city. Tukkuguda is a separate area further east on the Srisailam Highway, where most of the villa communities on this side are.',
        'If you travel often, this side is worth a look. If you go to the Financial District every day, the west side is closer. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Villas in Tukkuguda', to: '/areas/tukkuguda' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Shamshabad property FAQs',
    faqs: [
      { q: 'Is Shamshabad a good place to buy a home?', a: 'If you want quick access to the airport and more space than the city gives, it is worth a look. The trade-off is a longer drive to the Financial District and fewer schools and shops nearby than on the west side.' },
      { q: 'How far is Shamshabad from the airport?', a: 'Shamshabad town is about 9 km from the airport by road and Mamidipally about 7 km. Drive time depends on the project and the traffic.' },
      { q: 'How far is Shamshabad from the Financial District?', a: 'About 24 km by road, mostly over the ORR.' },
      { q: 'Are there apartments in Shamshabad?', a: 'Yes. The apartment homes we work with are at Gaganpahad, on the Bengaluru highway towards the city.' },
      { q: 'Is Tukkuguda part of Shamshabad?', a: 'No. Tukkuguda is a separate area on the Srisailam Highway, east of the airport. It has its own guide with the villa communities we represent there.' },
    ],
    cta: {
      title: 'Want the Shamshabad shortlist?',
      body: 'Tell us villa or apartment, how many bedrooms, your budget and when you want to move. We’ll send three projects that fit, with floor plans, and set up the site visits.',
    },
  },
  tukkuguda: {
    slug: 'tukkuguda',
    route: '/areas/tukkuguda',
    name: 'Tukkuguda',
    match: ['tukkuguda', 'thummaloor'],
    nearby: [], // Shamshabad is linked from the compare section
    zones: {
      label: 'Part of Tukkuguda',
      parts: [
        { id: 'tukkuguda', label: 'Tukkuguda', match: ['tukkuguda'] },
        { id: 'thummaloor', label: 'Thummaloor', match: ['thummaloor'] },
      ],
    },
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1796317302038-villas-about.webp',
      alt: 'Villas at Bliss in the Woods, Tukkuguda',
    },
    h1: 'Luxury villas in Tukkuguda, Hyderabad',
    kicker: 'Villas in Tukkuguda · villas on the Srisailam Highway · gated communities near the airport',
    intro: [
      'Tukkuguda sits on the Srisailam Highway, just off the ORR and east of the airport. Open land here has brought gated villa communities with larger homes and more green around them, further out on the highway towards Thummaloor.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} villa projects in Tukkuguda and Thummaloor, all gated communities with 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with gated villa communities in Tukkuguda and Thummaloor with 4 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['About 10 km from the airport', 'Gated villa communities', 'On the Srisailam Highway'],
    map: { query: 'Tukkuguda, Hyderabad, Telangana', zoom: 13 },
    reach: [['Airport', 'about 10 km'], ['Charminar and the old city', 'about 18 to 20 km'], ['Financial District', 'about 34 to 37 km']],
    whatsapp: 'Hi, I would like the Tukkuguda villa shortlist.',
    projects: {
      kicker: 'Projects in Tukkuguda · projects in Thummaloor',
      title: 'All projects in Tukkuguda',
      lede: 'Every project we represent in Tukkuguda and Thummaloor, in one place. Filter by bedrooms, status and amenities. Each project page has floor plans, RERA details and site photos.',
    },
    villas: {
      kicker: 'Villas in Tukkuguda · 4 BHK villas',
      title: 'Luxury villas in Tukkuguda',
      body: [
        'Villas are what Tukkuguda does. The gated communities we work with here have 4 BHK homes, with published sizes from about 4,500 sq ft to around 6,100 sq ft, clubhouses and landscaped streets.',
        'If you want an independent home with room around it and an easy drive to the airport, start here. We’ll help you compare plot sizes, facing, layouts and possession dates side by side.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Shamshabad', to: '/areas/shamshabad' },
    },
    apartments: {
      kicker: 'Apartments near Tukkuguda',
      title: 'Looking for an apartment near Tukkuguda?',
      body: [
        'The projects we represent in Tukkuguda are all villa communities. The nearest apartment homes we work with are at Gaganpahad, on the Bengaluru highway near Shamshabad.',
      ],
      more: 'Apartments near Shamshabad',
      moreTo: '/areas/shamshabad',
    },
    ready: {
      kicker: 'Ready to move villas in Tukkuguda',
      title: 'Ready to move homes in Tukkuguda',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Tukkuguda · connectivity',
      title: 'Living in Tukkuguda',
      lede: 'Tukkuguda is open, green and quieter than the city, built around the ORR and the Srisailam Highway. Here’s what everyday life looks like.',
      cards: [
        { h: 'The airport', p: 'Tukkuguda is about 10 km from the airport by road, so flights are a short drive away. It suits frequent flyers and families who travel often.' },
        { h: 'Getting around', p: 'The ORR has an exit at Tukkuguda, and the Srisailam Highway runs through it towards Thummaloor. Most families here drive.' },
        { h: 'Offices', p: 'The Financial District is about 34 to 37 km by road, mostly over the ORR. Daily office commuters to the west side should weigh this.' },
        { h: 'Schools, hospitals and shops', p: 'Everyday shops are nearby, with more in Shamshabad. For a wider choice of schools and larger hospitals, families often look towards the city. Ask us what is closest to each project.' },
      ],
    },
    compare: {
      kicker: 'Tukkuguda or Shamshabad',
      title: 'Tukkuguda or Shamshabad: which suits you',
      body: [
        'Tukkuguda is on the Srisailam Highway, where most of the villa communities on this side are, with more space and green. Shamshabad, Mamidipally and Gaganpahad sit on the Bengaluru highway, closer to the city, with apartments as well as villas.',
        'If you want a villa with room around it, start with Tukkuguda. If you want to be nearer the city or prefer an apartment, look at Shamshabad.',
      ],
      guide: { label: 'Homes in Shamshabad', to: '/areas/shamshabad' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Tukkuguda property FAQs',
    faqs: [
      { q: 'Is Tukkuguda a good place to buy a villa?', a: 'If you want a gated villa with more space and green around it and an easy drive to the airport, it is worth a look. The trade-off is a longer drive to the Financial District and fewer schools and shops nearby than on the west side.' },
      { q: 'How far is Tukkuguda from the airport?', a: 'About 10 km by road. Drive time depends on the project and the traffic.' },
      { q: 'How far is Tukkuguda from the Financial District?', a: 'About 34 to 37 km by road, mostly over the ORR.' },
      { q: 'Is Tukkuguda the same as Shamshabad?', a: 'No. Both are on the airport side, but Tukkuguda is on the Srisailam Highway and Shamshabad is on the Bengaluru highway. Each has its own guide.' },
      { q: 'Are there ready to move villas in Tukkuguda?', a: 'Use the status filter above, or message us and we’ll tell you which homes are closest to handover.' },
    ],
    cta: {
      title: 'Want the Tukkuguda villa shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send the projects that fit, with floor plans, and set up the site visits.',
    },
  },
  gachibowli: {
    slug: 'gachibowli',
    route: '/areas/gachibowli',
    name: 'Gachibowli & Raidurg',
    match: ['raidurg', 'rai durg', 'gachibowli'],
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1795799708809-ext-towers-official.jpg',
      alt: 'Auro Anantha towers, Raidurg',
    },
    h1: 'Luxury apartments in Gachibowli and Raidurg, Hyderabad',
    kicker: 'Apartments in Raidurg · flats near Gachibowli · luxury towers near HITEC City',
    intro: [
      'Raidurg sits between Gachibowli, HITEC City and Jubilee Hills, at the heart of Hyderabad’s office corridor. Land here is scarce, so the homes are in high-rise towers, and the ones we represent offer only large residences.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, all luxury towers with 4, 5 and 6 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with luxury towers here with 4, 5 and 6 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Next to HITEC City', 'High-rise luxury towers', 'Large 4 BHK and up'],
    map: { query: 'Raidurg, Hyderabad, Telangana', zoom: 14 },
    reach: [['HITEC City', 'about 2 to 7 km'], ['Gachibowli', 'about 6 km'], ['Financial District', 'about 8 to 9 km']],
    whatsapp: 'Hi, I would like the Gachibowli and Raidurg apartment shortlist.',
    projects: {
      kicker: 'Projects in Raidurg · projects near Gachibowli',
      title: 'All projects in Gachibowli and Raidurg',
      lede: 'Every project we represent in Gachibowli and Raidurg, in one place. Filter by bedrooms, status and amenities. Each project page has floor plans, RERA details and site photos.',
    },
    villas: {
      kicker: 'Villas near Gachibowli',
      title: 'Looking for a villa near Gachibowli?',
      body: [
        'This close to HITEC City, land is too scarce for villa communities, so the projects we represent here are all apartment towers.',
        'If you want a villa with its own plot, the nearest gated villa communities we work with are to the west, in Gandipet, Mokila and Kollur.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Gandipet and Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: '4 BHK flats in Raidurg · 5 BHK apartments near Gachibowli',
      title: 'Luxury apartments in Raidurg',
      body: [
        'The towers we work with in Raidurg have 4, 5 and 6 BHK homes, from about 3,600 sq ft to around 8,000 sq ft, with few homes on each floor. One overlooks Malkam Cheruvu lake.',
        'They suit families who want a large home a short drive from HITEC City and Gachibowli. We’ll help you compare layouts, floors, views and possession dates side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move apartments in Raidurg',
      title: 'Ready to move homes in Raidurg',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Raidurg · living near Gachibowli · connectivity',
      title: 'Living in Gachibowli and Raidurg',
      lede: 'This is the middle of Hyderabad’s office corridor. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'HITEC City is about 2 to 7 km away by road, Gachibowli about 6 km and the Financial District about 8 to 9 km, depending on the project. Short commutes are the main reason people buy here.' },
        { h: 'Metro and roads', p: 'Raidurg has a station on the Hyderabad Metro, and the ORR is reached through Gachibowli and the Financial District. The airport is about 35 km by road.' },
        { h: 'Schools and hospitals', p: 'Schools, colleges and large hospitals in Gachibowli, Kondapur and HITEC City are a short drive away. Ask us what is closest to each project.' },
        { h: 'Shops and lakes', p: 'Malls, restaurants and everyday shops are all around. Malkam Cheruvu lake in Raidurg is a green break in a busy area.' },
      ],
    },
    compare: {
      kicker: 'Raidurg vs Financial District · apartments in west Hyderabad',
      title: 'Raidurg or the Financial District: which suits you',
      body: [
        'Raidurg is closer to HITEC City, Jubilee Hills and the Metro, and is more established, with shops and services all around. Homes here are fewer and only in towers.',
        'The Financial District and Neopolis have more new towers and more choice, closer to the ORR. If your office is in HITEC City, start here; if it is in the Financial District, compare both. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Financial District and Neopolis guide', to: '/areas/financial-district-neopolis' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Gachibowli and Raidurg property FAQs',
    faqs: [
      { q: 'Is Raidurg a good place to buy an apartment?', a: 'If you work in HITEC City or Gachibowli and want a large home with a short commute, it is worth a look. The trade-off is busy roads at peak hours and fewer projects to choose from.' },
      { q: 'How far is Raidurg from HITEC City?', a: 'About 2 to 7 km by road, depending on the project. Drive time depends on the traffic.' },
      { q: 'Is Raidurg part of Gachibowli?', a: 'Raidurg is next to Gachibowli, between it and Jubilee Hills. Projects here are often marketed as Gachibowli, so we list both on this page.' },
      { q: 'Are there villas in Gachibowli or Raidurg?', a: 'The projects we represent here are all apartment towers. For gated villa communities, look at Gandipet, Mokila or Kollur.' },
      { q: 'Are there ready to move homes in Raidurg?', a: 'The projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes are closest to handover.' },
    ],
    cta: {
      title: 'Want the Gachibowli and Raidurg shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send the projects that fit, with floor plans, and set up the site visits.',
    },
  },
  'jubilee-hills': {
    slug: 'jubilee-hills',
    route: '/areas/jubilee-hills',
    name: 'Jubilee Hills & Shaikpet',
    match: ['jubilee hills', 'shaikpet'],
    hero: {
      src: 'https://dprstorage.b-cdn.net/gallery/1796403270227-hero-source-elevation.jpg',
      alt: 'The World towers, Jubilee Hills',
    },
    h1: 'Luxury apartments in Jubilee Hills and Shaikpet, Hyderabad',
    kicker: 'Apartments in Jubilee Hills · flats in Shaikpet · luxury towers near Banjara Hills',
    intro: [
      'Jubilee Hills is one of Hyderabad’s most established addresses, next to Banjara Hills and a short drive from HITEC City. New homes here are rare, and the luxury towers we represent stand on its western side, in Shaikpet.',
    ],
    introCount: (n) => (n
      ? `RW Realty works with ${n} projects here, all luxury towers with 3, 4 and 5 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.`
      : 'RW Realty works with luxury towers here with 3, 4 and 5 BHK homes. Tell us what you’re looking for and we’ll walk you through the ones that fit.'),
    facts: ['Next to Banjara Hills', 'High-rise luxury towers', 'Close to HITEC City'],
    map: { query: 'Shaikpet, Jubilee Hills, Hyderabad, Telangana', zoom: 14 },
    reach: [['Banjara Hills', 'about 4 to 7 km'], ['HITEC City', 'about 4 to 8 km'], ['Financial District', 'about 9 to 11 km']],
    whatsapp: 'Hi, I would like the Jubilee Hills and Shaikpet apartment shortlist.',
    projects: {
      kicker: 'Projects in Jubilee Hills · projects in Shaikpet',
      title: 'All projects in Jubilee Hills and Shaikpet',
      lede: 'Every project we represent in Jubilee Hills and Shaikpet, in one place. Filter by bedrooms, status and amenities. Each project page has floor plans, RERA details and site photos.',
    },
    villas: {
      kicker: 'Villas near Jubilee Hills',
      title: 'Looking for a villa near Jubilee Hills?',
      body: [
        'Jubilee Hills is known for independent bungalows, but these rarely come up as new projects. The new projects we represent here are all apartment towers.',
        'If you want a villa in a gated community, the ones we work with are to the west, in Gandipet, Mokila and Kollur.',
      ],
      more: 'All luxury villas in Hyderabad',
      moreTo: '/buy/luxury-villas-hyderabad',
      altLink: { label: 'Villas in Gandipet and Mokila', to: '/areas/gandipet-mokila' },
    },
    apartments: {
      kicker: '4 BHK flats in Shaikpet · luxury apartments in Jubilee Hills',
      title: 'Luxury apartments in Jubilee Hills and Shaikpet',
      body: [
        'The towers we work with here range from 3 and 4 BHK homes of about 2,900 sq ft to 5 BHK residences of around 13,000 sq ft, in gated communities with clubhouses and large amenity spaces.',
        'They suit families who want a new home at an established address, close to Banjara Hills and HITEC City. We’ll help you compare layouts, floors, views and possession dates side by side.',
      ],
      more: 'All luxury apartments in Hyderabad',
      moreTo: '/buy/luxury-apartments-hyderabad',
    },
    ready: {
      kicker: 'Ready to move apartments in Jubilee Hills',
      title: 'Ready to move homes in Jubilee Hills',
      body: 'Need to move in soon, or want to see exactly what you’re buying? These homes have their occupancy certificate, so you can walk through the actual home, check the finish and meet your future neighbours.',
    },
    living: {
      kicker: 'Living in Jubilee Hills · living in Shaikpet · connectivity',
      title: 'Living in Jubilee Hills and Shaikpet',
      lede: 'An established part of the city, between the old centre and the office corridor. Here’s what everyday life looks like.',
      cards: [
        { h: 'Offices nearby', p: 'HITEC City is about 4 to 8 km away by road and the Financial District about 9 to 11 km, depending on the project. Banjara Hills is next door.' },
        { h: 'Schools and hospitals', p: 'Well-known schools and large hospitals in Jubilee Hills, Banjara Hills and nearby are a short drive away. Ask us what is closest to each project.' },
        { h: 'Shops and dining', p: 'Jubilee Hills and Banjara Hills have many of the city’s restaurants, cafes and shops, so daily life does not depend on a long drive.' },
        { h: 'Getting around', p: 'Roads here are busy at peak hours. The airport is about 32 to 38 km by road, depending on the project.' },
      ],
    },
    compare: {
      kicker: 'Jubilee Hills vs Shaikpet · apartments in central west Hyderabad',
      title: 'Jubilee Hills or Shaikpet: what’s the difference',
      body: [
        'Jubilee Hills is the established, leafy address, with Banjara Hills next door. Shaikpet sits on its western side, towards Gachibowli, and is where the towers we represent here stand. Some are marketed as Jubilee Hills.',
        'If you want an established neighbourhood with shops and services all around and a reasonable drive to HITEC City, this side is worth a look. If you go to the Financial District every day, compare it with Raidurg and Gachibowli. We’ll tell you honestly how each project is placed.',
      ],
      guide: { label: 'Gachibowli and Raidurg guide', to: '/areas/gachibowli' },
    },
    faqKicker: 'Questions people ask on Google',
    faqTitle: 'Jubilee Hills and Shaikpet property FAQs',
    faqs: [
      { q: 'Are there new apartments in Jubilee Hills?', a: 'Yes, though new projects here are few. The luxury towers we represent are on the Shaikpet side of Jubilee Hills, with 3, 4 and 5 BHK homes.' },
      { q: 'Is Shaikpet part of Jubilee Hills?', a: 'Shaikpet is next to Jubilee Hills, on its western side. Projects there are often marketed as Jubilee Hills, so we list both on this page.' },
      { q: 'How far is Jubilee Hills from HITEC City?', a: 'About 4 to 8 km by road, depending on the project. Drive time depends on the traffic.' },
      { q: 'Are there villas in Jubilee Hills?', a: 'Jubilee Hills is known for independent bungalows, but the new projects we represent here are apartment towers. For gated villa communities, look at Gandipet, Mokila or Kollur.' },
      { q: 'Are there ready to move homes in Jubilee Hills?', a: 'The projects we represent here are still under construction. Use the status filter above, or message us and we’ll tell you which homes are closest to handover.' },
    ],
    cta: {
      title: 'Want the Jubilee Hills shortlist?',
      body: 'Tell us how many bedrooms, your budget and when you want to move. We’ll send the projects that fit, with floor plans, and set up the site visits.',
    },
  },
}
