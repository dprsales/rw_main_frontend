/**
 * Per-route SEO metadata. `Seo.jsx` reads this and writes tags into <head> on
 * navigation. Keep titles under ~60 chars, descriptions under ~155 - Google truncates past that.
 */

export const SITE = {
  name: 'Rajiv Williams',
  url: 'https://www.rajivwilliams.com',
  locale: 'en_IN',
  ogImage: '/og-default.jpg', // 1200x630 — add this to public/
  twitter: '', // '@handle' if one exists
}

export const ROUTE_SEO = {
  '/': {
    title: 'Luxury Real Estate Sales Mentor in Hyderabad | Rajiv Williams',
    description:
      '₹2,700 Cr generated, 1,200 professionals coached, 16 years in Hyderabad luxury real estate. We coach, consult, and deliver sales mandates and brand work.',
  },
  '/developers/sales-training': {
    title: 'Luxury Real Estate Sales Coaching in Hyderabad | Rajiv Williams',
    description:
      '1,200 sales professionals coached across 16 years. Luxury real estate sales coaching in Hyderabad for developers, sales leadership, and top closers.',
  },
  '/luxurysales': {
    title: 'Luxury Sales Mastery | Sales Coaching | Rajiv Williams',
    description:
      'Luxury buyer psychology, premium positioning, and high-value closing for developers and luxury real-estate sales professionals in Hyderabad.',
  },
  '/highticketsales': {
    title: 'High Ticket Sales Mastery | Sales Coaching | Rajiv Williams',
    description:
      'High-ticket conversion, objection handling, negotiation, and closing for developers and real-estate sales professionals in Hyderabad.',
  },
  '/one-to-one': {
    title: 'One-to-One Mentoring | Sales Coaching | Rajiv Williams',
    description:
      'One-to-one sales mentoring with Rajiv Williams for CXOs, senior sales leaders and ambitious real estate sales professionals in Hyderabad, built on your own deals.',
  },
  /* Legacy path; app redirects to /projects. */
  '/project-hyderabad': {
    title: 'Investment Advisory | Projects in Hyderabad | Rajiv Williams',
    description:
      'Browse luxury and premium homes across Hyderabad by area. Open a project for a closer look, or talk to an expert.',
  },
  '/developers/sales-consulting': {
    title: 'Real Estate Sales Consulting for Developers | Rajiv Williams',
    description:
      'Sales consulting: audit, process design, deployment support, and refinement so a developer sales operation converts without living on discounts.',
  },
  '/brandconsulting': {
    title: 'Brand Consulting for Real Estate Developers | Rajiv Williams',
    description:
      '16 years in Hyderabad inventory. Our brand consulting helps developers sell with the right brand language and buyer psychology.',
  },
  '/socialmedia': {
    title: 'Social Media Management for Real Estate Brands | Rajiv Williams',
    description:
      'Our social media management for Hyderabad developers: Instagram, Facebook, YouTube, LinkedIn, X, Threads, creatives, ads, plus SEO and local visibility add-ons.',
  },
  '/happeninghyderabad': {
    title: 'Happening Hyderabad | Reach the people who build the city',
    description:
      '88k+ LinkedIn followers. 5 lakh+ organic impressions every 90 days. Feature your brand on Happening Hyderabad.',
    ogImage: '/happeninghyderabad/og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: 'Happening Hyderabad, city stories from Team RW',
    ogImage: '/happeninghyderabad/og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: 'Happening Hyderabad, city stories from Team RW',
  },
  /* Legacy paths; app redirects to /brandconsulting. */
  '/brandingconsulting': {
    title: 'Brand Consulting for Real Estate Developers | Rajiv Williams',
    description:
      '16 years in Hyderabad inventory. Our brand consulting helps developers sell with the right brand language and buyer psychology.',
  },
  '/consulting/brand-consulting': {
    title: 'Brand Consulting for Real Estate Developers | Rajiv Williams',
    description:
      '16 years in Hyderabad inventory. Our brand consulting helps developers sell with the right brand language and buyer psychology.',
  },
  '/developers/sales-mandate': {
    title: 'Sales Mandate | Exclusive Luxury Project Sales, Hyderabad',
    description:
      'We take full ownership of sales strategy, a dedicated onsite team, and end-to-end funnel management for luxury residential projects across Hyderabad.',
  },
  '/realty/portfolio': {
    title: 'About Rajiv Williams | Track Record, Hyderabad',
    description:
      '16+ years, ₹2,700 Cr generated, 1,200 professionals coached. We lead coaching and consulting. Our team runs mandates and brand delivery.',
  },
  /* Same page as above; /realty/portfolio redirects to /about. */
  '/realty/listings': {
    title: 'Verified Property Listings in Hyderabad | RW Realty',
    description:
      'Browse verified apartments, villas and plots. Every listing is reviewed by the RW Realty team before it goes live.',
  },
  '/sell': {
    title: 'Sell or Rent Your Property in Hyderabad, List Free | RW Realty',
    description:
      'Upload your Hyderabad property for free with RW Realty to sell or rent. We verify every listing and show it to serious buyers.',
  },
  '/listings/login': {
    title: 'Listing Login | RW Realty',
    description: 'Sign in with a one-time email code to manage your property listings with us.',
  },
  '/listings/dashboard': {
    title: 'Listing Dashboard | RW Realty',
    description: 'Manage your submitted property listings and enquiries.',
  },
  '/careers': {
    title: 'Careers in Luxury Real Estate Sales, Hyderabad | Rajiv Williams',
    description:
      'Sales, business development, client relations and operations roles on exclusive luxury mandates. Premium inventory, in-house coaching, uncapped incentives.',
  },
  '/templates': {
    title: 'Free Realty Forms for Brokers, Hyderabad | Rajiv Williams',
    description:
      'Forms a Hyderabad channel partner or broker fills across the deal: lead intake, builder relations, inventory, closing, and compliance.',
  },
  '/areas/kokapet/villas': {
    title: 'Kokapet Villas vs Sky Villas – What Is Included?',
    description:
      'Compare ground-level villas and sky villas in Kokapet. Check private entrances, terrace rights and access to a garden.',
  },
  '/areas/kokapet/apartments': {
    title: 'Kokapet Apartments – Floor Prices and Views',
    description:
      'Calculate the floor premium on a Kokapet apartment and find out how to compare a promised view with a lower flat in the same tower.',
  },
  '/areas/financial-district-neopolis/villas': {
    title: 'Luxury Villas in Financial District and Neopolis, Hyderabad | Rajiv Williams',
    description:
      'Every luxury villa project we represent in Financial District and Neopolis, Hyderabad, with BHK, size and possession. Filter by bedrooms, status and amenities, then get a shortlist and site visit.',
    noindex: true,
  },
  '/areas/financial-district-neopolis/apartments': {
    title: '4 BHK Flats in Financial District and Neopolis',
    description:
      'Assess four-bedroom flats in the Financial District and Neopolis using the full floor plan, lift capacity and privacy at the front door.',
  },
  '/areas/gandipet-mokila/villas': {
    title: 'Gandipet and Mokila villas with private gardens',
    description:
      'Compare private gardens in Gandipet and Mokila villas. See how a driveway, service areas and the shape of the plot change usable space.',
  },
  '/areas/gandipet-mokila/apartments': {
    title: 'Gandipet & Mokila Apartments With Balconies',
    description:
      'Compare balcony layouts in Gandipet and Mokila apartments and find out how much usable outdoor space you get beyond the carpet area.',
  },
  '/areas/kollur/villas': {
    title: 'Corner villas in Kollur',
    description:
      'Calculate what a corner plot in Kollur costs per additional square yard and compare outdoor privacy with a villa inside the row.',
  },
  '/areas/kollur/apartments': {
    title: 'Three-bedroom apartments near Kollur',
    description:
      'Compare the smallest and largest advertised 3 BHK sizes at CyberZed near Kollur and work out how extra area affects monthly costs.',
  },
  '/areas/tellapur/villas': {
    title: 'Luxury Villas in Tellapur, Hyderabad | Rajiv Williams',
    description:
      'Every luxury villa project we represent in Tellapur, Hyderabad, with BHK, size and possession. Filter by bedrooms, status and amenities, then get a shortlist and site visit.',
    noindex: true,
  },
  '/areas/tellapur/apartments': {
    title: 'Tellapur Apartments – Comparing Phases',
    description:
      'Compare two Tellapur apartment phases using rent saved, clubhouse access and the date you can actually occupy each flat.',
  },
  '/areas/manikonda-puppalguda/villas': {
    title: 'Luxury Villas in Puppalaguda and Manikonda, Hyderabad | Rajiv Williams',
    description:
      'Every luxury villa project we represent in Puppalaguda and Manikonda, Hyderabad, with BHK, size and possession. Filter by bedrooms, status and amenities, then get a shortlist and site visit.',
    noindex: true,
  },
  '/areas/manikonda-puppalguda/apartments': {
    title: 'Large apartments in Puppalaguda and Manikonda',
    description:
      'Decide whether a Manikonda or Puppalaguda apartment needs another bedroom or a better kitchen, utility area and workspace.',
  },
  '/projects': {
    title: 'All Luxury Projects in Hyderabad: Villas and Apartments | Rajiv Williams',
    description:
      'Every luxury villa community and apartment project we represent in Hyderabad, live. Filter by area, BHK and status, then open floor plans, RERA details and photos.',
  },
  '/developers': {
    title: 'For Developers: Sales Mandate, Marketing and Sales Consulting in Hyderabad | Rajiv Williams',
    description:
      'Hyderabad developers work with Team Rajiv Williams to sell whole projects, launch with a strong brand, lift site-visit closures, coach sales teams and bring in channel partners.',
  },
  '/developers/case-studies': {
    title: 'Real Estate Sales Case Studies, Hyderabad | Rajiv Williams',
    description:
      'Success stories from Hyderabad projects: 60+ flats sold in Narsingi, 40+ sales in Kollur, ₹350 crore in Miyapur, and teams trained for luxury buyers.',
  },
  '/notes': {
    title: "Rajiv's Notes on Luxury Sales and Sales Teams | Rajiv Williams",
    description:
      'Short notes by Rajiv Williams on how luxury buyers decide, site visit follow-up, leading sales teams and selling for Hyderabad developers.',
  },
  '/about/team': {
    title: 'Our Team in Hyderabad Real Estate | Rajiv Williams',
    description:
      'Meet Team RW in Hyderabad: Rajiv Williams, CEO & MD, Priyanka Panda, Director of Sales, and Sridevi Vinjimur, Director of Operations.',
  },
  '/reviews': {
    title: 'Reviews: What Hyderabad Real Estate Leaders Say | Rajiv Williams',
    description:
      'Authentic recommendations from real estate leaders, sales professionals and industry colleagues who have worked with Rajiv Williams.',
  },
  '/buy/nri-property-investment-hyderabad': {
    title: 'NRI Property Investment in Hyderabad | Rajiv Williams',
    description:
      'Buy a villa or apartment in Hyderabad from abroad: video walkthroughs, document checks and power of attorney support. How NRIs buy, documents needed and where to buy.',
  },
  '/buy': {
    title: 'Buy Luxury Property in Hyderabad: Villas and Apartments | Rajiv Williams',
    description:
      'Browse every luxury villa and apartment project we represent in Hyderabad, by home type or by area, with floor plans and RERA details. Get a shortlist and book site visits.',
  },
  '/buy/luxury-villas-hyderabad': {
    title: 'Luxury Villas in Hyderabad: Gated Villa Communities | Rajiv Williams',
    description:
      'Every luxury villa project we represent in Hyderabad, from Mokila, Kokapet and Narsingi to Kollur and Shamshabad. 4 and 5 BHK villas, filter by area and status, book a site visit.',
  },
  '/buy/luxury-apartments-hyderabad': {
    title: 'Luxury Apartments in Hyderabad: High-Rise Towers | Rajiv Williams',
    description:
      'Every luxury apartment project we represent in Hyderabad, from Kokapet, Narsingi and Tellapur to the Financial District. 3, 4 and 5 BHK flats, filter by area and status, book a site visit.',
  },
  '/areas': {
    title: 'Luxury Homes in Hyderabad by Area | Rajiv Williams',
    description:
      'Area guides for luxury villas and apartments in Hyderabad: Kokapet, Financial District, Narsingi, Tellapur, Kollur, Gandipet, Mokila and Puppalaguda.',
  },
  '/areas/kokapet': {
    title: 'Kokapet vs Narsingi – Is the Price Gap Worth It?',
    description:
      'Flats in Kokapet can cost ₹40 lakh more than Narsingi. Buyers can check the carpet area, rent and Neopolis location before paying the higher price.',
  },
  '/areas/financial-district-neopolis': {
    title: 'Financial District vs Neopolis – Hyderabad Homes',
    description:
      'Compare homes near the Financial District and Neopolis. Calculate the time saved by living closer to work for two or five office days.',
  },
  '/areas/manikonda-puppalguda': {
    title: 'Manikonda or Puppalaguda for an apartment?',
    description:
      'Identify duplicate listings across Manikonda and Puppalaguda, compare their actual inclusions and avoid visiting the same flat three times.',
  },
  '/areas/kollur': {
    title: 'Kollur homes and nearby Osman Nagar projects',
    description:
      'Check whether a project marketed near Kollur is in Osman Nagar and compare quoted rates using homes with similar handover dates and extras.',
  },
  '/areas/narsingi': {
    title: 'Homes in Narsingi and Manchirevula',
    description:
      'Compare Narsingi and Manchirevula homes using the actual school bus route, pickup times and your apartment’s residential gate.',
  },
  '/areas/narsingi/villas': {
    title: '5 BHK Villas in Narsingi and Manchirevula',
    description:
      'Choose a villa in Narsingi or Manchirevula for a joint family. See when five bedrooms still leave too little space downstairs.',
  },
  '/areas/jubilee-hills': {
    title: 'Jubilee Hills vs Shaikpet – Apartment Costs',
    description:
      'Compare a furnished Jubilee Hills apartment with a bare Shaikpet flat. Estimate what you will spend on replacing interiors and moving in.',
  },
  '/areas/jubilee-hills/apartments': {
    title: 'Jubilee Hills and Shaikpet Flats – Slopes and Views',
    description:
      'Buying a flat on a slope in Jubilee Hills or Shaikpet? Learn how street levels affect privacy, access and the view from the bedroom.',
  },
  '/areas/gachibowli': {
    title: 'Gachibowli or Raidurg for a home near work?',
    description:
      'Compare Gachibowli and Raidurg homes for a household without a car. Calculate when feeder rides could erase the savings on rent.',
  },
  '/areas/gachibowli/apartments': {
    title: 'Large apartments in Raidurg and Gachibowli',
    description:
      'Estimate the monthly cost of a larger apartment in Gachibowli or Raidurg and compare the rooms, parking and circulation you gain.',
  },
  '/areas/shamshabad': {
    title: 'Where to live near Hyderabad airport in Shamshabad',
    description:
      'Buying near Hyderabad airport? Compare staff pickups and cab costs from Shamshabad for early departures, rotating shifts and late arrivals.',
  },
  '/areas/shamshabad/villas': {
    title: 'Villas near Shamshabad and Mamidipally',
    description:
      'Compare villa maintenance in Shamshabad and Mamidipally for frequent travellers. Check who looks after your home between trips.',
  },
  '/areas/tukkuguda': {
    title: 'Tukkuguda or Shamshabad for a home in south Hyderabad?',
    description:
      'Check the ORR distance from Tukkuguda to Shamshabad and compare two daily journeys for a family working near the airport and Raviryal.',
  },
  '/areas/tukkuguda/villas': {
    title: 'Four-bedroom villas in Tukkuguda',
    description:
      'Compare 4 BHK villas in Tukkuguda by how much space each floor adds and how well the home works for parents and overnight guests.',
  },
  '/areas/shamshabad/apartments': {
    title: 'Gaganpahad Apartments Near Shamshabad Airport',
    description:
      'Explore Gaganpahad apartments near Shamshabad airport. Compare bedroom orientation and assess noise for a shift worker’s sleep schedule.',
  },
  '/areas/kondapur': {
    title: 'Choosing a flat in Kondapur',
    description:
      'Compare Kondapur flats near Kothaguda and the Botanical Garden by the entrances, walking routes and conveniences you will actually use.',
  },
  '/areas/nallagandla': {
    title: 'Nallagandla or Tellapur for a family near Lingampally',
    description:
      'Decide between a Nallagandla apartment and a Tellapur villa for parents who prefer one level, with examples of both home types.',
  },
  '/areas/kukatpally': {
    title: 'Buying a resale flat in Kukatpally or KPHB',
    description:
      'Estimate the cost of a Kukatpally resale flat after repairs and association dues. Check access to KPHB Colony and Kukatpally Metro.',
  },
  '/areas/moosapet': {
    title: 'Moosapet Flats – Metro Commute to Raidurg',
    description:
      'Plan the Moosapet to Raidurg Metro journey via Ameerpet. Compare the rent and walking time for flats on either side of the road.',
  },
  '/areas/miyapur': {
    title: 'Miyapur or Nizampet for a three-bedroom flat',
    description:
      'Is a study in Nizampet worth a longer ride to Miyapur Metro? Weigh the extra space against your actual number of office days.',
  },
  '/areas/bachupally': {
    title: 'Choosing a home in Bachupally around school timings',
    description:
      'Compare Bachupally homes by school transport timings and see how the order of stops can give your child more time at home.',
  },
  '/areas/bowrampet': {
    title: 'Independent houses and plots in Bowrampet',
    description:
      'Compare two 200-square-yard plots in Bowrampet and see how road frontage changes the space available for parking, stairs and a garden.',
  },
  '/areas/patancheru': {
    title: 'Patancheru Homes for Shift Workers',
    description:
      'Choose a Patancheru home around plant shifts and staff transport. Check daytime noise and the ORR distance to Kokapet.',
  },
  '/areas/banjara-hills': {
    title: 'Buying an apartment in Banjara Hills',
    description:
      'Buying in a small Banjara Hills building? Compare repair reserves and owner contributions before relying on the monthly maintenance bill.',
  },
  '/areas/somajiguda': {
    title: 'Somajiguda Flats for Parents – Access Guide',
    description:
      'Find a Somajiguda apartment for older parents with step-free access, convenient errands and a practical route to Irrum Manzil Metro.',
  },
  '/areas/mucherla-fourth-city': {
    title: 'Mucherla Land and Bharat Future City Boundaries',
    description:
      'Check a Mucherla plot against the Bharat Future City plans. Learn what a survey number, an access road and a location map can establish.',
  },
  '/areas/narsingi/apartments': {
    title: '2 BHK vs 3 BHK Apartments in Narsingi',
    description:
      'Compare a 2 BHK and a 3 BHK in Narsingi by the cost of an extra room and how often guests or family members would use it.',
  },
  '/areas/tellapur': {
    title: 'Moving to Tellapur before the next school term',
    description:
      'Work backwards from the school term to choose a Tellapur home. Allow time for handover, interiors and moving from your rental.',
  },
  '/areas/gandipet-mokila': {
    title: 'Gandipet or Mokila for a family home?',
    description:
      'Weigh a larger Mokila plot against a Gandipet home. See how a second vehicle or regular hired transport can change the five-year comparison.',
  },
  '/careers/apply': {
    title: 'Apply to Team RW | Real Estate Sales Jobs, Hyderabad',
    description:
      'Apply for sales, business development, client relations and operations roles with Team RW in Hyderabad. Share your details and the role you want.',
  },
  '/happeninghyderabad/form': {
    title: 'Feature brief | Happening Hyderabad',
    description:
      'Send a feature brief to Happening Hyderabad in three short steps: who you are, what you want featured, and your story. The team reviews it and replies by email.',
    ogImage: '/happeninghyderabad/og.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: 'Happening Hyderabad, city stories from Team RW',
  },
  '/brandconsultingchecklist': {
    title: 'Branding Site-Visit Checklist | Rajiv Williams',
    description: 'Internal site-visit checklist for our brand consulting team.',
    noindex: true,
  },
  '/vendorpartner': {
    title: 'Vendor Partner | Share Your Work | Rajiv Williams',
    description:
      'Become a vendor partner of Rajiv Williams in Hyderabad. Share a profile photo, what you offer and links to your work, and our team reviews every submission.',
  },
  '/channelpartner': {
    title: 'Channel Partners, Sell Luxury Inventory | Rajiv Williams',
    description:
      'Exclusive RW Realty mandates, golden-rate commissions, in-house sales training and warm leads. Apply to become a channel partner with us.',
  },
  '/partner': {
    title: 'Channel Partners, Sell Luxury Inventory | Rajiv Williams',
    description:
      'Exclusive RW Realty mandates, golden-rate commissions, in-house sales training and warm leads. Apply to become a channel partner with us.',
  },
  '/articles': {
    title: 'Articles on Luxury Real Estate Sales | Rajiv Williams',
    description:
      'Articles on luxury real estate sales, sales teams, buyer psychology and the Hyderabad property market, written by Rajiv Williams from live deals and mandates.',
  },
  '/content-library': {
    title: 'Sales Carousel Content Library | Rajiv Williams',
    description:
      'Free sales carousels on luxury real estate selling from Rajiv Williams. Browse the library, share your details once, then download the PDFs you need.',
  },
  '/gallery': {
    title: 'Sales Video Gallery | Rajiv Williams',
    description:
      'Watch talks on real estate sales, rejection, objections, negotiation, and revenue systems. Videos and images from our team.',
  },
  '/faqs': {
    title: 'FAQs | Coaching, Consulting, Mandates | Rajiv Williams',
    description:
      'Questions on luxury sales coaching, developer consulting, exclusive mandates, and the KRISAH assessment — grouped by the work.',
  },
  '/about': {
    title: 'About Rajiv Williams | Track Record, Hyderabad',
    description:
      '16+ years, ₹2,700 Cr generated, 1,200 professionals coached. We lead coaching and consulting. Our team runs mandates and brand delivery.',
  },
  '/enquire': {
    title: 'Property Enquiry: Buy, Sell or Rent in Hyderabad | Rajiv Williams',
    description:
      'Tell Rajiv Williams what property you want to buy, sell or rent in Hyderabad. Plots, apartments, villas and commercial. No signup, our team calls you back.',
  },
  /* Not in Google until enough requirements are live. Then remove noindex and add it to the sitemap. */
  '/requirements': {
    title: 'Property Requirements in Hyderabad | Rajiv Williams',
    description:
      'See what plots, land, homes and commercial space people are looking for in Hyderabad. Have one? Tell our team. Need one? Post your requirement.',
    noindex: true,
  },
  '/contact': {
    title: 'Contact Rajiv Williams, Hyderabad',
    description:
      'Contact Rajiv Williams in Hyderabad about sales training, sales consulting, a sales mandate, or buying a luxury home. Write to us, call, or message us on WhatsApp.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Team RW · Rajiv Williams',
    description:
      'How Team RW, operated by Rajiv Williams in Hyderabad, collects, uses, stores and shares personal information on rajivwilliams.com.',
  },
  '/terms': {
    title: 'Terms of Use | Team RW · Rajiv Williams',
    description:
      'Terms of Use for the Team RW website, including forms, assessments, chat widgets and related online tools.',
  },
  '/channelpartner/terms': {
    title: 'Channel Partner Terms | Team RW · Rajiv Williams',
    description:
      'Terms for Team RW channel partner applications: eligibility, documents, review, commissions and how a partnership starts.',
  },
  '/partner/terms': {
    title: 'Channel Partner Terms | Team RW · Rajiv Williams',
    description:
      'Terms for Team RW channel partner applications: eligibility, documents, review, commissions and how a partnership starts.',
  },
  '/start': {
    title: 'Find the Right Service | Rajiv Williams',
    description: 'Answer one to three quick questions and we point you to the right Rajiv Williams service, whether coaching, consulting or an RW Realty mandate.',
  },
  '/form': {
    title: 'Pre-Consultation Assessment | Rajiv Williams',
    description: 'A short assessment before we speak about coaching, developer consulting or an RW Realty mandate.',
    noindex: true,
  },
  '/assessment': {
    title: 'Discover where you stand before your training begins | Rajiv Williams',
    description:
      'A 20-question, 25-minute AI interview powered by KRISAH before you speak to us. Open to any role, any stage of your career.',
  },
  '/assessment/result': {
    title: 'Sixteen Areas of Specialisation After Your AI Assessment | Rajiv Williams',
    description:
      'The sixteen areas of specialisation, 90 to 120 minutes each, matched to the gaps your AI assessment report turns up. No tiers, no split between coaching and consulting.',
  },
  '/coaching/result': {
    title: 'Your Coaching Assessment Result and Recommended Coaching Areas | Rajiv Williams',
    description:
      'Your assessment score and five recommended coaching starting points, with personalised development areas and all coaching specialisations from Rajiv Williams.',
    noindex: true,
  },
  '/coaching/purchase': {
    title: 'Buy Coaching Modules, 16 Areas with Live Pricing | Rajiv Williams',
    description:
      'Select coaching modules from the sixteen areas of specialisation with live pricing. Choose fixed packages or build your own selection, then place your purchase request.',
  },
  '/coaching/form': {
    title: 'Coaching Assessment | Rajiv Williams',
    description: 'A short pre-consultation assessment for luxury real estate sales coaching in Hyderabad.',
  },
  '/consulting/form': {
    title: 'Consulting Assessment | Rajiv Williams',
    description: 'A short pre-consultation assessment for developer sales consulting in Hyderabad.',
  },
  '/realty/form': {
    title: 'RW Realty Mandate Assessment | Rajiv Williams',
    description: 'A short pre-consultation assessment for an exclusive RW Realty sales mandate.',
  },
}

/** Project detail pages get their title from API data; this is the shape. */
/**
 * Admin location text comes in many shapes ("Neopolis – Kokapet – Hyderabad", " Near KIMS
 * Hospital, At Raidurg, Gachibowli", "GREEN HILLS ROAD -  HITEC CITY"). Turn it into a short,
 * clean "Locality, Area, Hyderabad" for titles and headings. Landmark parts ("Near ...") are
 * dropped, "At X" becomes "X", shouting caps are calmed, and Hyderabad is added back only when
 * the original text said Hyderabad.
 */
export function projectArea(loc, fallback) {
  const raw = String(loc || fallback || '').trim()
  if (!raw) return ''
  const saysHyderabad = /hyderabad/i.test(raw)
  const seen = new Set()
  const parts = raw
    .split(/\s*(?:,|–|—|\/|\s-\s|\s-|-\s)\s*/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/^near\b/i.test(p))
    .map((p) => p.replace(/^at\s+/i, ''))
    .map((p) => (p === p.toUpperCase() && /[A-Z]{3}/.test(p) && !/^[A-Z]{2,5}$/.test(p)
      ? p.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
      : p))
    .filter((p) => !/^(west|south|east|north|central)?\s*hyderabad$/i.test(p))
    .filter((p) => {
      const key = p.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .slice(0, 2)
  if (!parts.length) return saysHyderabad ? 'Hyderabad' : ''
  return saysHyderabad ? `${parts.join(', ')}, Hyderabad` : parts.join(', ')
}

/* Builder brochure openings that tell Google nothing about the home ("Welcome to...", "At X, we believe..."). */
const BROCHURE_OPENING = /^(welcome|discover|experience|live the|imagine|step into|created for|conceived to|at [^,]{2,40}, we\b)/i

/**
 * The project's Google description. Keeps the team's written summary when it reads as facts;
 * when it is brochure copy, builds one from the project's own data (type, BHK, size, towers).
 */
export function projectDescription({ name, area, summary, details }) {
  const text = String(summary || '').replace(/\s+/g, ' ').trim()
  if (text.length >= 80 && !BROCHURE_OPENING.test(text)) return text
  const d = details || {}
  const bhk = [...new Set((d.bhk || []).filter(Boolean))].sort((a, b) => a - b)
  const [lo, hi] = d.sqft || []
  const fmt = (n) => Number(n).toLocaleString('en-IN')
  const kind = /villa/i.test(d.propertyType || '') ? 'villas' : /apart/i.test(d.propertyType || '') ? 'apartments' : 'homes'
  const facts = [
    bhk.length ? `${bhk.join(', ')} BHK ${kind}` : `Luxury ${kind}`,
    lo ? (hi && hi !== lo ? `of about ${fmt(lo)} to ${fmt(hi)} sq ft` : `of about ${fmt(lo)} sq ft`) : '',
  ].filter(Boolean).join(' ')
  const towers = Number(d.towers) > 1 && kind !== 'villas' ? ` across ${d.towers} towers` : ''
  const where = area ? ` in ${area}` : ''
  return `${name}${where}: ${facts}${towers}. See floor plans, amenities and location, and book a site visit with Rajiv Williams.`
}

export function projectSeo(project) {
  const name = project?.title || project?.name || 'Project'
  const area = project?.area || project?.location || 'Hyderabad'
  return {
    title: `${name}, ${area} | RW Realty`,
    description: `${name} in ${area}, Hyderabad. Floor plans, amenities and connectivity, represented by Rajiv Williams and RW Realty.`,
  }
}

export const DEFAULT_SEO = ROUTE_SEO['/']

/**
 * Google cuts titles at about 60 characters. When the page's own words already fill that,
 * drop the " | Rajiv Williams" tail so the part that matters is what shows in results.
 */
export function fitTitle(title) {
  const t = String(title || '')
  const tail = [' | Rajiv Williams', ' | RW Realty'].find((end) => t.endsWith(end))
  return t.length > 62 && tail ? t.slice(0, -tail.length) : t
}

/**
 * The page's visible H1, as React renders it. The build prerender writes this
 * into each route's static HTML so crawlers that skip JavaScript still see the
 * same heading. Keep it in step with the page when the hero copy changes.
 */
export const ROUTE_H1 = {
  '/': 'We make luxury real estate sell faster.',
  '/developers/sales-training': 'Luxury real estate sales training in Hyderabad. Break your ticket-size ceiling. Work your live pipeline with Rajiv.',
  '/developers/sales-consulting': '₹2,700+ Cr sold, quietly. Built for absorption, not brochures.',
  '/developers/sales-mandate': 'We take ownership of the sale.',
  '/brandconsulting': 'Brand consulting for developers who sell on trust',
  '/socialmedia': 'Social media that sells for Hyderabad real estate brands',
  '/happeninghyderabad': 'Reach the people who build Hyderabad.',
  '/luxurysales': 'Luxury Sales Mastery',
  '/highticketsales': 'High Ticket Sales Mastery',
  '/one-to-one': 'One-to-One Mentoring',
  '/about': 'The practitioner behind the standard.',
  '/contact': 'Write to us. We read every note.',
  '/careers': 'We are hiring some of the best people in real estate.',
  '/careers/apply': 'Apply Now.',
  '/areas/kokapet/villas': 'Luxury villas in Kokapet, Hyderabad',
  '/areas/kokapet/apartments': 'Luxury apartments in Kokapet, Hyderabad',
  '/areas/financial-district-neopolis/villas': 'Luxury villas in Financial District and Neopolis, Hyderabad',
  '/areas/financial-district-neopolis/apartments': 'Luxury apartments in Financial District and Neopolis, Hyderabad',
  '/areas/gandipet-mokila/villas': 'Luxury villas in Gandipet and Mokila, Hyderabad',
  '/areas/gandipet-mokila/apartments': 'Luxury apartments in Gandipet and Mokila, Hyderabad',
  '/areas/kollur/villas': 'Luxury villas in Kollur, Hyderabad',
  '/areas/kollur/apartments': 'Luxury apartments in Kollur, Hyderabad',
  '/areas/tellapur/villas': 'Luxury villas in Tellapur, Hyderabad',
  '/areas/tellapur/apartments': 'Luxury apartments in Tellapur, Hyderabad',
  '/areas/manikonda-puppalguda/villas': 'Luxury villas in Puppalaguda and Manikonda, Hyderabad',
  '/areas/manikonda-puppalguda/apartments': 'Luxury apartments in Puppalaguda and Manikonda, Hyderabad',
  '/buy': 'Buy luxury property in Hyderabad',
  '/projects': 'Every luxury project we represent in Hyderabad',
  '/about/team': 'The people behind Team RW',
  '/reviews': 'Reviews of Rajiv Williams from Hyderabad real estate leaders',
  '/notes': "Rajiv's Notes on luxury buyers, site visits and sales teams",
  '/developers': 'Real estate sales services for Hyderabad developers',
  '/developers/case-studies': 'Sales case studies from Hyderabad projects',
  '/buy/nri-property-investment-hyderabad': 'NRI property investment in Hyderabad',
  '/buy/luxury-villas-hyderabad': 'Luxury villas in Hyderabad',
  '/buy/luxury-apartments-hyderabad': 'Luxury apartments in Hyderabad',
  '/areas': 'Luxury homes in Hyderabad, area by area',
  '/areas/kokapet': 'Luxury apartments and villas in Kokapet, Hyderabad',
  '/areas/financial-district-neopolis': 'Luxury apartments in the Financial District and Neopolis, Hyderabad',
  '/areas/manikonda-puppalguda': 'Luxury apartments in Puppalaguda and Manikonda, Hyderabad',
  '/areas/kollur': 'Luxury villas and apartments in Kollur, Hyderabad',
  '/areas/narsingi': 'Luxury apartments and villas in Narsingi, Hyderabad',
  '/areas/narsingi/villas': 'Luxury villas in Narsingi, Hyderabad',
  '/areas/narsingi/apartments': 'Luxury apartments in Narsingi, Hyderabad',
  '/areas/jubilee-hills': 'Luxury apartments in Jubilee Hills and Shaikpet, Hyderabad',
  '/areas/jubilee-hills/apartments': 'Luxury apartments in Jubilee Hills and Shaikpet, Hyderabad',
  '/areas/gachibowli': 'Luxury apartments in Gachibowli and Raidurg, Hyderabad',
  '/areas/gachibowli/apartments': 'Luxury apartments in Raidurg and Gachibowli, Hyderabad',
  '/areas/shamshabad': 'Luxury homes in Shamshabad, Hyderabad',
  '/areas/shamshabad/villas': 'Luxury villas in Shamshabad, Hyderabad',
  '/areas/tukkuguda': 'Luxury villas in Tukkuguda, Hyderabad',
  '/areas/tukkuguda/villas': 'Villas in Tukkuguda, Hyderabad',
  '/areas/shamshabad/apartments': 'Apartments near Shamshabad, Hyderabad',
  '/areas/tellapur': 'Luxury apartments in Tellapur, Hyderabad',
  '/areas/gandipet-mokila': 'Luxury villas in Gandipet and Mokila, Hyderabad',
  '/areas/kondapur': 'Homes in Kondapur, Hyderabad',
  '/areas/nallagandla': 'Homes in Nallagandla, Hyderabad',
  '/areas/kukatpally': 'Homes in Kukatpally, Hyderabad',
  '/areas/moosapet': 'Homes in Moosapet, Hyderabad',
  '/areas/miyapur': 'Homes in Miyapur & Nizampet, Hyderabad',
  '/areas/bachupally': 'Homes in Bachupally, Hyderabad',
  '/areas/bowrampet': 'Homes in Bowrampet, Hyderabad',
  '/areas/patancheru': 'Homes in Patancheru, Hyderabad',
  '/areas/banjara-hills': 'Homes in Banjara Hills, Hyderabad',
  '/areas/somajiguda': 'Homes in Somajiguda, Hyderabad',
  '/areas/mucherla-fourth-city': 'Homes in Mucherla / Fourth City, Hyderabad',
  '/buy/plots-hyderabad': 'Plots and farm land',
  '/assessment': 'How ready are you for the interview?',
  '/articles': 'Readings from a live market.',
  '/content-library': 'Sales carousels to learn from.',
  '/gallery': 'Talks from the sales floor.',
  '/faqs': 'The questions people ask first.',
  '/channelpartner': 'Sell luxury inventory with the people who move it.',
  '/vendorpartner': 'Tell us about your business.',
  '/sell': 'Upload your property for free.',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms of Use',
  '/channelpartner/terms': 'Channel Partner Terms',
}

/**
 * Routes the build does not write a static page for: old addresses the app
 * redirects away from (their entries above stay for the Telugu SEO map) and
 * signed-in listing screens.
 */
export const PRERENDER_SKIP = [
  '/partner',
  '/partner/terms',
  '/coaching',
  '/consulting',
  '/realty',
  '/investmentadvisory',
  '/developers/investment-advisory',
  '/project-hyderabad',
  '/brandingconsulting',
  '/consulting/brand-consulting',
  '/realty/portfolio',
  '/realty/listings',
  '/coaching/form',
  '/consulting/form',
  '/realty/form',
  '/templates',
  '/listings/login',
  '/listings/dashboard',
]

/** Second address for the same page. The static copy points its canonical at the main one. */
export const ROUTE_ALIASES = {
  '/developers/project-marketing': '/brandconsulting',
  /* Old addresses that now forward to /sell. A fresh copy is written on every build so the server
     never keeps serving a stale page from an older deploy; its canonical points at /sell. */
  '/listings': '/sell',
  '/sell/resale-villas-apartments': '/sell',
  '/sell/rent-lease': '/sell',
}
