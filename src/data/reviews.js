/**
 * Reviews page (/reviews). Recommendations Rajiv Williams received on LinkedIn, shortened only:
 * the words are the writer's own. Roles are as the writer gave them.
 *
 * WORKED_WITH: people at developers Team RW has worked with. They come first.
 * Everyone else on the page comes after, then the brochure wall from About (PORTFOLIO_TESTIMONIALS).
 * RW staff are left out on purpose.
 */
import { PORTFOLIO_TESTIMONIALS } from './content'
import { LINKEDIN_TEXT } from './linkedin-text'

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
    // Confirmed by Bhojraj: CEO of Landmark Group India. LinkedIn's export lists Sree Durga Estates, COO. Keep this.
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
  // Added 21 Dec 2026 from the LinkedIn export: senior and real estate voices. Shortened by whole sentences only.
  {
    name: "Samson Arthur",
    for: ["developers"],
    key: "The art and exhibit of his Marketing & Sales skills makes it an engaging experience each time.",
    date: "Sep 2021",
    role: "Executive Director, Land and Industrial",
    company: "Cushman & Wakefield",
    text: "With Rajiv one doesn't miss the passion and vibrancy. He is an excellent representative of the work he does. The art and exhibit of his Marketing & Sales skills makes it an engaging experience each time. Always learning and evolving!",
  },
  {
    name: "Jayasimha Reddy S",
    for: ["coaching"],
    key: "His ability to blend strategic insights with real-world experience is unmatched.",
    date: "Apr 2025",
    role: "Founder",
    company: "FYRA Projects",
    text: "I have had the privilege of learning from Rajiv Williams, and I can confidently say he is in a league of his own when it comes to uber-luxury real estate sales. Rajiv’s deep understanding of the luxury market, combined with his genuine mentorship style, makes him an extraordinary guide for anyone aspiring to succeed at the highest levels of real estate. His ability to blend strategic insights with real-world experience is unmatched. Every session with Rajiv leaves you sharper, more confident, and equipped with actionable tools that drive real results. His mentorship has been a true game-changer for my career.",
  },
  {
    name: "Vijay Prakash",
    for: ["developers"],
    key: "He is a great manager and an outstanding mentor with rich experience.",
    date: "Jun 2022",
    role: "Senior Vice President, Sales, Marketing and Business Development",
    company: "Auro Realty",
    text: "Mr. Rajiv Williams is such a delightful person to have around. He is a great manager and an outstanding mentor with rich experience. He is innovative, organized as well as helpful and is always open to ideas and suggestions.",
  },
  {
    name: "Raghunath Kadri",
    for: ["developers"],
    key: "Rajiv is an accomplished leader with a rare combination of patience, fortitude and market skills.",
    date: "Feb 2022",
    role: "Business Head",
    company: "Clove.build",
    text: "Rajiv is an accomplished leader with a rare combination of patience, fortitude and market skills. An industry peer, often observed for his path breaking strategies at PVR Developers. It is safe to call him a ‘Transformation Agent 007’ of the real-estate space. A true advocate for his clientele, strives to do what is right at all times; a man that has displayed a great sense of connect even during turbulent times in past few trying years, a man of integrity in business and an incredible friend.",
  },
  {
    name: "Pranay Gandhi",
    for: ["developers"],
    key: "Rajiv is very thorough and has always been ahead of the happening trends in real estate market of Hyderabad and Greater Hyderabad.",
    date: "Nov 2021",
    role: "Managing Director",
    company: "CFB Advisors",
    text: "I have known Rajiv since 2018, he has been heading sales & marketing and liasoning in PVR Developers since then. Under the able and dynamic leadership of Rajiv, he has been able to create systems in his organization which will lead fabulous results going forward. Rajiv is very thorough and has always been ahead of the happening trends in real estate market of Hyderabad and Greater Hyderabad. Fantabulous Networker and Go-getter.",
  },
  {
    name: "Sandeep Sista",
    for: ["developers"],
    key: "Rajiv possesses a unique and powerful combination of communication skills and unwavering integrity, making him a truly refreshing presence in the industry.",
    date: "Jan 2024",
    role: "Chief of Transformation",
    company: "Red Steel",
    text: "I've had the privilege of knowing Rajiv for more than five years, and from our initial encounter onward, his standout qualities as a professional in the real estate sector have consistently impressed me. Rajiv possesses a unique and powerful combination of communication skills and unwavering integrity, making him a truly refreshing presence in the industry. I vividly recall a pivotal deal discussion in Dubai where Rajiv effortlessly showcased his robust network and resourcefulness by promptly providing a list of contacts to facilitate the plan's execution. Rajiv's proactive approach and risk-taking demeanour make him a force to be reckoned with, setting a high standard for success in his professional endeavours.",
  },
  {
    name: "Kiran Kumar Reddy N",
    for: ["coaching"],
    key: "He has made me improve in many professional areas and taught me about leadership skills.",
    date: "Nov 2021",
    role: "Outstation Sales Manager, Luxury Real Estate",
    company: "Lodha",
    text: "Mr. Rajiv sir the most profound person that I have met, and his ability to tackle any problem is remarkable and with a warm smile. He has made me improve in many professional areas and taught me about leadership skills. Highly recommended person",
  },
  {
    name: "Ashok Rao",
    for: ["coaching"],
    key: "Rajiv did more than just coach me.",
    date: "Oct 2022",
    role: "Assistant Vice President",
    company: "Casa Grande",
    text: "If you’re looking to work with someone who can help you reach your full potential, Rajiv is that person. I’ve worked with Rajiv for several years, and he played an integral role in helping me develop my skills in this industry. He positively influenced my career trajectory and helped me build confidence in this challenging field. Rajiv did more than just coach me. He supported me every step of the way and never hesitated to lend a helping hand.",
  },
  {
    name: "Surya Gedela",
    for: ["developers"],
    key: "His vast network of realtors helped us build great relations with customers and realtors, which ultimately led to a successful outcome for our platform.",
    date: "Mar 2023",
    role: "Founder and CEO",
    company: "RyzerX",
    text: "I had the privilege of collaborating with Mr. Williams on a project where he supported us in connecting with realtors in Hyderabad. His vast network of realtors helped us build great relations with customers and realtors, which ultimately led to a successful outcome for our platform. He has a unique ability to inspire and motivate individuals to achieve their goals while also providing practical insights and strategies for success. Overall, I highly recommend Mr. Rajiv Williams to anyone looking for an expert in the real estate industry and a mentor who can provide valuable guidance and support.",
  },
  {
    name: "Ishika Agarwal",
    for: ["coaching"],
    key: "The training has already helped me understand the mindset of luxury buyers, refine my communication, and approach client interactions more strategically.",
    date: "Mar 2026",
    role: "Assistant Sales Manager",
    company: "Sumadhura Infracon",
    text: "As someone new to luxury real estate sales, I recently began undergoing luxury sales training, and even after completing just a few sessions, the impact has been remarkable. The training has already helped me understand the mindset of luxury buyers, refine my communication, and approach client interactions more strategically. Implementing these insights in my current organisation has already started reflecting positively in my numbers and confidence while handling premium clients.",
  },
  {
    name: "Rakesh Reddy Ch",
    for: ["developers"],
    key: "I appreciate his strategic thinking, industry knowledge, and ability to build meaningful professional relationships.",
    date: "Nov 2026",
    role: "Founder and CEO",
    company: "Nexvista",
    text: "Rajiv brings extensive experience and valuable insights into real estate sales and business growth. I appreciate his strategic thinking, industry knowledge, and ability to build meaningful professional relationships.",
  },
  {
    name: "Ravi Vydyula",
    for: ["buying"],
    key: "He ensures that customer needs are understood and addressed.",
    date: "Oct 2021",
    role: "Director",
    company: "Dell",
    text: "Rajiv is an epitome of customer oriented executive. I have known him from last two years since I have become the customer of PVR Builders. It has been a very positive experience from the last two years at every touchpoint. He has been always helpful and his response time is very quick. He ensures that customer needs are understood and addressed. Great to work with him. People like him will build the reputation for the organization they work for.",
  },
]

/** Brochure quotes already on About: role and company split out, plus the same tags, key line and date. */
const ABOUT_META = {
  'SUMANTH REDDY': { role: 'Chairman', company: 'NAR India', for: ['developers'], date: 'Jun 2023', key: 'Rajiv is exceptional in what he does and consistently goes above and beyond to deliver outstanding results and ensure the success of the projects.' },
  'AMARJEET JAT': { role: 'Assistant General Manager Sales', company: 'Urbanrise', for: ['coaching'], date: 'Mar 2026', key: "His 'Luxury Sales Mastery' framework is a game-changer." },
  'SANDEEP KYLAS': { role: 'Vice President, Fintech and Payments', company: 'Zenoti', for: ['buying'], date: 'May 2024', key: "I couldn't have asked for a better advisor." },
  // Confirmed by Bhojraj: Head of Direct Sales, Zuari Infraworld. Not in the LinkedIn export (that file has a different Arun Kumar), so keep it.
  'ARUN KUMAR ADGAPURAM': { role: 'Head of Direct Sales', company: 'Zuari Infraworld', for: ['developers'], client: true },
  'CHAKRAVARDHAN REDDY KESARI': { company: 'UnitedHealth Group', for: ['buying'], date: 'Jun 2025', key: "Rajiv's expertise in the luxury real estate market is unparalleled." },
  'SHRUTI SHARMA': { role: 'Advocate', company: 'High Court of Delhi', for: ['coaching'], date: 'May 2025', key: 'He taught us how to connect with each client uniquely, tailoring our approach based on their background, needs and mindset.' },
  'MALLAREDDY PUTLURI': { role: 'Sr. Sales Manager', company: 'Raghava', for: ['coaching'], date: 'Apr 2025', key: 'Having a mentor like him makes you perfect in tasks, learning and focus.' },
  'ARUN K GATTU': { role: 'VP, Sales & Marketing', company: 'Sumadhura Infracon', for: ['buying'], date: 'Mar 2025', key: 'He simplifies things and always delivers with speed and clarity.' },
  'PRASAD KLNV': { role: 'Founder', company: 'Prasad Strategic Counsel', for: ['developers'], date: 'Mar 2025', key: 'A professional with a deep understanding of the business and a continuous learner.' },
  'SUMANA SOUJANYA UNDETI': { role: 'Senior Sales Representative', company: 'Vamsiram Builders', for: ['coaching'], date: 'Nov 2024', client: true, key: 'His insights in high-ticket real estate sales are invaluable, and his guidance helped me tackle complex challenges with confidence.' },
  'MOHAMMED SHIRAZ': { for: ['coaching'], key: 'By far the best mentor I have come across.' },
}
const fromAbout = PORTFOLIO_TESTIMONIALS.map((t) => {
  const m = ABOUT_META[t.name] || {}
  return { name: t.name, role: m.role || t.role, company: m.company, text: t.text, for: m.for || [], key: m.key, date: m.date, client: !!m.client }
})

/** Use LinkedIn's own words where we have them (see linkedin-text.js). */
const exact = (r) => (LINKEDIN_TEXT[r.name] ? { ...r, text: LINKEDIN_TEXT[r.name] } : r)

/** The hero quote. */
export const FEATURED = exact(INDUSTRY[0])

/** Everyone else, developers we worked with first. `source` is LinkedIn when we have its date. */
export const REVIEWS = [
  ...WORKED_WITH.map((r) => ({ ...r, client: true })),
  ...fromAbout.filter((r) => r.client),
  ...INDUSTRY.slice(1),
  ...fromAbout.filter((r) => !r.client),
].map(exact)

/** The rest of the quote after its key line, so nothing is shown twice. */
export function splitReview(r) {
  if (!r.key || !r.text.includes(r.key)) return r.text.length <= 220 ? { key: r.text, rest: '' } : { key: '', rest: r.text }
  return { key: r.key, rest: r.text.replace(r.key, '').replace(/\s{2,}/g, ' ').trim() }
}
