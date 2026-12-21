/** Home, About, Contact, Coaching, Consulting, Realty, Projects, Portfolio, Articles, FAQs, Careers, Assessment, Partner, Vendor, Start, sale forms, coaching result/purchase. Names, phones, emails, URLs, stats, and stored form values stay as stored. */
import { te } from './pages-te'
import servicesEn from './services-en'
import servicesTe from './services-te'
import contentPagesEn from './content-pages-en'
import contentPagesTe from './content-pages-te'
import flowPagesEn from './flow-pages-en'
import flowPagesTe from './flow-pages-te'
import partnerFormsEn from './partner-forms-en'
import partnerFormsTe from './partner-forms-te'
import coachCheckoutEn from './coach-checkout-en'
import coachCheckoutTe from './coach-checkout-te'

export const pages = {
  en: {
    'seo.home.title': 'Luxury Real Estate Sales Mentor in Hyderabad | Rajiv Williams',
    'seo.home.desc': '₹2,700 Cr generated, 1,200 professionals coached, 16 years in Hyderabad luxury real estate. We coach, consult, and deliver sales mandates and brand work.',
    'seo.about.title': 'About Rajiv Williams | Luxury Sales Mentor, Hyderabad',
    'seo.about.desc': 'Meet Rajiv Williams: 16+ years, ₹2,700 Cr generated, 1,200 professionals coached. Our team runs mandates, realty, and brand work.',
    'seo.contact.title': 'Contact Rajiv Williams, Hyderabad',
    'seo.contact.desc': 'Sales coaching, consulting, or a sales mandate. Based in Hyderabad, Telangana, India.',

    'home.heroAria': 'Homepage hero',
    'home.slidesAria': 'Hero slides',
    'home.prevSlide': 'Previous slide',
    'home.nextSlide': 'Next slide',
    'home.goSlide': 'Go to slide {n}',
    'home.eyebrow': 'RAJIV WILLIAMS · HYDERABAD REAL ESTATE',
    'home.line1': 'We make luxury real estate',
    'home.line2': 'sell faster.',
    'home.lede': '₹2,700 Cr generated. 1,200 professionals coached. 16+ years at the top of Hyderabad real estate.',
    'home.story': 'The story →',
    'home.tgrera': 'TGRERA LICENSED REALTOR',
    'home.member': 'MEMBER',
    'home.alt.lead': 'Rajiv Williams',
    'home.alt.coaching': 'Rajiv Williams presenting to a sales team around a boardroom table',
    'home.alt.consulting': 'Consultant presenting sales performance to a developer leadership pair',
    'home.alt.realty': 'Young family receiving house keys from a salesperson at a luxury villa',
    'home.alt.hra': "Hyderabad Realtors' Association",
    'home.alt.nar': 'National Association of Realtors',
    'home.slide.coaching.eyebrow': 'FOR DEVELOPERS · SALES LEADERSHIP · TOP CLOSERS',
    'home.slide.coaching.line1': 'Sales',
    'home.slide.coaching.line2': 'Coaching',
    'home.slide.coaching.lede': '1,200 professionals coached. Value your team as much as your customers.',
    'home.slide.coaching.cta': 'Explore Sales Coaching',
    'home.slide.coaching.book': 'Enquire now',
    'home.slide.consulting.eyebrow': 'FOR DEVELOPERS · SALES LEADERSHIP · TOP CLOSERS',
    'home.slide.consulting.line1': 'Sales',
    'home.slide.consulting.line2': 'Consulting',
    'home.slide.consulting.lede': '₹2,700+ Cr sold, quietly. Built for absorption, not brochures.',
    'home.slide.consulting.cta': 'Explore Sales Consulting',
    'home.slide.consulting.book': 'Enquire now',
    'home.slide.realty.eyebrow': 'END-TO-END SALES MANDATE',
    'home.slide.realty.line1': 'Sales',
    'home.slide.realty.line2': 'Mandates',
    'home.slide.realty.lede': 'We take ownership of the sale, from strategy to closure.',
    'home.slide.realty.cta': 'Explore Sales Mandate',
    'home.slide.realty.book': 'Enquire now',
    'home.ways.eyebrow': 'THREE MOVES',
    'home.ways.title.a': 'One outcome. ',
    'home.ways.title.b': 'Faster closures.',
    'home.way.1.title': 'Your ticket size is a ceiling you built. Break it.',
    'home.way.1.line': 'Sales coaching for developers, senior sales leadership, and top closers done with volume games.',
    'home.way.2.title': 'Right product, wrong velocity. That is fixable.',
    'home.way.2.line': 'Sales consulting on the part of the business the brochure never fixes.',
    'home.way.3.title': 'You build. We sell, end to end.',
    'home.way.3.line': 'We own sales strategy, put a dedicated team onsite, and run the funnel to closure.',
    'home.way.alt.1': 'People Growth chart: Listen, Advise, Negotiate, Close',
    'home.way.alt.2': 'Sales System cycle: Audit, Design, Implement, Scale',
    'home.way.alt.3': 'End-to-End Ownership funnel: Leads to Closure',
    'home.orgs.eyebrow': 'HYDERABAD',
    'home.orgs.title.a': 'Trusted across ',
    'home.orgs.title.b': "Hyderabad's luxury market.",
    'home.orgs.aria': 'Organisations we have worked with',
    'home.loop.pause': 'Pause',
    'home.loop.play': 'Play',
    'home.words.eyebrow': 'FROM THE MARKET',
    'home.words.title.a': 'Industry ',
    'home.words.title.b': 'voices.',
    'home.voices.aria': 'Client voices about Rajiv Williams',
    'home.words.all': 'Read all recommendations',
    'home.videos.eyebrow': 'ON THE FLOOR',
    'home.videos.title.a': 'Client ',
    'home.videos.title.b': 'testimonials.',
    'home.videos.lede': 'Hear why teams stay with RW. Auto-slides like the hero. Hover to pause. Play the centre film.',
    'home.videos.play': 'Play client film {n}',
    'home.videos.rail': 'Client testimonials',
    'home.videos.nav': 'Film navigation',
    'home.videos.prev': 'Previous film',
    'home.videos.next': 'Next film',
    'home.videos.paused': 'Paused',
    'home.videos.item.0': 'Sridhar',
    'home.videos.item.0.role': 'Sales Manager',
    'home.videos.item.1': 'Ishika',
    'home.videos.item.1.role': 'Sales Consultant',
    'home.videos.item.2': 'Amarjeet',
    'home.videos.item.2.role': 'Assistant General Manager',
    'home.videos.item.3': 'Ram Chandra',
    'home.videos.item.3.role': 'Sales Consultant',
    'home.videos.item.4': 'Sachin',
    'home.videos.item.4.role': 'Sales Manager',
    'home.videos.item.5': 'Shalini',
    'home.videos.item.5.role': 'Senior Manager',
    'home.quote': 'I never stopped selling. That is the whole method; everything I teach was closed first, shared second.',
    'home.more.eyebrow': 'SUPPORT',
    'home.more.title.a': 'Beyond the ',
    'home.more.title.b': 'framework.',
    'home.more.aside': 'Our delivery around the practice: visibility, sales movement, brand work, and operational efficiency.',
    'home.more.swipe': 'Swipe for more',
    'home.more.prev': 'Previous support service',
    'home.more.next': 'Next support service',
    'home.more.position': '{n} of {total}',
    'home.more.0.title': 'Social Media & Brand Presence',
    'home.more.0.desc': 'Built to improve visibility, positioning, and long-term market recall.',
    'home.more.1.title': 'Performance Marketing',
    'home.more.1.desc': 'Campaigns engineered for reach, lead generation, and qualified conversions.',
    'home.more.2.title': 'Media & PR Collaborations',
    'home.more.2.desc': 'Strategic visibility partnerships and media collaborations (including platforms like Happening Hyderabad) to strengthen brand reach and market presence.',
    'home.more.3.title': 'Organic Video Marketing',
    'home.more.3.desc': 'Content designed to improve engagement, trust, and brand perception.',
    'home.more.4.title': 'Podcasts & Authority Building',
    'home.more.4.desc': 'Positioning founders and leadership voices with stronger market credibility.',
    'home.more.5.title': 'Channel Partner Networking',
    'home.more.5.desc': 'Broker ecosystem activation, designed to accelerate market movement.',
    'home.more.6.title': 'Vendor Management',
    'home.more.6.desc': 'Reliable execution enabled through trusted partner ecosystems.',
    'home.more.7.title': 'Sales Hiring',
    'home.more.7.desc': 'Capability-focused recruitment for high-performance sales environments.',
    'home.more.8.title': 'Workforce Structuring',
    'home.more.8.desc': 'Operational alignment built for scalable and efficient growth.',
    'home.more.9.title': 'Brand Positioning & Market Narratives',
    'home.more.9.desc': 'Crafting perception, differentiation, and premium market identity.',
    'home.t1': 'Rajiv is exceptional in what he does and consistently goes above and beyond to deliver outstanding results and ensure the success of the projects. I wholeheartedly recommend him.',
    'home.t2': 'Need market insights? He\'s got them. Have a real estate query at midnight? Don\'t be surprised if he replies in seconds. He simplifies things and always delivers with speed and clarity.',
    'home.t3': 'His \'Luxury Sales Mastery\' framework is a game-changer. It shifts the focus from chasing the lead to commanding the room, with psychological precision and consultative grace.',
    'home.t4': 'His ability to streamline systems, build effective strategies, and guide teams with clarity makes a significant impact on organizational success, especially in consultative selling and process-driven execution.',
    'home.t5': 'Rajiv combines strategic insight, market expertise & the courage to challenge convention.',

    'finder.eyebrow': 'FIND THE RIGHT FIT',
    'finder.title1': 'Tell us who you are. ',
    'finder.title2': 'We’ll point you in the right direction.',
    'finder.lede': 'A few taps. Change an answer any time, or skip and book a call.',
    'finder.browse': 'BROWSE SERVICES ',
    'finder.based': 'BASED ON YOUR ANSWERS',
    'finder.recommend': 'Our recommendation',
    'finder.browseProjects': 'BROWSE THE PROJECTS',
    'finder.startOver': 'start over',
    'finder.step': 'STEP',
    'finder.or': ' or ',
    'finder.q.who': 'What fits you best?',
    'finder.q.challenge': 'What is the problem right now?',
    'finder.q.challenge.developer': 'What is going on with sales?',
    'finder.q.challenge.sales_leader': 'What is the problem right now?',
    'finder.q.challenge.sales_pro': 'What do you want to get better at?',
    'finder.q.goal': 'What would help most?',
    'finder.help.many': 'Pick every one that is true. Then tap Continue.',
    'finder.continue': 'CONTINUE',
    'finder.other.prompt': 'Tell us in a few words',
    'finder.other.placeholder': 'Write it here',
    'finder.change': 'Change answer: {label}',
    'finder.who.developer': 'Developer / Builder',
    'finder.who.sales_leader': 'I lead a sales team',
    'finder.who.sales_pro': 'I sell homes',
    'finder.who.investor': 'I want to buy a home',
    'finder.ch.developer.unsold_inventory': 'Homes are not selling',
    'finder.ch.developer.slow_sales': 'Sales are slow',
    'finder.ch.developer.team_performance': 'My sales team is not doing well',
    'finder.ch.developer.no_sales_setup': 'No sales team yet',
    'finder.ch.developer.positioning': "Buyers don't see why our project is special",
    'finder.ch.developer.all_of_above': 'All of these',
    'finder.ch.developer.other': 'Something else',
    'finder.ch.sales_leader.team_performance': 'Team is not hitting numbers',
    'finder.ch.sales_leader.low_closing': "People enquire, but they don't buy",
    'finder.ch.sales_leader.process_crm': 'No clear sales process',
    'finder.ch.sales_leader.positioning': 'Hard to explain the project / price',
    'finder.ch.sales_leader.all_of_above': 'All of these',
    'finder.ch.sales_leader.other': 'Something else',
    'finder.ch.sales_pro.low_closing': "I don't close enough deals",
    'finder.ch.sales_pro.luxury_skills': 'I want to sell bigger homes',
    'finder.ch.sales_pro.career_growth': 'I want to grow in my job',
    'finder.ch.sales_pro.other': 'Something else',
    'finder.goal.train_team': 'Train my team',
    'finder.goal.fix_process': 'Fix my sales pipeline',
    'finder.goal.hand_over': 'Let RW sell for me',
    'finder.out.coaching': 'Sales Coaching',
    'finder.out.consulting': 'Sales Consulting',
    'finder.out.realty': 'Sales Mandate · RW Realty',
    'finder.out.realty_portfolio': 'RW Realty projects',
    'finder.out.strategy_call': 'A strategy call',
    'finder.cta.coaching': 'See how coaching works',
    'finder.cta.consulting': 'See how consulting works',
    'finder.cta.realty': 'See how a mandate works',
    'finder.cta.realty_portfolio': 'Browse the projects',
    'finder.form.coaching': 'SHARE YOUR COACHING DETAILS',
    'finder.form.consulting': 'SHARE YOUR BUSINESS DETAILS',
    'finder.form.realty': 'SHARE YOUR PROJECT DETAILS',
    'finder.secondary.assessment': 'Take the assessment first',
    'finder.reason.R1': 'You want to buy. Start with the RW Realty projects we represent.',
    'finder.reason.R2': 'A short call will help us pick the right fit together.',
    'finder.reason.R3': 'Coaching helps you close more deals, one person at a time.',
    'finder.reason.R4': 'Coaching is for you. A short form helps us see where to start.',
    'finder.reason.R5': 'Coaching helps your team turn more enquiries into sales.',
    'finder.reason.R6': 'This is about how sales is run, not one person. Consulting looks at the whole setup.',
    'finder.reason.R7': 'This is bigger than selling skill. Consulting looks at the whole sales plan.',
    'finder.reason.R8': 'You want your team to sell better. That is coaching.',
    'finder.reason.R9': 'You want the whole sales system fixed. That is consulting.',
    'finder.reason.R10': 'Coaching or consulting — a short call will make it clear.',
    'finder.reason.R11': 'Keep your team. We will help them sell better. That is coaching.',
    'finder.reason.R12': 'Let us look at how sales is run — team, process, and tools. That is consulting.',
    'finder.reason.R13': 'You build. We sell. That is a sales mandate.',
    'finder.reason.R14': 'Consulting, or a sales mandate. A short call will make it clear.',
    'finder.reason.R15': 'You have more than one problem. Consulting looks at the whole picture, not just one skill.',
    'finder.reason.fallback': 'A short call will help us pick the right fit together.',

    'about.eyebrow': 'ABOUT · RAJIV WILLIAMS',
    'about.h1': 'Practitioner first. ',
    'about.h2': 'Teacher because of it.',
    'about.lede': '₹2,700 Cr generated. 1,200 professionals coached. 16+ yrs of live deals.',
    'about.intro': 'He coaches and consults from deals he closed first. We carry sales mandates and brand work to the same standard.',
    'about.apply': 'Apply now',
    'about.why': 'WHY TEAM RW',
    'about.whyTitle': 'Why Team RW?',
    'about.whyLede': 'He leads coaching and consulting. Team RW runs execution: sales mandates and brand work.',
    'about.why.0': 'Sales systems built on SPIN, NEAT & BANT, with NLP & NEPQ on the floor',
    'about.why.1': 'Leadership and team coaching for consistent, repeatable performance',
    'about.why.2': 'Sales consulting from strategy through how the floor should run',
    'about.why.3': 'Exclusive sales mandates with Team RW accountable for results',
    'about.why.4': 'Sharp messaging, positioning and story-led content, delivered by our team',
    'about.why.5': 'Training and lead management built around live floor scenarios',
    'about.creds': 'CREDENTIALS & MEMBERSHIPS',
    'about.close': 'The story is the credential. The work is the proof.',
    'about.track': 'THE TRACK',
    'about.trackTitle': ' yrs, from the call floor to the boardroom.',
    'about.trackLede': 'A path from enterprise operations through developer sales leadership into independent coaching and consulting.',
    'about.allRoles': 'ALL ROLES · HYDERABAD, INDIA',
    'about.current': 'CURRENT',
    'about.phase.practice': 'The practice today',
    'about.phase.practice.note': 'Independent coaching & consulting',
    'about.phase.advisory': 'Mentoring & advisory',
    'about.phase.advisory.note': 'Retained across eight developer and design businesses',
    'about.phase.leadership': 'Developer sales leadership',
    'about.phase.leadership.note': 'Owning the number, not advising on it',
    'about.phase.foundations': 'Enterprise foundations',
    'about.phase.foundations.note': 'Where the process discipline came from',
    'about.role.rajiv': 'Luxury Sales Mentor · Coach & Consultant',
    'about.role.dezign': 'Business Owner',
    'about.role.tejase': 'Sales Mentor',
    'about.role.ira': 'Sales & Marketing Mentor',
    'about.role.tar': 'Organizational Mentor',
    'about.role.suchirindia': 'Business Mentor',
    'about.role.ornate': 'Strategic Partner',
    'about.role.landmark': 'Organizational Mentor',
    'about.role.avani': 'Strategic Partner',
    'about.role.magnifiq': 'Strategic Partner',
    'about.role.pvr': 'Director, Sales, Marketing & Business Development',
    'about.role.systel': 'Operations & Client Relations Manager',
    'about.role.dell': 'Sr. Process Executive',
    'about.cred.0': 'TGRERA Licensed Realtor',
    'about.cred.1': "Member, Hyderabad Realtors' Association",
    'about.cred.2': '130+ written recommendations',
    'about.cred.3': 'Also founded Design Sharks and Happening Hyderabad',
    'about.assoc.member': 'Member',
    'about.assoc.licensed': 'Licensed Realtor',
    'about.assoc.founder': 'Also founded',
    'about.assoc.owner': 'Also runs',
    'about.assoc.hh': 'Curated community of GCC around 86,000+ of active followers',

    'contact.eyebrow': 'CONTACT · TEAM RAJIV WILLIAMS',
    'contact.h1': 'Write to us. ',
    'contact.h2': 'We read every note.',
    'contact.lede': 'Coaching, consulting, a sales mandate, or brand work. It all starts here.',
    'contact.intro': 'Complete the form first. That is the clearest path to the right desk. Direct channels sit beside it if you need them.',
    'contact.reach': 'REACH US DIRECTLY',
    'contact.reachNote': 'Email, phone, or WhatsApp when you already know who to speak with.',
    'contact.email': 'EMAIL',
    'contact.phone': 'PHONE',
    'contact.whatsapp': 'WHATSAPP',
    'contact.location': 'LOCATION',
    'contact.wa': 'Message on WhatsApp',
    'contact.place': 'Hyderabad, Telangana, India',
    'contact.form.eyebrow': 'WRITE TO US',
    'contact.form.note': 'People who complete the full form have a higher chance of a quick callback.',
    'contact.form.send': 'Send message',
    'contact.form.thanksTitle': 'Thank you',
    'contact.form.thanks': 'We have your note. We will read it and get back to you.',
    'contact.form.consent': 'I agree to the Privacy Policy and agree that we may contact me about this enquiry.',
    'contact.form.error': 'Could not send. Please try again, or email us.',
    'contact.form.phoneErr': 'Please enter a 10-digit mobile number.',
    'contact.form.consentErr': 'Please give consent to proceed.',

    'hire.urgent': 'Urgent hiring',
    'hire.slides': 'Hiring slides',
    'hire.show': 'Show {title}',
    'hire.line.finance': 'Billing, payroll, P&L, and the books.',
    'hire.line.trainee': 'Ops, sales support, and real estate training.',
    'hire.line.presales': 'Call and qualify leads. Site visits. CRM follow-up.',
    'hire.line.digital': 'Plan campaigns. Social, leads, and performance.',
    'hire.line.social': 'Calendar, reels, growth, and insights. Salary ₹30K – ₹45K.',
    'hire.apply': 'Apply',
    ...servicesEn,
    ...contentPagesEn,
    ...flowPagesEn,
    ...partnerFormsEn,
    ...coachCheckoutEn,
  },
  te: { ...te, ...servicesTe, ...contentPagesTe, ...flowPagesTe, ...partnerFormsTe, ...coachCheckoutTe },
}

const ROLE_KEYS = {
  'Rajiv Williams · Luxury Sales Mastery': 'about.role.rajiv',
  'Dezign Shark': 'about.role.dezign',
  'Tejase Developers': 'about.role.tejase',
  'IRA Realty India': 'about.role.ira',
  'TAR Group': 'about.role.tar',
  'Suchirindia': 'about.role.suchirindia',
  'Ornate Interiors': 'about.role.ornate',
  'Landmark Group India': 'about.role.landmark',
  'Avani Projects': 'about.role.avani',
  'Magnifiq Properties': 'about.role.magnifiq',
  'PVR Developers India': 'about.role.pvr',
  'Systel': 'about.role.systel',
  'Dell': 'about.role.dell',
}

const ASSOC_ROLE_KEYS = {
  Member: 'about.assoc.member',
  'Licensed Realtor': 'about.assoc.licensed',
  Founder: 'about.assoc.founder',
  Owner: 'about.assoc.owner',
}

const HIRE_LINE_KEYS = {
  'Finance & Account Manager': 'hire.line.finance',
  'Management Trainee': 'hire.line.trainee',
  'Pre Sales Executive': 'hire.line.presales',
  'Digital Marketing Executive': 'hire.line.digital',
  'Social Media Manager': 'hire.line.social',
}

const SEO_ROUTES = {
  '/': 'home',
  '/about': 'portfolio',
  '/contact': 'contact',
  '/coaching': 'coaching',
  '/developers/sales-training': 'coaching',
  '/developers/sales-consulting': 'consulting',
  '/developers/sales-mandate': 'realty',
  '/developers/investment-advisory': 'projects',
  '/luxurysales': 'coaching',
  '/highticketsales': 'coaching',
  '/one-to-one': 'coaching',
  '/consulting': 'consulting',
  '/realty': 'realty',
  '/investmentadvisory': 'projects',
  '/project-hyderabad': 'projects',
  '/brandconsulting': 'consulting',
  '/brandingconsulting': 'consulting',
  '/socialmedia': 'consulting',
  '/social-media': 'consulting',
  '/realty/portfolio': 'portfolio',
  '/hiring': 'careers',
  '/articles': 'articles',
  '/content-library': 'contentLibrary',
  '/gallery': 'gallery',
  '/faqs': 'faqs',
  '/careers': 'careers',
  '/careers/apply': 'careersApply',
  '/assessment': 'assessment',
  '/assessment/result': 'assessmentResult',
  '/channelpartner': 'partner',
  '/partner': 'partner',
  '/vendorpartner': 'vendor',
  '/start': 'start',
  '/form': 'form',
  '/coaching/form': 'formCoaching',
  '/consulting/form': 'formConsulting',
  '/realty/form': 'formRealty',
  '/coaching/result': 'coachingResult',
  '/coaching/purchase': 'coachingPurchase',
}

export function experienceRoleKey(company) {
  return ROLE_KEYS[company]
}

export function associationRoleKey(role) {
  return ASSOC_ROLE_KEYS[role]
}

/** Translation key for a hiring strip line, only while the line is still the original English
 *  wording. Once HR rewrites the line in admin, the strip shows HR's text instead. */
export function hireLineKey(title, line) {
  const key = HIRE_LINE_KEYS[title]
  if (!key) return undefined
  if (line === undefined) return key
  return pages.en?.[key] === String(line).trim() ? key : undefined
}

export function seoRouteKey(route) {
  return SEO_ROUTES[route]
}

export function finderLabel(t, key, value, who, note) {
  if (!value) return ''
  if (key === 'who') return t(`finder.who.${value}`)
  if (key === 'challenge') {
    const list = Array.isArray(value) ? value : [value]
    const clip = (text) => {
      const clean = String(text || '').trim()
      return clean.length > 56 ? `${clean.slice(0, 55)}…` : clean
    }
    const name = (item) => {
      if (item === 'other' && note) return clip(note)
      if (who) return t(`finder.ch.${who}.${item}`)
      for (const persona of ['developer', 'sales_leader', 'sales_pro']) {
        const hit = t(`finder.ch.${persona}.${item}`)
        if (hit !== `finder.ch.${persona}.${item}`) return hit
      }
      return item
    }
    if (list.includes('all_of_above') && !list.includes('other')) return t(`finder.ch.${who || 'developer'}.all_of_above`)
    if (list.includes('all_of_above') && list.includes('other')) {
      const extra = note ? clip(note) : t(`finder.ch.${who || 'developer'}.other`)
      return `${t(`finder.ch.${who || 'developer'}.all_of_above`)}, ${extra}`
    }
    if (list.length > 1) return list.map(name).join(', ')
    return name(list[0])
  }
  if (key === 'goal') return t(`finder.goal.${value}`)
  return value
}

export function finderOutcomeName(t, key, fallback = '') {
  if (!key) return fallback
  const hit = t(`finder.out.${key}`)
  return hit === `finder.out.${key}` ? fallback : hit
}
