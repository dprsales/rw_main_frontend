/**
 * Happening Hyderabad public brief: qualify + story only.
 * Logos, bios, shoot details and rights are collected after the team accepts.
 */

import { isValidPhone } from './booking'

export const HH_BRIEF_STEPS = [
  { id: 'who', label: 'Who' },
  { id: 'feature', label: 'Feature' },
  { id: 'story', label: 'Story' },
]

export const HH_FEATURE_TYPES = [
  'Brand feature',
  'Founder / director feature',
  'Launch feature',
  'Event coverage',
  'Interview',
]

const FOUNDER_TYPE = 'Founder / director feature'

const trim = (v) => String(v || '').trim()

export function wantsFounderFeature(form) {
  return (form.featureTypes || []).includes(FOUNDER_TYPE)
}

export const emptyHappeningHyderabadBrief = () => ({
  brandName: '',
  contactPerson: '',
  phone: '+91 ',
  email: '',
  websiteUrl: '',
  linkedIn: '',

  whyFeature: '',
  featureTypes: [],
  featureTypesOther: '',
  tagOnPost: '',
  directorName: '',
  directorDesignation: '',

  aboutBrand: '',
  preferredTimeline: '',
  additionalNotes: '',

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
    if (!trim(form.websiteUrl) && !trim(form.linkedIn)) {
      push('websiteUrl', 'Add a website or LinkedIn link.')
    }
  }

  if (stepIndex === 1) {
    if (!trim(form.whyFeature)) push('whyFeature', 'Tell us why you want to be featured.')
    if (!form.featureTypes?.length && !trim(form.featureTypesOther)) {
      push('featureTypes', 'Pick at least one feature type.')
    }
    if (wantsFounderFeature(form)) {
      if (!trim(form.directorName)) push('directorName', 'Enter the person to feature.')
      if (!trim(form.directorDesignation)) push('directorDesignation', 'Enter their designation.')
    }
  }

  if (stepIndex === 2) {
    if (!trim(form.aboutBrand)) push('aboutBrand', 'Add a short line about the brand.')
  }

  return rows
}

/** Map feature type chips to API promoteGoal enum (legacy top-level field). */
const FEATURE_TO_PROMOTE_GOAL = {
  'Brand feature': 'Brand awareness',
  'Founder / director feature': 'Business visibility',
  'Launch feature': 'Launch / event promotion',
  'Event coverage': 'Event',
  Interview: 'Brand awareness',
}

export function promoteGoalFromBrief(form) {
  const type = form.featureTypes?.[0]
  if (type && FEATURE_TO_PROMOTE_GOAL[type]) return FEATURE_TO_PROMOTE_GOAL[type]
  if (trim(form.featureTypesOther)) return 'Other'
  return 'Other'
}

/** Nested brief for API (excludes honeypot and consent flags). */
export function buildHappeningHyderabadBriefPayload(form) {
  const founder = wantsFounderFeature(form)

  return {
    brandDetails: {
      brandName: trim(form.brandName),
      contactPerson: trim(form.contactPerson),
      email: trim(form.email),
      phone: form.phone,
      linkedIn: trim(form.linkedIn),
      websiteUrl: trim(form.websiteUrl),
    },
    about: {
      aboutBrand: trim(form.aboutBrand),
    },
    feature: {
      whyFeature: trim(form.whyFeature),
      featureTypes: form.featureTypes || [],
      featureTypesOther: trim(form.featureTypesOther),
      tagOnPost: trim(form.tagOnPost),
      appearLinkedIn: true,
    },
    director: {
      includeDirector: founder,
      directorName: founder ? trim(form.directorName) : '',
      directorDesignation: founder ? trim(form.directorDesignation) : '',
      tagOnPost: trim(form.tagOnPost),
    },
    timeline: {
      preferredTimeline: trim(form.preferredTimeline),
    },
    additional: {
      additionalNotes: trim(form.additionalNotes),
    },
  }
}
