/**
 * Editorial guide copy for website pages, keyed by route.
 * Source: the content writer's doc "Rajiv-Williams-Editorial-Drafts-Humanised" (28 Dec 2026),
 * copied as written. Rendered by components/PageGuide.jsx below each page's top section.
 * Each page's Google title and description from the same doc live in seo-config.js (ROUTE_SEO).
 * `example: true` shows the doc's "Illustrative example" label above that answer.
 */
export const PAGE_GUIDES = {
  '/areas/kokapet': {
    heading: 'Kokapet apartments vs Narsingi',
    blocks: [
      {
        q: 'Is Kokapet worth ₹40 lakh more than Narsingi?',
        items: [
          { p: 'Kokapet is worth the additional ₹40 lakh for buyers who get a larger flat or a shorter daily commute. Where both flats have the same size, handover date and school route, the difference is mainly for the Kokapet address.' },
        ],
      },
      {
        q: 'How do I compare a Kokapet quote with a Narsingi quote?',
        example: true,
        items: [
          { p: 'Buyers should first check the carpet area of both the flats. For example, a flat of 1,800 sq ft carpet area in Kokapet at ₹3 crore works out to ₹16,667 per sq ft, whereas a 1,500 sq ft flat in Narsingi at ₹2.60 crore works out to ₹17,333 per sq ft.' },
          {
            table: {
              head: ['Measure', 'Kokapet', 'Narsingi'],
              rows: [
                ['Quoted price', '₹3 crore', '₹2.60 crore'],
                ['Carpet area', '1,800 sq ft', '1,500 sq ft'],
                ['Price per carpet sq ft', '₹16,667', '₹17,333'],
              ],
            },
          },
          { p: 'Families staying with elderly parents can make use of the additional 300 sq ft if it comes as a bedroom with attached bathroom. A second lounge does not justify the higher price.' },
        ],
      },
      {
        q: 'Does the higher price pay off if I rent the flat out?',
        items: [
          { p: 'Investors will not gain much from the rent. An additional rent of ₹10,000 per month comes to ₹1.2 lakh per annum, which is only 3 per cent on the additional amount of ₹40 lakh. Vacancy and maintenance have to be deducted from this. Recent rental agreements in both the areas should be checked before taking a decision.' },
        ],
      },
      {
        q: 'Is Neopolis part of Kokapet?',
        items: [
          { p: 'Yes. The Neopolis layout of HMDA is located in Kokapet, but not all the projects in Kokapet are part of Neopolis. Buyers should ask the builder for the plot number and location of the tower before agreeing to the price.' },
        ],
      },
    ],
    button: 'Compare a Kokapet quote with Narsingi',
    related: '/areas/kokapet/apartments',
    sources: 'HMDA • Neopolis',
  },
  '/areas/financial-district-neopolis': {
    heading: 'Financial District or Neopolis for a Hyderabad home?',
    blocks: [
      {
        q: 'Is it worth paying more to live near an office in Nanakramguda?',
        items: [
          { p: 'Yes, for those who are going to the office daily. An employee who goes to Nanakramguda or the Financial District only two days a week will not get much benefit from a flat which is located near the office.' },
        ],
      },
      {
        q: 'How much time does living closer to the office save?',
        items: [
          { p: 'For example, an employee staying near the office reaches 25 minutes earlier than a colleague who is coming from Neopolis, and saves the same time while going back. In 46 working weeks this comes to about 192 hours for those going five days a week and about 77 hours for those going two days a week.' },
          { p: 'If the flat near the office has one bedroom less, employees who are working from home on the other three days may face a problem for space.' },
        ],
      },
      {
        q: 'How do I compare Financial District and Neopolis commutes accurately?',
        items: [
          { p: 'Neopolis is located in Kokapet. The travel time should be taken from the parking exit of the tower to the gate of the office, and the drive should be done at the time when the employee leaves for work. For the Financial District, The Loft project of Myscape can be taken as the starting point.' },
        ],
      },
      {
        q: 'What if my company moves office?',
        items: [
          { p: 'Some buyers select a flat based on the present office only. The distance to HITEC City and to the other offices of the company should also be checked, as the flat may not be convenient if the company shifts.' },
        ],
      },
    ],
    button: 'Compare my two office routes',
    related: '/areas/financial-district-neopolis/apartments',
    sources: 'HMDA • Neopolis • The Loft',
  },
  '/areas/gandipet-mokila': {
    heading: 'Gandipet or Mokila for a family home?',
    blocks: [
      {
        q: 'When is it worth moving further out to Mokila?',
        items: [
          { p: 'Shifting to Mokila is worth it if the family is getting more space which will be used every day and can manage the longer trips. Those who work from home can benefit from a larger plot. For families with a fixed school run, Gandipet may be more convenient.' },
        ],
      },
      {
        q: 'How much of the Mokila price saving goes on travel?',
        example: true,
        items: [
          { p: 'For example, a house in Mokila is cheaper than a house in Gandipet by ₹18 lakh. The family is managing with one car at present, but after shifting it needs a second vehicle or regular hired transport which costs ₹22,000 per month.' },
          { p: 'This comes to ₹13.2 lakh in five years, and only ₹4.8 lakh is left from the saving of ₹18 lakh. Families who already have two cars need not add this cost, as it is not caused by the shifting.' },
        ],
      },
      {
        q: 'Can I buy a plot in Mokila and build my own house?',
        items: [
          { p: 'Yes. The Mokila layout of HMDA is one of the residential layouts on the Shankarpally corridor. For any individual plot, the permitted use and approved dimensions should be checked before giving the drawings work to an architect.' },
        ],
      },
      {
        q: 'How do I test the commute before moving?',
        items: [
          { p: 'The family should take the busiest working day and do the school pickup, evening class and return trip from both the addresses. The trips in which the parent is driving alone should also be counted.' },
        ],
      },
    ],
    button: 'Compare Gandipet and Mokila homes',
    related: '/areas/gandipet-mokila/villas',
    sources: 'HMDA • Mokila',
  },
  '/areas/narsingi': {
    heading: 'Homes in Narsingi and Manchirevula',
    blocks: [
      {
        q: 'When is a Narsingi address worth a higher price?',
        items: [
          { p: 'A higher price in Narsingi is justified when the entrance, road or phase of the project reduces the daily travel of the family. Two projects located in Narsingi can have different routes to the same school or office, so buyers should check the route from the block where the flat is located.' },
        ],
      },
      {
        q: 'Does living closer to school mean a shorter bus ride?',
        example: true,
        items: [
          { p: 'No, not in all cases. The school bus picks up children in a fixed order. For example, if the bus comes at 7.05 am to one project and 7.35 am to another project, the second child gets 30 minutes more at home every morning, though both of them reach the school at 8 am.' },
          { p: 'This comes to 90 hours in a year of 180 school days. The pickup timings are available with the transport department of the school.' },
        ],
      },
      {
        q: 'What address should I give the school for bus timings?',
        items: [
          { p: 'Parents should give the gate, tower and phase of the project and also ask about the drop timing in the afternoon. Those buying on the Manchirevula side should confirm that the bus passes through the road in front of the project.' },
        ],
      },
      {
        q: 'How do I compare home sizes within Narsingi?',
        items: [
          { p: 'Buyers can compare two sizes in the same project. Rajapushpa has listed 2 BHK and 3 BHK flats at Provincia in Narsingi. The price difference between the two sizes will help in comparing the rates in other localities.' },
        ],
      },
    ],
    button: 'Shortlist by school pickup point',
    related: '/areas/narsingi/apartments',
    sources: 'Provincia',
  },
  '/areas/tellapur': {
    heading: 'Moving to Tellapur before the next school term',
    blocks: [
      {
        q: 'Can we move into a Tellapur apartment before school starts?',
        items: [
          { p: 'Yes, but only if the builder hands over the flat well before the reopening of schools. Interior works such as kitchen and wardrobes may have to be taken up after the handover of a new flat in Tellapur, and the family may have to stay in a rented house till then.' },
        ],
      },
      {
        q: 'How long before school starts do I need the keys?',
        example: true,
        items: [
          { p: 'The keys are required around seven weeks before the school reopens. For example, if the school reopens on 15 June, six weeks will go for interiors and one week for shifting, so the flat should be available by 27 April. A flat which is handed over on 31 May will be late by about five weeks.' },
          { p: 'Parents should ask the contractor about the items which can be made in advance and also take a quote for shifting two times.' },
        ],
      },
      {
        q: 'Should I look at Nallagandla too?',
        items: [
          { p: 'Yes. Nallagandla is suitable for families travelling regularly to Lingampally, provided a ready-to-occupy flat is available there before the school date.' },
        ],
      },
      {
        q: 'Are there villas in Tellapur as well as apartments?',
        items: [
          { p: 'Yes. Rajapushpa has a villa project named Green Dale in Tellapur with 4 BHK and 5 BHK villas. Families staying with elderly parents should check the number of rooms on the ground floor.' },
        ],
      },
    ],
    button: 'Find homes for my move date',
    related: '/areas/tellapur/apartments',
    sources: 'Green Dale',
  },
  '/areas/kollur': {
    heading: 'Kollur homes and nearby Osman Nagar projects',
    blocks: [
      {
        q: 'Does “near Kollur” mean the project is in Kollur?',
        items: [
          { p: 'Not in all cases. Some builders mention Kollur because it is a known place near the project. CyberZed by Aparna is advertised as near Kollur, but the address given by the developer is Osman Nagar.' },
        ],
      },
      {
        q: 'How do I check whether a comparable sale is relevant?',
        items: [
          { p: 'For example, an owner says that a flat nearby was sold at ₹8,500 per sq ft and he is asking ₹8,300. For a flat of 2,000 sq ft, the discount comes to ₹4 lakh. This is correct only if both the rates are for the same type of area and the flats have a similar handover stage and location.' },
          { p: 'If the other flat is already occupied, has two car parkings or is on a different approach road, the buyer should ask for a better comparison. Flats in the same phase should be checked first and then the neighbouring buildings with similar specifications.' },
        ],
      },
      {
        q: 'How do I confirm where a project is located?',
        items: [
          { p: 'The project name and phase should be checked with the Telangana RERA record. For the school bus and the drive to the ORR, the map location of the gate should be used.' },
        ],
      },
      {
        q: 'Should I compare villas and apartments in Kollur?',
        items: [
          { p: 'Yes, if both of them are within the total budget. The private open space which is left in the villa after parking should be compared with the common area which is already open for the residents of the apartment.' },
        ],
      },
    ],
    button: 'Check the address behind a Kollur listing',
    related: '/areas/kollur/villas',
    sources: 'CyberZed • Telangana RERA',
  },
  '/areas/manikonda-puppalguda': {
    heading: 'Manikonda or Puppalaguda for an apartment?',
    blocks: [
      {
        q: 'Why is the same flat listed under different areas?',
        items: [
          { p: 'The seller may use the postal address, a popular locality nearby or the closest office area. The page of Aparna Zenon mentions both Puppalaguda and Nanakramguda. A buyer who is searching in Manikonda and the Financial District may therefore see the same flat two times.' },
        ],
      },
      {
        q: 'How do I spot duplicate listings with different prices?',
        example: true,
        items: [
          { p: 'For example, a 3 BHK flat is listed at ₹1.85 crore, ₹1.88 crore and ₹1.92 crore by three sellers. The buyer should ask each of them for the tower, floor, facing and plan. If the details are the same, the items which are included in each price should be compared.' },
          { p: 'A flat quoted at ₹1.85 crore with compulsory charges of ₹8 lakh costs ₹1.93 crore, which is ₹1 lakh more than the all-inclusive price of ₹1.92 crore. The buyer should find out which seller can confirm the flat and the terms before going for the visit.' },
        ],
      },
      {
        q: 'Should I search Manikonda or Puppalaguda first?',
        items: [
          { p: 'Families who prefer to walk to the shops can start with Manikonda and look for buildings near the shops they will use. Those driving to the Financial District every day can start with Puppalaguda and check the route from the exit gate of the building.' },
        ],
      },
      {
        q: 'What should match when I compare two listings?',
        items: [
          { p: 'Both the flats should have a similar carpet area, possession date, parking and fit-outs. A furnished resale flat and a new flat without interiors need separate cost sheets even if the floor plan is the same.' },
        ],
      },
    ],
    button: 'Check two listings for the same home',
    related: '/areas/manikonda-puppalguda/apartments',
    sources: 'Zenon',
  },
  '/areas/gachibowli': {
    heading: 'Gachibowli or Raidurg for a home near work?',
    blocks: [
      {
        q: 'Can I live in Gachibowli without a car?',
        items: [
          { p: 'Residents of Gachibowli can manage without a car if there is proper transport at both ends of the journey. The Raidurg Metro station is located on the Mindspace side of HITEC City and not all the offices in Gachibowli are within walking distance from it.' },
        ],
      },
      {
        q: 'Can auto and cab rides cancel out a lower rent?',
        example: true,
        items: [
          { p: 'Yes. For example, a flat located away from the station may be available at a rent which is ₹6,000 less per month. Two persons spending ₹100 each per ride, to the station and back, will together spend ₹8,000 per month for 20 working days, excluding the Metro fare.' },
          { p: 'The amount comes down to ₹4,000 if both of them share the ride. Employees should also check whether the company shuttle stops at the building during their shift timings.' },
        ],
      },
      {
        q: 'Is there a direct Metro from east Hyderabad to Raidurg?',
        items: [
          { p: 'Yes. The Blue Line of Hyderabad Metro runs from Nagole to Raidurg. Passengers from Uppal can travel to Raidurg in the same train without changing at any station.' },
        ],
      },
      {
        q: 'What should I check if I work late shifts?',
        items: [
          { p: 'Employees working in late shifts should enquire about the gate used by cabs at night and its distance from the block. Some gates may be closed before the shift ends.' },
        ],
      },
    ],
    button: 'Find a home along my work route',
    related: '/areas/gachibowli/apartments',
    sources: 'Raidurg station • Hyderabad Metro',
  },
  '/areas/shamshabad': {
    heading: 'Where to live near Hyderabad airport in Shamshabad',
    blocks: [
      {
        q: 'Is a home near the airport terminal convenient for airport staff?',
        items: [
          { p: 'It depends on the place where the employee reports for duty. A house which is close to the departure terminal may still be far from the staff gate or the crew pickup point, so the distance should be checked up to the reporting place.' },
        ],
      },
      {
        q: 'Is it cheaper to pay more rent on a staff pickup route?',
        example: true,
        items: [
          { p: 'It can be cheaper in some cases. For example, an employee staying in the first house pays ₹350 for a cab each way, and the cost for 16 round trips in a month comes to ₹11,200. The second house is on the pickup route of the employer, but the rent is higher by ₹8,000.' },
          { p: 'If the staff transport is free for both the timings, the second house saves ₹3,200 per month. If the last vehicle leaves before the shift is over, the cost of the return cab should be added.' },
        ],
      },
      {
        q: 'Is Shamshabad worth it if I fly twice a month?',
        items: [
          { p: 'For those who fly twice a month, there are only four trips to the airport. The daily travel for office, school and family visits should be given more importance before selecting a house in Shamshabad.' },
        ],
      },
      {
        q: 'Is there public transport to Hyderabad airport?',
        items: [
          { p: 'Yes. The Hyderabad airport website has the details of the Pushpak bus services for passengers. The present stop and departure time should be checked before the flight. Airport employees should ask the employer about staff transport.' },
        ],
      },
    ],
    button: 'Shortlist by shift and pickup point',
    related: '/areas/shamshabad/villas',
    sources: 'Airport transport',
  },
  '/areas/tukkuguda': {
    heading: 'Tukkuguda or Shamshabad for a home in south Hyderabad?',
    blocks: [
      {
        q: 'How far is Tukkuguda from Shamshabad?',
        items: [
          { p: 'As per HMDA, the distance between the Tukkuguda and Shamshabad interchanges on the Outer Ring Road is 14.60 km. The trip to the airport will be longer, as the road from the villa to the ORR and from the ORR to the terminal has to be added.' },
        ],
      },
      {
        q: 'How do we choose if one of us works at the airport?',
        example: true,
        items: [
          { p: 'The number of trips made by each person should be compared. For example, one person works at the airport for 14 days in a month and the other person travels towards Raviryal for 24 days, and each location saves 15 minutes each way for one of them.' },
          { p: 'A house on the Raviryal side saves 12 hours in a month for the second person and the first person loses seven hours. The family still saves five hours in a month.' },
        ],
      },
      {
        q: 'How far is Raviryal from Tukkuguda?',
        items: [
          { p: 'The HMDA table shows 5.50 km between the Tukkuguda and Raviryal interchanges. Families should check whether they will use the ORR for this trip or go by the local road.' },
        ],
      },
      {
        q: 'When is Shamshabad the better choice?',
        items: [
          { p: 'Shamshabad is a better option for employees who have to pay for a long taxi ride if they miss the early staff vehicle. This cost should be added to the comparison along with the number of times it may happen.' },
        ],
      },
    ],
    button: 'Compare my two south Hyderabad routes',
    related: '/areas/tukkuguda/villas',
    sources: 'HMDA • ORR distances',
  },
  '/areas/jubilee-hills': {
    heading: 'Jubilee Hills or Shaikpet for an apartment',
    blocks: [
      {
        q: 'How do I compare Jubilee Hills and Shaikpet prices fairly?',
        items: [
          { p: 'The cost of interiors should be removed from both the prices first. A furnished flat in Jubilee Hills may have a higher price than a bare flat in Shaikpet, but the total cost may be nearly the same after the interiors are completed.' },
        ],
      },
      {
        q: 'Is a furnished flat cheaper than a bare one?',
        example: true,
        items: [
          { p: 'Not always. For example, a furnished flat is quoted at ₹4 crore and a bare flat at ₹3.75 crore. The bare flat needs ₹30 lakh for interiors, so the furnished flat looks cheaper by ₹5 lakh.' },
          {
            table: {
              head: ['Cost', 'Furnished', 'Bare'],
              rows: [
                ['Asking price', '₹4 crore', '₹3.75 crore'],
                ['Work needed', '₹12 lakh', '₹30 lakh'],
                ['Move-in total', '₹4.12 crore', '₹4.05 crore'],
              ],
            },
          },
          { p: 'If the kitchen in the furnished flat has to be replaced for ₹12 lakh, the cost goes up to ₹4.12 crore, whereas the bare flat costs ₹4.05 crore with interiors. The buyer is paying ₹7 lakh more for the first flat and should decide if the road or building is worth this amount.' },
        ],
      },
      {
        q: 'What are the interiors in a resale flat worth?',
        items: [
          { p: 'The interiors should be valued at the amount which the buyer is ready to pay for them today. An imported wardrobe has very little value if the buyer is going to convert that room into a study.' },
        ],
      },
      {
        q: 'What should I check about the road?',
        items: [
          { p: 'Those using the Jubilee Hills Check Post Metro station should walk from the station exit to the building once. For Shaikpet, the trip to Film Nagar or Raidurg should be checked. The return trip should also be done, as walking on a slope can be difficult.' },
        ],
      },
    ],
    button: 'Compare two move-in costs',
    related: '/areas/jubilee-hills/apartments',
    sources: 'Jubilee Hills Check Post',
  },
}
