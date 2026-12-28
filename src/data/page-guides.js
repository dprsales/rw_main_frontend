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
}
