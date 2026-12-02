/**
 * Happening Hyderabad requirement gathering form (CapSight pack structure).
 * One step visible at a time via BriefStepper.
 */

import { isValidPhone } from './booking'

export const HH_BRIEF_STEPS = [
  { id: 'brand', label: 'Brand' },
  { id: 'about', label: 'About' },
  { id: 'feature', label: 'Feature' },
  { id: 'director', label: 'Director' },
  { id: 'comms', label: 'Comms' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'review', label: 'Review' },
]

export const HH_FEATURE_TYPES = [
  'Brand feature',
  'Founder / director feature',
  'Launch feature',
  'Event coverage',
  'Interview',
]

export const HH_FEATURE_PURPOSE = [
  'Brand awareness',
  'Business visibility',
  'Launch / event promotion',
  'Lead or demo enquiries',
]

export const HH_BRAND_TONES = ['Corporate', 'Premium', 'Casual', 'Professional']

export const HH_ATTACH_OPTIONS = [
  'Brand photos / videos',
  'Company profile or brochure',
  'Logo pack and brand kit',
  'Director photographs',
  'Sales or product deck',
  'Legal or disclaimer lines',
  'Product screens or demo recording (cleared for public)',
]

export const HH_FOUNDER_GOALS = [
  'Introduce the brand clearly to Hyderabad business readers',
  'Build the founder or director profile',
  'Follow through on a recent Hyderabad launch moment',
  'Help the right buyers understand the product',
  'Start conversations, demos or serious enquiries',
]

export const HH_PRODUCTION_ROUTES = [
  'On-camera in Bengaluru',
  'On-camera in Hyderabad',
  'Remote',
  'Screen-led',
  'A mix',
  'Not sure',
]

export const HH_YES_NO_LATER = ['Yes', 'No', 'To follow', 'Discuss later']

const trim = (v) => String(v || '').trim()

export const emptyHappeningHyderabadBrief = () => ({
  brandName: '',
  legalEntityName: '',
  industry: '',
  contactPerson: '',
  designation: '',
  phone: '+91 ',
  email: '',
  approvalsContact: '',
  linkedIn: '',
  socialHandles: '',
  websiteUrl: '',
  businessLocation: '',

  aboutBrand: '',
  productsServices: '',
  uniqueValue: '',
  audienceFirst: '',
  primaryOffer: '',

  whyFeature: '',
  featureTypes: [],
  featureTypesOther: '',
  featurePurpose: [],
  featurePurposeOther: '',
  scopeConfirm: '',
  scopeDifferent: '',
  appearLinkedIn: true,
  appearOther: '',

  includeDirector: false,
  directorName: '',
  directorDesignation: '',
  directorBio: '',
  directorIntro: '',
  directorAchievements: '',
  directorQuotes: '',
  directorPhotos: '',
  directorTopics: '',
  directorVoice: '',
  directorAvailability: '',
  tagOnPost: '',

  tone: '',
  toneOther: '',
  wordsUse: '',
  wordsAvoid: '',
  ctaUrl: '',
  approvalProcess: '',
  brandKitAttached: '',

  keyMessage: '',
  upcomingLaunch: '',
  assetsAttach: [],
  landingUrl: '',

  preferredTimeline: '',
  programme75Days: '',
  timelineNotes: '',
  interviewAvailability: '',

  additionalNotes: '',
  productionRoute: '',
  productionVendors: '',
  filmLocations: '',
  languagesRights: '',
  paidAmplify: '',
  collateralNotes: '',

  founderGoals: [],
  founderGoalsOther: '',
  successInOwnWords: '',

  website: '',
  privacyConsent: false,
})

export function missingForBriefStep(stepIndex, form) {
  const rows = []
  const push = (id, message) => rows.push({ id, message })

  if (stepIndex === 0) {
    if (!trim(form.brandName)) push('brandName', 'Enter brand name.')
    if (!trim(form.contactPerson)) push('contactPerson', 'Enter contact person name.')
    if (!trim(form.email)) push('email', 'Enter work email.')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trim(form.email))) {
      push('email', 'Enter a valid email address.')
    }
    if (!isValidPhone(form.phone)) push('phone', 'Enter a valid 10-digit phone number.')
  }

  if (stepIndex === 1) {
    if (!trim(form.aboutBrand)) push('aboutBrand', 'Tell us about your brand.')
    if (!trim(form.productsServices)) push('productsServices', 'Describe products or services.')
  }

  if (stepIndex === 2) {
    if (!trim(form.whyFeature)) push('whyFeature', 'Tell us why you want to be featured.')
    if (!form.featureTypes?.length && !trim(form.featureTypesOther)) {
      push('featureTypes', 'Pick at least one feature type.')
    }
    if (!form.featurePurpose?.length && !trim(form.featurePurposeOther)) {
      push('featurePurpose', 'Pick at least one purpose.')
    }
    if (!form.scopeConfirm) push('scopeConfirm', 'Confirm or amend the programme scope.')
    if (form.scopeConfirm === 'different' && !trim(form.scopeDifferent)) {
      push('scopeDifferent', 'Describe the mix you prefer.')
    }
  }

  if (stepIndex === 3 && form.includeDirector) {
    if (!trim(form.directorName)) push('directorName', 'Enter the person to feature.')
    if (!trim(form.directorDesignation)) push('directorDesignation', 'Enter designation and on-screen company name.')
  }

  if (stepIndex === 4) {
    if (!form.tone && !trim(form.toneOther)) push('tone', 'Choose a tone or add Other.')
  }

  return rows
}

export function promoteGoalFromBrief(form) {
  if (form.featurePurpose?.length) return form.featurePurpose[0]
  if (trim(form.featurePurposeOther)) return `Other: ${trim(form.featurePurposeOther).slice(0, 80)}`
  return 'Other'
}

/** Nested brief for API (excludes honeypot and consent flags). */
export function buildHappeningHyderabadBriefPayload(form) {
  const {
    website,
    privacyConsent,
    phone,
    email,
    contactPerson,
    brandName,
    preferredTimeline,
    additionalNotes,
    ...rest
  } = form

  return {
    brandDetails: {
      brandName: trim(brandName),
      legalEntityName: trim(rest.legalEntityName),
      industry: trim(rest.industry),
      contactPerson: trim(contactPerson),
      designation: trim(rest.designation),
      email: trim(email),
      phone,
      approvalsContact: trim(rest.approvalsContact),
      linkedIn: trim(rest.linkedIn),
      socialHandles: trim(rest.socialHandles),
      websiteUrl: trim(rest.websiteUrl),
      businessLocation: trim(rest.businessLocation),
    },
    about: {
      aboutBrand: trim(rest.aboutBrand),
      productsServices: trim(rest.productsServices),
      uniqueValue: trim(rest.uniqueValue),
      audienceFirst: trim(rest.audienceFirst),
      primaryOffer: trim(rest.primaryOffer),
    },
    feature: {
      whyFeature: trim(rest.whyFeature),
      featureTypes: rest.featureTypes || [],
      featureTypesOther: trim(rest.featureTypesOther),
      featurePurpose: rest.featurePurpose || [],
      featurePurposeOther: trim(rest.featurePurposeOther),
      scopeConfirm: rest.scopeConfirm,
      scopeDifferent: trim(rest.scopeDifferent),
      appearLinkedIn: !!rest.appearLinkedIn,
      appearOther: trim(rest.appearOther),
    },
    director: {
      includeDirector: !!rest.includeDirector,
      directorName: trim(rest.directorName),
      directorDesignation: trim(rest.directorDesignation),
      directorBio: trim(rest.directorBio),
      directorIntro: trim(rest.directorIntro),
      directorAchievements: trim(rest.directorAchievements),
      directorQuotes: trim(rest.directorQuotes),
      directorPhotos: rest.directorPhotos,
      directorTopics: trim(rest.directorTopics),
      directorVoice: rest.directorVoice,
      directorAvailability: trim(rest.directorAvailability),
      tagOnPost: trim(rest.tagOnPost),
    },
    communication: {
      tone: rest.tone,
      toneOther: trim(rest.toneOther),
      wordsUse: trim(rest.wordsUse),
      wordsAvoid: trim(rest.wordsAvoid),
      ctaUrl: trim(rest.ctaUrl),
      approvalProcess: trim(rest.approvalProcess),
      brandKitAttached: rest.brandKitAttached,
    },
    keyInputs: {
      keyMessage: trim(rest.keyMessage),
      upcomingLaunch: trim(rest.upcomingLaunch),
      assetsAttach: rest.assetsAttach || [],
      landingUrl: trim(rest.landingUrl),
    },
    timeline: {
      preferredTimeline: trim(preferredTimeline),
      programme75Days: rest.programme75Days,
      timelineNotes: trim(rest.timelineNotes),
      interviewAvailability: trim(rest.interviewAvailability),
    },
    additional: {
      additionalNotes: trim(additionalNotes),
      productionRoute: rest.productionRoute,
      productionVendors: trim(rest.productionVendors),
      filmLocations: trim(rest.filmLocations),
      languagesRights: trim(rest.languagesRights),
      paidAmplify: rest.paidAmplify,
      collateralNotes: trim(rest.collateralNotes),
      founderGoals: rest.founderGoals || [],
      founderGoalsOther: trim(rest.founderGoalsOther),
      successInOwnWords: trim(rest.successInOwnWords),
    },
  }
}