/** Booking / lead submission: every CTA posts to `/leads`, except careers apps (multipart to `/applications`). */
import { createApplication, submitLead } from './api'
import { labelFor } from './guidance'

/** Track → landing page form anchor. Canonical URLs follow the sitemap map. */
export function formPathForTrack(track) {
  if (track === 'coaching') return '/developers/sales-training#enquire'
  if (track === 'consulting') return '/developers/sales-consulting#enquire'
  if (track === 'realty') return '/developers/sales-mandate#enquire'
  return '/form'
}

/**
 * Strategy-call CTAs go to the landing-page questionnaire (not the booking modal).
 * Matched to the page the visitor is on; unknown routes land on the track picker.
 */
export function formPathForRoute(pathname = '/') {
  const path = String(pathname || '/')
  if (
    path === '/brandconsulting'
    || path.startsWith('/brandconsulting#')
    || path === '/brandingconsulting'
    || path.startsWith('/brandingconsulting#')
    || path.startsWith('/consulting/brand-consulting')
  ) return '/brandconsulting#enquire'
  if (
    path === '/socialmedia'
    || path.startsWith('/socialmedia#')
    || path === '/social-media'
    || path.startsWith('/social-media#')
    || path.startsWith('/socialmediamanagement')
  ) return '/socialmedia#enquire'
  if (
    path.startsWith('/coaching')
    || path.startsWith('/developers/sales-training')
    || path.startsWith('/assessment')
    || path.startsWith('/result')
    || path.startsWith('/luxurysales')
    || path.startsWith('/luxurysales')
    || path.startsWith('/highticketsales')
    || path === '/one-to-one'
    || path.startsWith('/one-to-one/')
  ) return formPathForTrack('coaching')
  if (path.startsWith('/consulting') || path.startsWith('/developers/sales-consulting')) {
    return formPathForTrack('consulting')
  }
  if (
    path.startsWith('/realty')
    || path.startsWith('/developers/sales-mandate')
    || path.startsWith('/project')
    || path.startsWith('/project-hyderabad')
    || path.startsWith('/investmentadvisory')
    || path.startsWith('/developers/investment-advisory')
  ) return formPathForTrack('realty')
  return '/form'
}

/** Where the form Back control should return — prefer the page that linked here. */
export function formReturnPath(track, from) {
  const origin = typeof from === 'string' ? from : ''
  if (origin && !/\/form\/?$/.test(origin) && !origin.includes('/form/')) return origin
  if (track === 'coaching') return '/developers/sales-training'
  if (track === 'consulting') return '/developers/sales-consulting'
  if (track === 'realty') return '/developers/sales-mandate'
  return '/'
}

/** Interest value the careers page presets — the branch into `/applications`. */
export const CAREERS_INTEREST = 'Joining Team RW'

/** The booking modal's "I'm interested in" options. Keys here must match LEAD_TYPE below. */
export const INTERESTS = ['Sales Coaching', 'Sales Consulting', 'Sales Mandates', CAREERS_INTEREST, 'Something else']

// POST /leads only requires name, email, type and phoneNumber; the rest is optional.

/** Form interest values mapped to the API's narrower `type` set; unmapped values fall back to `contact`.
    Page presets (`interest="Coaching"` etc.) are listed too so older call sites keep their type. */
const LEAD_TYPE = {
  'Sales Coaching': 'coaching',
  'Coaching': 'coaching',
  'Sales Consulting': 'contact',
  'Consulting': 'contact',
  'Brand Consulting': 'contact',
  // A mandate enquiry is a developer lead, not a buyer's interest in a listing — `project` is for the latter.
  'Sales Mandates': 'contact',
  'RW Realty mandate': 'contact',
  'Looking for a home': 'project',
  'Investment Advisory': 'project',
  [CAREERS_INTEREST]: 'contact',
  'Something else': 'contact',
  'Brokerage form': 'contact',
  'Template form': 'contact',
  'Content Library': 'contact',
}
const DEFAULT_LEAD_TYPE = 'contact'

/** Normalize any phone input to the bare 10 digits the API wants (keeps the last 10 if longer). */
export function toPhoneDigits(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '')
  return digits.length > 10 ? digits.slice(-10) : digits
}

/** The API's rule, stated once so the form and the submit path agree. */
export const isValidPhone = (raw) => toPhoneDigits(raw).length === 10

/** One line the CRM notes can carry even where structured fields aren't read. */
export function guidanceSummary(g) {
  if (!g) return ''
  const parts = [
    g.who && `Visitor: ${labelFor('who', g.who)}`,
    g.challenge && `Challenge: ${labelFor('challenge', g.challenge, g.who)}`,
    g.challengeNote && `In their words: ${String(g.challengeNote).trim()}`,
    g.goal && `Wants: ${labelFor('goal', g.goal)}`,
    g.recommended && `Recommended: ${g.recommended}`,
  ].filter(Boolean)
  return parts.join(' · ')
}

// Which site page a lead came from, read from the route at submit time (the
// visitor is still on that page while the modal is open). Becomes the CRM Source
// so the team sees e.g. "RW Realty Page" with no internal jargon.
const PAGE_AREAS = [
  [/^\/coaching/, 'Coaching'],
  [/^\/luxurysales/, 'Coaching'],
  [/^\/luxurysales/, 'Coaching'],
  [/^\/highticketsales/, 'Coaching'],
  [/^\/one-to-one/, 'Coaching'],
  [/^\/brandconsultingchecklist/, 'Brand Checklist'],
  [/^\/brandingconsultingchecklist/, 'Brand Checklist'],
  [/^\/brandconsulting/, 'Brand Consulting'],
  [/^\/brandingconsulting/, 'Brand Consulting'],
  [/^\/socialmedia/, 'Social Media'],
  [/^\/social-media/, 'Social Media'],
  [/^\/socialmediamanagement/, 'Social Media'],
  [/^\/consulting/, 'Consulting'],
  [/^\/(realty|projects)/, 'Realty'],
  [/^\/investmentadvisory/, 'Investment Advisory'],
  [/^\/project-hyderabad/, 'Investment Advisory'],
  [/^\/hiring/, 'Careers'],
  [/^\/careers/, 'Careers'],
  [/^\/channelpartner/, 'Partner'],
  [/^\/partner/, 'Partner'],
  [/^\/templates/, 'Templates'],
  [/^\/content-library/, 'Content Library'],
  [/^\/gallery/, 'Gallery'],
  [/^\/contact/, 'Contact'],
  [/^\/about/, 'About'],
  [/^\/realty\/portfolio/, 'About'],
  [/^\/assessment/, 'Assessment'],
]
export function pageSourceLabel() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/'
  const hit = PAGE_AREAS.find(([re]) => re.test(path))
  return `RW ${hit ? hit[1] : 'Home'} Page`
}

function toLead(form) {
  const notes = []
  if (form.interest) notes.push(`Interested in: ${form.interest}`)
  if (form.company?.trim()) notes.push(`Company: ${form.company.trim()}`)
  if (form.role) notes.push(`Role: ${form.role}`)
  const summary = guidanceSummary(form.guidance)
  if (summary) notes.push(summary)
  if (form.message?.trim()) notes.push(form.message.trim())

  const g = form.guidance || {}
  const source = form.source || (g.who ? 'guided_finder' : (typeof window !== 'undefined' && /^\/assessment/.test(window.location.pathname) ? 'assessment' : 'site_cta'))
  // Content Library = nurture track; assessment stays assessment; everything else is a sales enquiry.
  const intent = form.intent
    || (source === 'content_library' ? 'nurture' : null)
    || (source === 'assessment' ? 'assessment' : null)
    || 'enquiry'

  return {
    type: LEAD_TYPE[form.interest] || DEFAULT_LEAD_TYPE,
    name: form.name?.trim(),
    email: form.email?.trim(),
    phoneNumber: toPhoneDigits(form.phone),
    message: notes.join('\n'),
    // Structured copies of the same facts, for filtering in admin/CRM. All optional server-side.
    source,
    intent,
    // Branded page name for the CRM Source, e.g. "RW Realty Page".
    pageSource: pageSourceLabel(),
    pageSource: form.pageSource || pageSourceLabel(),
    ...(form.company?.trim() && { company: form.company.trim() }),
    ...(form.projectName?.trim() && { projectName: form.projectName.trim() }),
    ...(g.who && { visitorType: g.who }),
    ...(g.challenge && { challenge: Array.isArray(g.challenge) ? g.challenge.join(',') : g.challenge }),
    ...(g.challengeNote?.trim() && { challengeNote: g.challengeNote.trim() }),
    ...(g.goal && { goal: g.goal }),
    ...((form.recommendedService || g.recommendedKey) && {
      recommendedService: form.recommendedService || g.recommendedKey,
    }),
    // Honeypot: real visitors never see this field; bots fill it and the server drops the request.
    ...(form.website && { website: form.website }),
  }
}

/** Submit the booking modal. Resolves with the API body (`{ message, repeat? }`). */
export async function submitBooking(form) {
  if (form.interest === CAREERS_INTEREST) {
    return submitApplication(form)
  }
  const result = await submitLead(toLead(form))
  return result ?? { ok: true }
}

// Careers application: multipart with résumé, different fields than /leads.
async function submitApplication(form) {
  const fd = new FormData()
  fd.append('jobTitle', form.role?.trim() || form.interest || 'General application')
  fd.append('name', form.name?.trim() || '')
  fd.append('email', form.email?.trim() || '')
  fd.append('number', toPhoneDigits(form.phone))
  fd.append('coverLetter', form.message?.trim() || 'Resume attached.')
  if (form.jobId) fd.append('jobId', form.jobId)
  const experienceRaw = form.experience === 'Other' ? form.experienceCustom : form.experience
  const experience = String(experienceRaw || '').trim()
  if (experience) {
    let experienceLabel = experience
    if (/^\d{1,2}$/.test(experience)) {
      const n = Number(experience)
      experienceLabel = n === 0 ? 'Fresher (0 years)' : n === 1 ? '1 year' : `${n} years`
    }
    fd.append('experience', experienceLabel)
  }
  ;['currentCtc', 'expectedCtc', 'currentLocation', 'noticePeriod', 'relocation', 'workMode', 'applicationSource', 'referredBy', 'applicationSourceOther', 'ref1Name', 'ref1Number', 'ref1Relationship', 'ref2Name', 'ref2Number', 'ref2Relationship',
    // Character/mindset short answers + raw HEXACO answers (careers apply page).
    // Trait scores are computed on the server from hexacoAnswers, not sent here.
    'qImpact', 'qDuties', 'qMotivation', 'qIntegrity', 'qSetback', 'qLoyalty', 'qFlexibility',
    'hexacoAnswers',
  ].forEach((field) => {
    if (form[field] != null && String(form[field]).trim()) fd.append(field, String(form[field]).trim())
  })
  fd.append('privacyConsent', form.privacyConsent ? 'true' : 'false')
  fd.append('socialMediaSavvy', form.socialMediaSavvy ? 'true' : 'false')
  const aiTools = [
    ...(Array.isArray(form.aiTools) ? form.aiTools : []),
    form.aiToolsOther,
  ].map((item) => String(item || '').trim()).filter((item) => item && item !== 'Other')
  if (aiTools.length) fd.append('aiTools', JSON.stringify([...new Set(aiTools)]))
  if (form.linkedinUrl?.trim()) fd.append('linkedinUrl', form.linkedinUrl.trim())
  if (form.portfolioUrl?.trim()) fd.append('portfolioUrl', form.portfolioUrl.trim())
  if (form.resume) fd.append('resume', form.resume)

  return (await createApplication(fd)) ?? { ok: true }
}

/** Start Assessment gate: save the person, then the page opens KRISAH. */
export function submitAssessmentStart({ name, email, phone, website, location }) {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
  const utm = params
    ? ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
      .map((key) => params.get(key) && `${key}=${params.get(key)}`)
      .filter(Boolean)
      .join(' ')
    : ''
  return submitLead({
    type: 'coaching',
    name: String(name || '').trim(),
    email: String(email || '').trim(),
    phoneNumber: toPhoneDigits(phone),
    source: 'assessment',
    pageSource: pageSourceLabel(),
    recommendedService: 'coaching',
    message: [
      'Started KRISAH from the assessment page',
      location && `Button: ${location}`,
      utm && `UTM: ${utm}`,
    ].filter(Boolean).join('\n'),
    ...(website ? { website } : {}),
  })
}
