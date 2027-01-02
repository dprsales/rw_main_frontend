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
  '/areas/kokapet/villas': {
    heading: 'Villas and sky villas in Kokapet',
    blocks: [
      {
        q: 'What is the difference between a villa and a sky villa?',
        items: [
          { p: 'A villa is constructed on its own land, whereas a sky villa is generally a large apartment or duplex inside a tower. The name does not mean that the buyer will get a separate plot, a private terrace or a private lift. Families who want a garden with direct access should look for a ground-level villa.' },
        ],
      },
      {
        q: 'Should I choose a sky villa or a ground-level villa?',
        items: [
          { p: 'A sky villa in a tower with a private lobby is suitable for those who do not want to share the landing with six neighbours. A ground-level villa is better for families who want to go out into the garden directly, for example those who have a dog.' },
          { p: 'The search results for Kokapet show both the types together. Buyers who want their own plot can also check the villa communities towards Gandipet and Mokila.' },
        ],
      },
      {
        q: 'What should I ask the seller of a sky villa?',
        items: [
          { p: 'The seller should mark the exclusive area on the plan, show the common service access and explain who will maintain the terrace. A lawyer should check whether the same rights are mentioned in the sale documents.' },
        ],
      },
      {
        q: 'Is a double-height living room worth paying more for?',
        items: [
          { p: 'A double-height living room looks bigger, but the space above cannot be used as a room on the upper floor. The usable floor area of both the homes should be compared before paying more for the height.' },
        ],
      },
    ],
    button: 'Show me ground-level villas or sky villas',
    related: '/areas/kokapet',
  },
  '/areas/kokapet/apartments': {
    heading: 'Choosing an apartment in a Kokapet high-rise',
    blocks: [
      {
        q: 'Is it worth paying more for a view in Kokapet?',
        items: [
          { p: 'Yes, if there is no chance of another building coming up in front of the flat. Flats which are facing the garden inside the project in Kokapet do not have this problem. Flats facing a vacant plot outside the compound wall may lose the view after a few years.' },
        ],
      },
      {
        q: 'How much does a higher floor cost in Kokapet?',
        example: true,
        items: [
          { p: 'For example, if the builder is collecting ₹40 per sq ft as floor rise, a buyer who is taking a 3,000 sq ft flat 20 floors higher has to pay ₹24 lakh more. This amount should be checked in the cost sheet before selecting the floor.' },
          { p: 'Buyers should also visit a lower floor in the same stack. If the view from there is already clear of the podium of the next building, there is no need to pay for the higher floor.' },
        ],
      },
      {
        q: 'Can a Neopolis layout map guarantee a view?',
        items: [
          { p: 'No. The Neopolis layout map gives the details of the plots which are next to the project, but the buildings which will come up on those plots are not shown in it. If the sales team is promising a view, buyers should take it in writing from the builder.' },
        ],
      },
      {
        q: 'What does “same stack” mean in an apartment tower?',
        items: [
          { p: 'The flats which come one above the other in a tower are called the same stack. The plan can be different near the refuge floor and service floor, so buyers should check this before comparing the price of two flats.' },
        ],
      },
    ],
    button: 'Compare two floors in the same tower',
    related: '/areas/kokapet/villas',
    sources: 'HMDA • Neopolis',
  },
  '/areas/financial-district-neopolis/apartments': {
    heading: 'Four-bedroom apartments in the Financial District and Neopolis',
    blocks: [
      {
        q: 'Is an apartment with two homes per floor more private?',
        items: [
          { p: 'There will be fewer neighbours on the same floor. The privacy inside the flat depends on where the lift opens, whether the service staff have a separate entry and whether the rooms can be seen from the other towers.' },
        ],
      },
      {
        q: 'What should I check on the floor plan of a two-per-floor tower?',
        example: true,
        items: [
          { p: 'The buyer should ask for the drawing of the complete floor along with the plan of the flat. As per Myscape, The Loft in the Financial District has two four-bedroom flats on each floor and the advertised size of each flat is 5,000 sq ft.' },
          { p: 'The place where a visitor will wait should be checked on the drawing. If the main door opens directly into the family lounge, there is less privacy even with two flats on the floor. A covered entrance and a separate way to the kitchen are useful in such flats.' },
        ],
      },
      {
        q: 'Do fewer homes per floor mean shorter lift waits?',
        items: [
          { p: 'Not in all cases. A tower with two flats on each of the 40 floors and a tower with four flats on each of the 20 floors both have 80 flats. The waiting time also depends on the number of passenger lifts, the floors which they cover and the service lift.' },
        ],
      },
      {
        q: 'How do I compare a flat in Neopolis with one in the Financial District?',
        items: [
          { p: 'The carpet area, lift plan and number of doors in the lobby should be taken for both the flats. These three details should be compared before looking at the larger area which is quoted.' },
        ],
      },
    ],
    button: 'Request full floor plates for two towers',
    related: '/areas/financial-district-neopolis',
    sources: 'The Loft',
  },
  '/areas/narsingi/villas': {
    heading: 'Five-bedroom villas in Narsingi and Manchirevula',
    blocks: [
      {
        q: 'Is a five-bedroom villa big enough for a joint family?',
        items: [
          { p: 'A villa with five bedrooms may not be sufficient if the bedrooms are on the wrong floors. A family with two elderly couples may need two proper bedrooms on the ground floor. If the plan has only one, the other couple has to use the stairs every day.' },
        ],
      },
      {
        q: 'How do I check whether a villa plan works for everyone?',
        items: [
          { p: 'The family should write a name on each bedroom in the plan. The person who works at night, the relative who comes for one month and the child who needs a quiet place for studies should also be included. One room can be used for two purposes only if the timings are different.' },
          { p: 'In the small gated communities around Manchirevula, the way to the clubhouse should also be checked. If the swimming pool or walking area can be reached only by steps, some of the family members may not be able to use it.' },
        ],
      },
      {
        q: 'Would a home lift solve the stairs problem?',
        items: [
          { p: 'A home lift can solve the problem if it is properly installed. The size of the lift, space outside the door, power backup and maintenance contract should be checked. If the villa has only a provision for the lift, a professional should inspect it first.' },
        ],
      },
      {
        q: 'Which villa layouts should I avoid?',
        items: [
          { p: 'A plan in which one person has to go through another bedroom for using the bathroom should be avoided. The buyer should ask for a different layout before thinking of a costly alteration.' },
        ],
      },
    ],
    button: 'Find a villa with the right rooms downstairs',
    related: '/areas/narsingi',
  },
  '/areas/narsingi/apartments': {
    heading: 'Two or three bedrooms in a Narsingi apartment?',
    blocks: [
      {
        q: 'Is a third bedroom worth the extra money?',
        items: [
          { p: 'Yes, if one of the parents is staying with the family or if somebody is working from home every day. A family which needs the room only for guests will use it for a few nights in a year.' },
        ],
      },
      {
        q: 'Is it cheaper to put guests up nearby?',
        items: [
          { p: 'Yes. For example, a 3 BHK flat is quoted at ₹24 lakh more than a 2 BHK flat in the same project. If the guests stay for 20 nights in a year and the family pays ₹4,000 per night for a room nearby, the cost comes to ₹80,000 per annum and ₹4 lakh in five years.' },
          { p: 'The family will own the third bedroom, so the two amounts cannot be compared directly. If the husband and wife are both working from home and need separate rooms, the 3 BHK flat is worth the additional ₹24 lakh.' },
        ],
      },
      {
        q: 'Which 2 BHK and 3 BHK plans can I compare in Narsingi?',
        items: [
          { p: 'Rajapushpa has 2 BHK and 3 BHK flats at Provincia in Narsingi, and one of the 2 BHK plans is 1,370 sq ft. Buyers should ask whether this is the carpet area or the saleable area.' },
        ],
      },
      {
        q: 'Should I buy a 3 BHK if my family may grow?',
        items: [
          { p: 'Yes, if the 2 BHK flat has no space for a cot and a study table. A family that shifts again after two years will have to pay for the registration, interiors and shifting two times.' },
        ],
      },
    ],
    button: 'Compare two and three bedrooms in Narsingi',
    related: '/areas/narsingi',
    sources: 'Provincia',
  },
  '/areas/gachibowli/apartments': {
    heading: 'Large apartments in Raidurg and Gachibowli',
    blocks: [
      {
        q: 'Should I choose a 4 BHK or a larger 5 BHK?',
        items: [
          { p: 'A 4 BHK flat is better if the fifth bedroom will not be used and the common rooms in the larger flat are difficult to furnish. In the large flats of Raidurg, the area which goes for the entrance, passage and service rooms should be checked.' },
        ],
      },
      {
        q: 'How much more maintenance does a larger flat cost?',
        example: true,
        items: [
          { p: 'For example, if the maintenance is ₹5 per sq ft per month on the billed area, a flat of 5,200 sq ft costs ₹6,000 more per month than a flat of 4,000 sq ft. This comes to ₹72,000 in a year.' },
          { p: 'The buyer should ask for a drawing which shows where the additional 1,200 sq ft is located. A separate office room with its own entrance may be worth the amount. One more passage which leads to a formal lounge may not be useful.' },
        ],
      },
      {
        q: 'Does a flat in Raidurg work if one of us drives and one takes the Metro?',
        items: [
          { p: 'Yes, it is possible in some projects. Raidurg Metro station is located at Mindspace. The walk or shuttle to the station should be checked for one person and the exit from the basement parking for the other. In large projects, both of them may have to use different gates.' },
        ],
      },
      {
        q: 'What should I ask about parking?',
        items: [
          { p: 'The seller should show the actual parking spaces. If the two cars are parked one behind the other, one car has to be moved before the other can go out.' },
        ],
      },
    ],
    button: 'Calculate the space I will use and pay for',
    related: '/areas/gachibowli',
    sources: 'Raidurg station',
  },
  '/areas/tellapur/apartments': {
    heading: 'Tellapur apartments in phased developments',
    blocks: [
      {
        q: 'Is it worth paying more for a completed tower in Tellapur?',
        items: [
          { p: 'A completed tower is worth the higher price if the family can shift early and use the facilities. If the approach road is not completed or the clubhouse is not opened, the buyer will get only a part of this benefit.' },
        ],
      },
      {
        q: 'How much rent does a completed tower save?',
        example: true,
        items: [
          { p: 'For example, the completed tower costs ₹8 lakh more and the family saves a rent of ₹35,000 per month for 14 months, which comes to ₹4.9 lakh. The remaining ₹3.1 lakh is paid for shifting early, for more certainty and for any difference in the flat.' },
          { p: 'If the clubhouse is going to open only with the next phase, it should not be counted as a benefit of the completed tower. The payment dates and the work which is pending in the completed flat should also be compared.' },
        ],
      },
      {
        q: 'Which possession date should I use?',
        items: [
          { p: 'The date on which the particular flat will be ready for use should be taken. This should be checked with the RERA registration of that phase, the written schedule, the date for starting the interiors and the arrangements for lifts and water.' },
        ],
      },
      {
        q: 'Can I use the clubhouse in another phase?',
        items: [
          { p: 'The clubhouse in another phase can be used only if the membership terms allow it. The terms, fee and starting date should be taken in writing. A photograph of the completed swimming pool does not show that the residents of all the blocks can use it.' },
        ],
      },
    ],
    button: 'Compare the handover dates for my towers',
    related: '/areas/tellapur',
    sources: 'Telangana RERA',
  },
  '/areas/kollur/villas': {
    heading: 'Corner villas in Kollur',
    blocks: [
      {
        q: 'How do I work out the premium on a corner villa?',
        items: [
          { p: 'The price of the regular villa should be deducted from the price of the corner villa, and the balance should be divided by the additional plot area. This is correct only if the building and finishes are the same in both the villas. The usable part of the additional land should also be checked.' },
        ],
      },
      {
        q: 'What does a ₹12 lakh corner premium mean per square yard?',
        example: true,
        items: [
          { p: 'For example, a corner villa on 330 sq yards costs ₹12 lakh more than a regular villa on 300 sq yards, so the buyer is paying ₹40,000 for each additional sq yard. If the corner villa also has upgrades which are worth ₹3 lakh to the buyer, the rate comes down to ₹30,000 per sq yard.' },
          { p: 'The buyer should stand at the place where the dining table will come. A corner villa may get more light, but people on two roads may be able to see into the room. If the curtains have to be closed all the time, the open side is not of much use.' },
        ],
      },
      {
        q: 'Does a bigger villa always have a bigger plot?',
        items: [
          { p: 'No. A four-bedroom villa which has more floors can be constructed on a smaller plot. The plot drawing and the built-up area should be taken separately.' },
        ],
      },
      {
        q: 'Which corner plots should I avoid?',
        items: [
          { p: 'Corner plots which are on the way to the clubhouse, near the place where vehicles turn or near the security gate should be avoided. Such corners may be quiet on working days and busy at weekends.' },
        ],
      },
    ],
    button: 'Compare two numbered villa plots',
    related: '/areas/kollur',
  },
  '/areas/kollur/apartments': {
    heading: 'Three-bedroom apartments near Kollur',
    blocks: [
      {
        q: 'How big is a 3 BHK near Kollur?',
        items: [
          { p: 'The size of a 3 BHK flat is different even within the same project. Aparna has listed three-bedroom flats from 1,471 sq ft to 2,001 sq ft at CyberZed in Osman Nagar, which is near Kollur. The difference between the two is 530 sq ft.' },
        ],
      },
      {
        q: 'What does the larger 3 BHK cost?',
        example: true,
        items: [
          { p: 'For example, if the rate is taken as ₹7,000 per sq ft, the additional 530 sq ft costs ₹37.10 lakh without the other charges. The sizes are published by the developer, but the rate is only used for this calculation and it is not the price of CyberZed.' },
          { p: 'The carpet area details of both the plans should be collected and the rooms which are bigger should be marked. If the family is getting a proper dining area and a bedroom with space for a table, the larger flat can be considered. If only the entrance is bigger, the smaller flat is sufficient.' },
        ],
      },
      {
        q: 'Is maintenance higher for a larger 3 BHK?',
        items: [
          { p: 'The maintenance is higher if the bill is based on the area. For every ₹1 per sq ft which is collected in a month, the larger flat has to pay ₹530 more as per the advertised sizes. The buyer should ask which area is used for the bill.' },
        ],
      },
      {
        q: 'Is CyberZed in Kollur?',
        items: [
          { p: 'No. The developer has given the location of the project as Osman Nagar. The entrance of the project should be used while checking the school bus or the route to the office.' },
        ],
      },
    ],
    button: 'Compare the smallest and largest 3 BHK',
    related: '/areas/kollur',
    sources: 'CyberZed',
  },
  '/areas/jubilee-hills/apartments': {
    heading: 'Jubilee Hills and Shaikpet apartments on sloping sites',
    blocks: [
      {
        q: 'Is a higher floor worth paying for on a sloping site?',
        items: [
          { p: 'A higher floor is worth paying for only if it improves the rooms which are important for the family. In some flats on a slope in Jubilee Hills, the living room may have a good view but the bedroom may be facing a retaining wall. The floor number does not show this.' },
        ],
      },
      {
        q: 'What is a section drawing and why should I ask for one?',
        items: [
          { p: 'A section drawing shows the building from the side, with the height of each floor and the level of the road behind it. This is not seen in a floor plan. The architect or sales team should be asked to mark the road, ramp and windows of the flat on the drawing.' },
          { p: 'If the price is higher because of the view, the buyer should check the view while sitting in the living room. The bedrooms should be checked after that, as privacy in the bedroom may be more important than the height of the living room.' },
        ],
      },
      {
        q: 'Why should I check the entrance on a sloping site?',
        items: [
          { p: 'The place where the car stops may be on a different level from the reception. The buyer should follow the way without steps from the road and see where the car can wait.' },
        ],
      },
      {
        q: 'How do I compare commutes from Shaikpet and Jubilee Hills?',
        items: [
          { p: 'The same office or station entrance should be used for both the places. Those who are using the Metro should check the time taken from Jubilee Hills Check Post station to the building, along with the climb.' },
        ],
      },
    ],
    button: 'Request a section drawing and an actual viewing',
    related: '/areas/jubilee-hills',
  },
  '/areas/gandipet-mokila/villas': {
    heading: 'Gandipet and Mokila villas with private gardens',
    blocks: [
      {
        q: 'How much garden will a villa actually have?',
        items: [
          { p: 'The area covered by the house should be deducted from the plot area first. After that, the space for parking, paving, services and narrow side strips should be deducted. The balance is the garden. The built-up area given in the advertisement does not show this.' },
        ],
      },
      {
        q: 'How big a garden can a 500 sq yd plot have?',
        example: true,
        items: [
          { p: 'For example, a plot of 500 sq yards has 4,500 sq ft of land. The house covers 2,200 sq ft and the parking, paving and services take 1,100 sq ft, so 1,200 sq ft is left for the garden.' },
          { p: 'The shape of the garden is also important. A single garden of 30 × 40 ft has space for a family table, plants and children. Three strips of 10 × 40 ft have the same total area, but they are difficult to use in the same way.' },
        ],
      },
      {
        q: 'Is it better to build my own villa in Mokila?',
        items: [
          { p: 'Constructing a villa in Mokila can be better for those who want a courtyard or a special design. The cost of a completed villa should be compared with the cost of a plot and a basic sketch by an architect. The Mokila layout of HMDA is one reference for buying a plot.' },
        ],
      },
      {
        q: 'What should I check in a finished Gandipet villa?',
        items: [
          { p: 'The buyer should sit outside and see which of the neighbouring terraces are facing the villa. The shade in the afternoon and the place where the rain water goes should also be checked. A hedge can be planted later, but the window of a neighbour cannot be moved.' },
        ],
      },
    ],
    button: 'Find villas by usable garden dimensions',
    related: '/areas/gandipet-mokila',
  },
  '/areas/gandipet-mokila/apartments': {
    heading: 'Apartments in Gandipet and Mokila',
    blocks: [
      {
        q: 'Can an apartment give me enough outdoor space?',
        items: [
          { p: 'Yes, if the family needs space only for a breakfast table, a few plants and one or two chairs. If the children want to play on the grass directly from the living room, a villa with a private garden is required.' },
        ],
      },
      {
        q: 'What balcony size fits a dining table?',
        items: [
          { p: 'For example, a balcony of 20 × 4 ft and a balcony of 10 × 8 ft are both 80 sq ft, but only the second one has space for a dining table with chairs on both the sides. The first balcony is long and narrow, so it is suitable for plants.' },
          { p: 'The AC outdoor unit and the drying rack will take some space in both the balconies. Buyers should ask the builder for the width between the wall and the railing, as the photographs in the brochure are taken from the corner and the balcony looks bigger.' },
        ],
      },
      {
        q: 'Does the balcony count towards RERA carpet area?',
        items: [
          { p: 'No. As per Section 2(k) of the RERA Act, the exclusive balcony is not included in the carpet area. If two flats have the same carpet area, the flat with the bigger balcony gives more space for the same price.' },
        ],
      },
      {
        q: 'What if there are few apartments to choose from in Mokila?',
        items: [
          { p: 'The family can check the flats in the nearby areas if the balcony is more important than the location. If the location is fixed, a villa will cost more and the budget has to be increased.' },
        ],
      },
    ],
    button: 'Ask for apartments with a deep balcony',
    related: '/areas/gandipet-mokila/villas',
    sources: 'RERA §2(k)',
  },
  '/areas/manikonda-puppalguda/apartments': {
    heading: 'Large apartments in Puppalaguda and Manikonda',
    blocks: [
      {
        q: 'Do I need a 4 BHK or a better 3 BHK?',
        items: [
          { p: 'If the additional room is required only for groceries, laundry and a work table, a 3 BHK flat with a good utility area and a study may be sufficient at a lower price. A fourth bedroom is useful when somebody in the family needs a separate room with a door.' },
        ],
      },
      {
        q: 'How do I check a kitchen before it is fitted?',
        items: [
          { p: 'The family should think of a normal morning when one person is cooking, another is opening the fridge and a third person is packing the lunch. The appliance doors and walking space should be marked on the drawing of the builder. A full-size washing machine should also be placed in the utility area.' },
          { p: 'The work table should be placed after this. If it comes in the passage or blocks the balcony, the smaller flat may not be suitable. If the larger flat has only one more formal lounge, a different 3 BHK layout can be checked.' },
        ],
      },
      {
        q: 'What dimensions should I ask for?',
        items: [
          { p: 'The buyer should ask for the inside measurements of the kitchen, utility area, smallest bedroom and study. The saleable area includes other spaces also, so it does not show the size of these rooms.' },
        ],
      },
      {
        q: 'Are there 6 BHK apartments in Puppalaguda or Manikonda?',
        items: [
          { p: 'Yes. The Twins is one of the projects in this area which has six-bedroom flats. The buyer should ask for the plan, check which bedrooms have attached bathrooms and confirm the availability before going for the visit.' },
        ],
      },
    ],
    button: 'Share the rooms my family actually needs',
    related: '/areas/manikonda-puppalguda',
  },
  '/areas/shamshabad/villas': {
    heading: 'Villas near Shamshabad and Mamidipally',
    blocks: [
      {
        q: 'Who looks after a villa when you are away for weeks?',
        items: [
          { p: 'The owner has to look after the villa unless the agreement says that the community will do it. The security at the gate controls the entry of visitors. It does not mean that somebody will water the lawn, check a leaking tap or arrange repairs inside the house. These responsibilities should be taken in writing.' },
        ],
      },
      {
        q: 'What should frequent travellers check about villa upkeep?',
        items: [
          { p: 'For example, the owner travels for ten days every month. The works which are done by the owner on those days should be listed with the name of the person who will do them. The gardener should be able to use the outside tap without the house key, and somebody should be able to reach the water pump.' },
          { p: 'The association should be asked which services are included in the common maintenance bill. For the other works, a private quote should be taken. A community with a higher monthly charge can be cheaper if it is doing the work for which the owner has to pay separately.' },
        ],
      },
      {
        q: 'How do I compare airport access from Shamshabad and Mamidipally?',
        items: [
          { p: 'The travel time should be checked from the gate of each community at the time when the person normally leaves. Passengers should take the time up to the departure terminal and airline employees should take it up to the reporting place.' },
        ],
      },
      {
        q: 'When is an apartment a better choice than a villa?',
        items: [
          { p: 'An apartment is better if nobody in the family is going to use the garden and the house is locked for many days. A smaller home has less private maintenance work.' },
        ],
      },
    ],
    button: 'Compare villa upkeep before a site visit',
    related: '/areas/shamshabad',
    sources: 'Airport address',
  },
  '/areas/shamshabad/apartments': {
    heading: 'Apartments in Gaganpahad near Shamshabad airport',
    blocks: [
      {
        q: 'Why do Shamshabad apartment searches show homes in Gaganpahad?',
        items: [
          { p: 'The apartments which we show near Shamshabad are located in Gaganpahad, on the Bengaluru highway between Hyderabad and Shamshabad. They can be considered by families who travel to the city and also to the airport. The route should be checked from Gaganpahad.' },
        ],
      },
      {
        q: 'Which flat is best for someone who sleeps during the day?',
        items: [
          { p: 'A flat in which the bedroom is away from the lift lobby and the school pickup area is suitable. For example, a crew member comes home at 7 am and the spouse leaves for the office at 8 am. This one hour may have the highest noise in the morning.' },
          { p: 'One flat facing the road and one flat facing the inner side should be visited at around the same time. The noise should be checked with the windows open and closed. A short visit between two flights does not show the noise level at night.' },
        ],
      },
      {
        q: 'What should I ask if the apartment is under construction?',
        items: [
          { p: 'The buyer should ask for the details of the windows and whether the sound level was measured inside a similar completed flat. If the builder says that the flat is soundproof, a document which supports this should be taken.' },
        ],
      },
      {
        q: 'Is a 4 BHK worth it for a shift worker?',
        items: [
          { p: 'A 4 BHK flat is useful if the additional room keeps the person who is sleeping away from the other activities in the day time. If the fourth bedroom is also next to the same lobby, there may not be much difference.' },
        ],
      },
    ],
    button: 'Request a Gaganpahad tower and facing plan',
    related: '/areas/shamshabad',
    sources: 'Airport address',
  },
  '/areas/tukkuguda/villas': {
    heading: 'Four-bedroom villas in Tukkuguda',
    blocks: [
      {
        q: 'What do you get in a 6,100 sq ft villa compared with a 4,500 sq ft one?',
        items: [
          { p: 'The larger villa has 1,600 sq ft more as per the quoted area, but both the villas may have four bedrooms. The area of each floor should be taken first. A bigger bedroom on the ground floor and a bigger entertainment room on the upper floor are not useful to the same type of family.' },
        ],
      },
      {
        q: 'Where does the extra space in a larger villa go?',
        example: true,
        items: [
          { p: 'For example, 900 sq ft goes to the entertainment room on the upper floor, 400 sq ft goes to the master bedroom and 300 sq ft goes to the passage and staircase. A family that wanted a bigger room for the parents on the ground floor does not get any benefit from this.' },
          { p: 'The requirement should be written in one line before the visit. For example, the parents should be able to stay for three months and go to the garden without using the stairs. The ground floors of both the villas should be compared first.' },
        ],
      },
      {
        q: 'What should I check if guests often fly in?',
        items: [
          { p: 'The family should walk from the car porch to the guest room with a suitcase. The bathroom, storage and lighting should be checked, and the security staff should be asked if a driver can enter the community late at night.' },
        ],
      },
      {
        q: 'Can the guest room double as an office?',
        items: [
          { p: 'The guest room can be used as an office if there is another place for the table and files when the guests are staying. Otherwise the person may have to work at the dining table.' },
        ],
      },
    ],
    button: 'Compare the two ground-floor layouts',
    related: '/areas/tukkuguda',
  },
  '/areas/kondapur': {
    heading: 'Choosing a flat in Kondapur',
    blocks: [
      {
        q: 'Should I live near Kothaguda or the Botanical Garden in Kondapur?',
        items: [
          { p: 'The Kothaguda side is suitable for those who go to HITEC City on most of the days. The Botanical Garden side is suitable for people who work from home and go for regular walks. In both the cases, the buyer should check whether the place can be easily reached from the building.' },
        ],
      },
      {
        q: 'Is a flat facing the Botanical Garden worth more?',
        example: true,
        items: [
          { p: 'A flat which is facing the Botanical Garden is worth more only if the entrance is nearby. Some flats have a view of the garden but the public gate is far from the building. Buyers should walk from the lobby to the gate at their usual time and also check the timings of the garden.' },
          { p: 'For example, the rent of the nearer flat is higher by ₹4,000 per month. If the family goes to the garden 20 times in a month, each visit costs ₹200. For those going only on Sundays, the cost comes to nearly ₹1,000 per visit.' },
        ],
      },
      {
        q: 'Is a flat above a busy commercial street too noisy?',
        items: [
          { p: 'The flat should be visited at dinner time, as the living room may be quiet in the afternoon. Buyers should see where the delivery riders are waiting and which windows are facing the exhaust of the restaurants.' },
        ],
      },
      {
        q: 'How do I narrow down a flat search in Kondapur?',
        items: [
          { p: 'Buyers can tell us the entrance or junction which they use regularly. Our team can look for flats on the same side of the road and also one quieter option in the next lane.' },
        ],
      },
    ],
    button: 'Share my Kondapur landmark',
    related: '/areas/gachibowli',
  },
  '/areas/nallagandla': {
    heading: 'Nallagandla or Tellapur for a family near Lingampally',
    blocks: [
      {
        q: 'Is a four-bedroom apartment or a villa better if my parents live with us?',
        items: [
          { p: 'The parents should be able to use most of the house without any help. A large apartment on a single level in Nallagandla may be more suitable for them than a bigger villa in Tellapur which has the family lounge on the first floor.' },
        ],
      },
      {
        q: 'How do I compare an apartment plan with a villa plan?',
        items: [
          { p: 'Aparna has listed three- and four-bedroom apartments at Sarovar Towers in Nallagandla, and Green Dale by Rajapushpa in Tellapur has four- and five-bedroom villas. These two are mentioned only as examples of an apartment and a villa, and the availability has to be checked separately.' },
          { p: 'On both the plans, the family should mark the way from the bedroom of the parents to the dining table, television, balcony or garden and the main door. On the villa plan, the same should be done without using the staircase. This shows the rooms which the parents cannot use.' },
        ],
      },
      {
        q: 'How far is each home from Lingampally station?',
        items: [
          { p: 'The time should be checked from the side of the station which the parents normally use. The round trip from each building should be counted along with the time taken for collecting the luggage, as the map shows only the one-way trip.' },
        ],
      },
      {
        q: 'Is an apartment or a villa more private for parents?',
        items: [
          { p: 'It depends on the position of the bedroom door. A ground floor bedroom next to the main door of a villa may have less privacy than a bedroom at the end of a small passage in a flat.' },
        ],
      },
    ],
    button: 'Compare accessible floor plans',
    related: '/areas/tellapur',
    sources: 'Sarovar Towers • Green Dale',
  },
  '/areas/kukatpally': {
    heading: 'Buying a resale flat in Kukatpally or KPHB',
    blocks: [
      {
        q: 'How do I know if a resale flat is really cheaper than a new one?',
        items: [
          { p: 'The buyer should ask for the repair plans of the building before negotiating the price. An old kitchen can be seen in the first visit, but the amount which the owner has to pay for the lift, external painting or water pipes may not be told by the seller.' },
        ],
      },
      {
        q: 'What does a resale flat cost after repairs?',
        example: true,
        items: [
          { p: 'For example, a resale flat is quoted at ₹9 lakh less than a similar finished flat. The kitchen and bathrooms need ₹7 lakh and the wiring needs ₹2 lakh. The association is also planning to collect ₹2 lakh from each flat for common repairs.' },
          { p: 'If the buyer has to pay all the three amounts, the resale flat costs ₹2 lakh more. If the seller has already paid the association, both the flats cost the same. The buyer should take the receipts and a written confirmation about the pending dues.' },
        ],
      },
      {
        q: 'Is KPHB Colony or Kukatpally Metro closer?',
        items: [
          { p: 'KPHB Colony and Kukatpally are two different stations on the Red Line. The postal address does not show which station is closer. The buyer should take the map location of the building entrance from the owner and check the walking distance to both the stations.' },
        ],
      },
      {
        q: 'Can I start renovating as soon as I get the keys?',
        items: [
          { p: 'The work can be started only as per the rules of the association. The timings for contractors and the rules for removing debris should be checked. If the renovation takes one more month, the family may have to pay the rent for that month also.' },
        ],
      },
    ],
    button: 'Review a Kukatpally resale quote',
    related: '/areas/moosapet',
    sources: 'Metro stations',
  },
  '/areas/moosapet': {
    heading: 'Moosapet to Raidurg by Metro',
    blocks: [
      {
        q: 'Can I live in Moosapet and commute to Raidurg without a car?',
        items: [
          { p: 'Yes. Passengers from Moosapet can take the Red Line towards LB Nagar, get down at Ameerpet and take the Blue Line towards Raidurg. Before selecting a flat, the change of train and the walk to the house should be tried at the usual office timings.' },
        ],
      },
      {
        q: 'Is it worth paying more to be on the station side of the road?',
        example: true,
        items: [
          { p: 'The buyer should calculate the cost of each hour which is saved. For example, two flats are advertised as five minutes from Moosapet Metro. The first one is next to the station entrance. For the second one, the road has to be crossed and it takes eight minutes more each way.' },
          { p: 'For 22 office days in a month, this comes to nearly six hours. If the rent of the first flat is higher by ₹2,500, the tenant is paying around ₹426 for every hour which is saved. A family that needs a bigger living room may still prefer the flat on the other side.' },
        ],
      },
      {
        q: 'Is a higher floor quieter?',
        items: [
          { p: 'The floor number alone does not show whether a flat is quiet. Buyers should visit two bedrooms which are facing different directions in the same block and listen to the noise with the windows open and then closed.' },
        ],
      },
      {
        q: 'What if I take an office cab one way?',
        items: [
          { p: 'Only the trips which are made by train should be counted. If the employee comes back in the office cab every day, the time saved by staying near the station becomes half.' },
        ],
      },
    ],
    button: 'Compare homes by station entrance',
    related: '/areas/kukatpally',
    sources: 'Moosapet station • Metro routes',
  },
  '/areas/miyapur': {
    heading: 'Miyapur or Nizampet for a three-bedroom flat',
    blocks: [
      {
        q: 'Is it better to live near Miyapur Metro or have a study in Nizampet?',
        items: [
          { p: 'A study in Nizampet is more useful for those who work from home four days a week and go to the office only once. For people who travel daily, a flat near Miyapur Metro is more convenient.' },
        ],
      },
      {
        q: 'How much extra travel does the third bedroom cost?',
        example: true,
        items: [
          { p: 'For example, the flat with the additional room is 12 minutes farther from the station each way. This comes to 24 minutes a week for one office day and two hours for five office days. A person who attends calls at night when the child is sleeping may use the room every day.' },
          { p: 'The width of the room should be checked before using it as a study. A guest bed and a table may fit in the drawing, but there may be no space to pull the chair back.' },
        ],
      },
      {
        q: 'Is there a direct Metro from Miyapur to HITEC City?',
        items: [
          { p: 'No. Miyapur is on the Red Line and HITEC City is on the Blue Line, so passengers have to change at Ameerpet. This time should be added while comparing the Metro with a company bus from Nizampet.' },
        ],
      },
      {
        q: 'What would rule a home out?',
        items: [
          { p: 'A house can be rejected if one driver has to do two pickups at the same time every day. In such cases, the family should check the cost of another ride before taking a decision.' },
        ],
      },
    ],
    button: 'Tell us how often you commute',
    related: '/areas/bachupally',
    sources: 'Metro routes',
  },
  '/areas/bachupally': {
    heading: 'Choosing a home in Bachupally around school timings',
    blocks: [
      {
        q: 'Can living closer to school mean a longer bus ride?',
        items: [
          { p: 'Yes. The child who gets into the bus first has to travel till all the other children are picked up. A child staying in a flat which is far from the school but near the last stop may have a shorter ride. Parents should ask the school for the morning and afternoon timings.' },
        ],
      },
      {
        q: 'How do I compare school bus timings for two homes?',
        example: true,
        items: [
          { p: 'For example, the bus comes to Home A at 6.50 am and returns at 4.15 pm. It comes to Home B at 7.20 am and returns at 3.55 pm. The child staying in Home B gets 50 minutes more at home every day.' },
          {
            table: {
              head: ['School transport', 'Home A', 'Home B'],
              rows: [
                ['Pickup', '6.50 am', '7.20 am'],
                ['Return', '4.15 pm', '3.55 pm'],
                ['Time away', '9 hr 25 min', '8 hr 35 min'],
              ],
            },
          },
          { p: 'This is more than four hours in a week of five school days. If the second child has different timings, it should be calculated separately. The stops of the activity buses may also be different.' },
        ],
      },
      {
        q: 'Should I look at Nizampet as well?',
        items: [
          { p: 'Nizampet can also be checked if the school bus goes there. The district directory shows both the places under Bachupally mandal, but the bus has its own route. Parents should give the building entrance to the transport coordinator and ask if a seat is available from that stop for the class of the child.' },
        ],
      },
      {
        q: 'What about early dispersal days?',
        items: [
          { p: 'The family should decide who will leave the office early, where the child will wait and how much time the trip will take. A safe pickup point at a walking distance may be more useful than one more bedroom.' },
        ],
      },
    ],
    button: 'Find homes around a confirmed school stop',
    related: '/areas/bowrampet',
    sources: 'District village directory',
  },
  '/areas/bowrampet': {
    heading: 'Independent houses and plots in Bowrampet',
    blocks: [
      {
        q: 'Why can two 200 sq yd plots give you very different homes?',
        items: [
          { p: 'Two plots of the same area can have a different width on the road side. The width decides the place for the staircase, whether two cars can be parked side by side and how much daylight comes into the rooms at the back.' },
        ],
      },
      {
        q: 'Is a 30 ft or 40 ft frontage better?',
        example: true,
        items: [
          { p: 'It depends on the type of house which the family wants. For example, a plot of 30 × 60 ft and a plot of 40 × 45 ft are both 1,800 sq ft. The first plot is suitable for a long side passage with a separate entrance at the back. The second plot has more width for a front bedroom next to the parking.' },
          { p: 'The setbacks, water tank and gate should be added to the drawing before taking a decision, as the layout may not work after this. The buyer should ask for a rough buildable area before paying more for the frontage.' },
        ],
      },
      {
        q: 'Is Bowrampet part of Dundigal?',
        items: [
          { p: 'Bowrampet and Dundigal are two separate villages in Dundigal Gandimaisamma mandal, so the documents may have both the names. The village name and survey subdivision should match with the plot which was shown to the buyer.' },
        ],
      },
      {
        q: 'What should I check on a Bowrampet plot after rain?',
        items: [
          { p: 'The level of the road and the level of the plot should be compared after the rain, and the engineer should be asked where the water will go. A low-lying plot looks good in summer but the drainage work can be costly.' },
        ],
      },
    ],
    button: 'Compare the dimensions of two plots',
    related: '/areas/bachupally',
    sources: 'District village directory',
  },
  '/areas/patancheru': {
    heading: 'Where to live in Patancheru when your shifts change',
    blocks: [
      {
        q: 'Should I live near the plant or near the ORR in Patancheru?',
        items: [
          { p: 'The plant side is suitable for employees who have a local shift and a reliable company bus. If another member of the family travels regularly towards Kokapet, a house near the ORR should be considered.' },
        ],
      },
      {
        q: 'What should night shift workers check before buying a flat?',
        items: [
          { p: 'Night shift employees should visit the flat in the morning, as this is the time when they will be sleeping. A flat which is quiet at 8 pm may be noisy at 8 am because of the school vans, water pumps and service lift.' },
          { p: 'A bedroom facing the courtyard may have more noise than a side bedroom if the school pickup is done there. The buyer should also ask a colleague how the employees go home when the overtime is over after the last staff bus.' },
        ],
      },
      {
        q: 'How far is Kokapet from Patancheru?',
        items: [
          { p: 'The ORR table of HMDA shows a distance of 20.50 km between the two interchanges, which is 41 km for a return trip. The road from the house to the ORR and from the ORR to the office has to be added to this.' },
        ],
      },
      {
        q: 'What if my shift rotates?',
        items: [
          { p: 'Employees with rotating shifts should collect the pickup list for all the shifts. If the company bus comes to the building only in the day time, a taxi may be required for several nights in a month.' },
        ],
      },
    ],
    button: 'Shortlist homes by shift and office route',
    related: '/areas/kollur',
    sources: 'HMDA • ORR distances',
  },
  '/areas/banjara-hills': {
    heading: 'Buying an apartment in Banjara Hills',
    blocks: [
      {
        q: 'Are small apartment buildings in Banjara Hills expensive to maintain?',
        items: [
          { p: 'They can be costly when a major repair comes up, as the amount is shared by a small number of owners. This is not seen in the monthly maintenance bill. Those who prefer a small building for privacy should ask how the owners pay for such repairs.' },
        ],
      },
      {
        q: 'How much would each owner pay for a new lift?',
        example: true,
        items: [
          { p: 'For example, a new lift costs ₹12 lakh. In a building with ten flats each owner has to pay ₹1.2 lakh, and in a building with forty flats each owner has to pay ₹30,000. The amount which the association has already saved should also be checked.' },
          {
            table: {
              head: ['Equal contributions', '10 homes', '40 homes'],
              rows: [
                ['Lift cost', '₹12 lakh', '₹12 lakh'],
                ['Reserve available', '₹10 lakh', '₹0'],
                ['Share per home', '₹20,000', '₹30,000'],
              ],
            },
          },
          { p: 'If the association of the ten flats has kept ₹10 lakh for the lift, each owner has to pay only ₹20,000. This is less than the amount in the larger building which has no savings.' },
        ],
      },
      {
        q: 'What documents show how a building is maintained?',
        items: [
          { p: 'The buyer should ask for the latest accounts of the association, the minutes of the meeting in which major works were approved and the details of any pending amount on the flat. The method of dividing the cost among the owners should also be confirmed.' },
        ],
      },
      {
        q: 'How do I compare addresses within Banjara Hills?',
        items: [
          { p: 'The road number and the nearest junction should be taken first. Families who have clients or relatives coming regularly should ask a guest to come separately for the second visit and see where the car can turn and wait.' },
        ],
      },
    ],
    button: 'Review a small-building resale',
    related: '/areas/jubilee-hills',
  },
  '/areas/somajiguda': {
    heading: 'Buying a Somajiguda flat for your parents',
    blocks: [
      {
        q: 'Will my parents need less help if they live near family in Somajiguda?',
        items: [
          { p: 'The parents will need less help only if they can go out on their own. Before taking a larger flat in Somajiguda, the family should check how easily they can reach the doctor, medical shop and friends from each building.' },
        ],
      },
      {
        q: 'Does a building with a lift have step-free access?',
        items: [
          { p: 'Not in all the buildings. For example, one building has a lift which starts from the first landing and there are six steps from the porch to that landing. Another flat has a slightly smaller living room, but there are no steps from the car to the main door.' },
          { p: 'If one of the parents is using a walker, the first flat should be avoided unless there is another way which can be used without help. The security staff may not be available every time the parents want to go out.' },
        ],
      },
      {
        q: 'Which Metro station serves Somajiguda?',
        items: [
          { p: 'Irrum Manzil Metro station is located on Punjagutta Road in Somajiguda. For flats on Raj Bhavan Road, the station exit and the road crossing should be checked before taking it as walking distance.' },
        ],
      },
      {
        q: 'What should my parents try during the visit?',
        items: [
          { p: 'The parents should select the route, use the entrance, operate the lift and buy one item which they need regularly. The family should note the place where they need help for the first time.' },
        ],
      },
    ],
    button: 'Find a step-free Somajiguda home',
    related: '/areas/banjara-hills',
    sources: 'Irrum Manzil',
  },
  '/areas/mucherla-fourth-city': {
    heading: 'Land near Mucherla and Bharat Future City',
    blocks: [
      {
        q: 'Is a plot in Mucherla inside Bharat Future City?',
        items: [
          { p: 'Not all the plots in Mucherla can be taken as part of Bharat Future City. The Socio Economic Outlook 2026 of Telangana mentions Mucherla as the location of the city, but the boundary and land use have to be checked separately for each plot.' },
        ],
      },
      {
        q: 'Is it worth paying more for a plot near a proposed road?',
        example: true,
        items: [
          { p: 'For example, one plot is quoted at ₹30,000 per sq yard and another at ₹25,000 per sq yard. For 300 sq yards, the first plot costs ₹15 lakh more. The seller says that the price is higher because a proposed road will come next to it.' },
          { p: 'The buyer should ask for the official plan with the date and get the survey subdivision marked on it. The road may be delayed or the alignment may be changed. If the buyer will not pay ₹15 lakh more in that case, the amount is being paid only for the proposal.' },
        ],
      },
      {
        q: 'What should I verify before visiting a plot in Mucherla?',
        items: [
          { p: 'The seller should give the village name, survey number, subdivision, approach road and the official document which supports the location. An independent surveyor and a local lawyer should check the land and the records.' },
        ],
      },
      {
        q: 'Is a map pin enough to confirm the location?',
        items: [
          { p: 'No. The map location is useful only for going to the site. It does not prove the title, building permission, development boundary or access rights of the plot.' },
        ],
      },
    ],
    button: 'Review a Mucherla location claim',
    related: '/buy/plots-hyderabad',
    sources: 'Telangana Outlook • HMDA plans',
  },
}
