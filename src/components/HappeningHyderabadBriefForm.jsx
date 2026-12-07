import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BriefStepper from './BriefStepper'
import CtaButton from './CtaButton'
import { getErrorMessage, submitHappeningHyderabadEnquiry } from '../data/api'
import { isValidPhone, toPhoneDigits } from '../data/booking'
import {
  HH_BRIEF_STEPS,
  HH_FEATURE_TYPES,
  buildHappeningHyderabadBriefPayload,
  emptyHappeningHyderabadBrief,
  missingForBriefStep,
  promoteGoalFromBrief,
  wantsFounderFeature,
} from '../data/happening-hyderabad-brief'
import { HH_FORM, HH_WHATSAPP } from '../data/happening-hyderabad-content'

const STEP_LAST = HH_BRIEF_STEPS.length - 1

function FieldError({ id, errors }) {
  const row = errors.find((item) => item.id === id)
  if (!row) return null
  return (
    <span className="rw-hh-field-error" role="alert">
      {row.message}
    </span>
  )
}

function ChipGroup({ id, label, options, value, onChange, otherKey, otherValue, onOther, errors }) {
  const toggle = (opt) => {
    const next = value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt]
    onChange(next)
  }

  return (
    <fieldset className="rw-hh-brief-fieldset" id={id}>
      <legend>{label}</legend>
      <div className="rw-hh-chips">
        {options.map((opt) => {
          const on = value.includes(opt)
          return (
            <button
              key={opt}
              type="button"
              className={`rw-hh-chip${on ? ' is-on' : ''}`}
              aria-pressed={on}
              onClick={() => toggle(opt)}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {otherKey ? (
        <label className="rw-contact-field rw-hh-brief-other">
          <span>Other</span>
          <input value={otherValue} onChange={(e) => onOther(e.target.value)} placeholder="Optional" />
        </label>
      ) : null}
      <FieldError id={id} errors={errors} />
    </fieldset>
  )
}

export default function HappeningHyderabadBriefForm({ utm = {} }) {
  const panelRef = useRef(null)
  const [form, setForm] = useState(emptyHappeningHyderabadBrief)
  const [step, setStep] = useState(0)
  const [reached, setReached] = useState(0)
  const [fieldErrors, setFieldErrors] = useState([])
  const [status, setStatus] = useState('idle')
  const [submitError, setSubmitError] = useState('')

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((cur) => ({ ...cur, [key]: value }))
    setFieldErrors((rows) => rows.filter((row) => row.id !== key))
    if (submitError) setSubmitError('')
  }

  const setValue = (key, value) => {
    setForm((cur) => ({ ...cur, [key]: value }))
    setFieldErrors((rows) => rows.filter((row) => row.id !== key))
  }

  const scrollPanel = () => {
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const moveToStep = (next) => {
    setStep(next)
    setReached((r) => Math.max(r, next))
  }

  const goNext = () => {
    if (step >= STEP_LAST) return
    const missing = missingForBriefStep(step, form)
    if (missing.length) {
      setFieldErrors(missing)
      return
    }
    setFieldErrors([])
    moveToStep(step + 1)
    scrollPanel()
  }

  const goBack = () => {
    if (step <= 0) return
    setFieldErrors([])
    moveToStep(step - 1)
    scrollPanel()
  }

  const goToStep = (next) => {
    if (next > reached) return
    if (next > step) {
      for (let i = step; i < next; i += 1) {
        const missing = missingForBriefStep(i, form)
        if (missing.length) {
          moveToStep(i)
          setFieldErrors(missing)
          return
        }
      }
    }
    setFieldErrors([])
    moveToStep(next)
    scrollPanel()
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    const missing = []
    for (let i = 0; i <= STEP_LAST; i += 1) missing.push(...missingForBriefStep(i, form))
    if (!form.privacyConsent) {
      missing.push({ id: 'privacyConsent', message: 'Please agree to the Privacy Policy to continue.' })
    }
    if (!isValidPhone(form.phone)) {
      missing.push({ id: 'phone', message: 'Enter a valid 10-digit phone number.' })
    }
    if (missing.length) {
      setFieldErrors(missing)
      const first = missing[0]
      if (first.id === 'privacyConsent') moveToStep(STEP_LAST)
      else if (['brandName', 'contactPerson', 'email', 'phone', 'websiteUrl'].includes(first.id)) moveToStep(0)
      else if (['whyFeature', 'featureTypes', 'directorName', 'directorDesignation'].includes(first.id)) moveToStep(1)
      else moveToStep(2)
      return
    }

    setStatus('sending')
    setSubmitError('')
    const brief = buildHappeningHyderabadBriefPayload(form)

    try {
      await submitHappeningHyderabadEnquiry({
        name: form.contactPerson.trim(),
        businessName: form.brandName.trim(),
        phoneNumber: toPhoneDigits(form.phone),
        email: form.email.trim(),
        promoteGoal: promoteGoalFromBrief(form),
        preferredMonth: form.preferredTimeline.trim(),
        message: form.additionalNotes.trim() || form.whyFeature.trim(),
        brief,
        source: 'happeninghyderabad',
        utmSource: utm.utm_source || '',
        utmMedium: utm.utm_medium || '',
        utmCampaign: utm.utm_campaign || '',
        utmContent: utm.utm_content || '',
        privacyConsent: true,
        website: form.website,
      })
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead')
      setStatus('sent')
      setForm(emptyHappeningHyderabadBrief())
      setStep(0)
      setReached(0)
    } catch (err) {
      setSubmitError(getErrorMessage(err))
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rw-contact-form is-done">
        <p className="rw-contact-form-thanks">{HH_FORM.thanks}</p>
        <p className="rw-hh-form-note">
          We will reply with a clear next step. If we go ahead, we will send a short checklist for logos, bios and production details.
        </p>
        <CtaButton href={HH_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ marginTop: 18 }}>
          {HH_FORM.whatsappLabel}
        </CtaButton>
      </div>
    )
  }

  const errors = fieldErrors
  const showFounder = wantsFounderFeature(form)

  return (
    <form className="rw-hh-brief-form is-stepper" onSubmit={onSubmit} noValidate ref={panelRef}>
      <BriefStepper
        steps={HH_BRIEF_STEPS}
        current={step}
        reached={reached}
        onJump={goToStep}
        ariaLabel="Happening Hyderabad brief steps"
      />

      {step === 0 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">1. Who you are</h3>
          <div className="rw-hh-brief-grid">
            <label className="rw-contact-field">
              <span>Brand name *</span>
              <input value={form.brandName} onChange={set('brandName')} autoComplete="organization" />
              <FieldError id="brandName" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Contact person *</span>
              <input value={form.contactPerson} onChange={set('contactPerson')} autoComplete="name" />
              <FieldError id="contactPerson" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Phone *</span>
              <input type="tel" inputMode="numeric" value={form.phone} onChange={set('phone')} placeholder="+91" />
              <FieldError id="phone" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Work email *</span>
              <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              <FieldError id="email" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Website</span>
              <input value={form.websiteUrl} onChange={set('websiteUrl')} placeholder="https://" />
              <FieldError id="websiteUrl" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>LinkedIn</span>
              <input value={form.linkedIn} onChange={set('linkedIn')} placeholder="Company or profile URL" />
            </label>
          </div>
          <p className="rw-hh-brief-hint">Add a website or LinkedIn so we can look you up.</p>
        </div>
      )}

      {step === 1 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">2. What to feature</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Why feature this on Happening Hyderabad? *</span>
              <textarea
                rows={3}
                value={form.whyFeature}
                onChange={set('whyFeature')}
                placeholder="One short reason is enough"
              />
              <FieldError id="whyFeature" errors={errors} />
            </label>
            <ChipGroup
              id="featureTypes"
              label="Feature type *"
              options={HH_FEATURE_TYPES}
              value={form.featureTypes}
              onChange={(v) => setValue('featureTypes', v)}
              otherKey="featureTypesOther"
              otherValue={form.featureTypesOther}
              onOther={(v) => setValue('featureTypesOther', v)}
              errors={errors}
            />
            <label className="rw-contact-field">
              <span>Whom to tag on the post</span>
              <input
                value={form.tagOnPost}
                onChange={set('tagOnPost')}
                placeholder="LinkedIn names or @handles"
              />
            </label>
            {showFounder ? (
              <>
                <label className="rw-contact-field">
                  <span>Person to feature *</span>
                  <input value={form.directorName} onChange={set('directorName')} />
                  <FieldError id="directorName" errors={errors} />
                </label>
                <label className="rw-contact-field">
                  <span>Designation *</span>
                  <input value={form.directorDesignation} onChange={set('directorDesignation')} />
                  <FieldError id="directorDesignation" errors={errors} />
                </label>
              </>
            ) : null}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">3. Story and timing</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Short about the brand *</span>
              <textarea
                rows={3}
                value={form.aboutBrand}
                onChange={set('aboutBrand')}
                placeholder="A few lines for the story"
              />
              <FieldError id="aboutBrand" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Preferred month (optional)</span>
              <input
                value={form.preferredTimeline}
                onChange={set('preferredTimeline')}
                placeholder="e.g. February 2026"
              />
            </label>
            <label className="rw-contact-field">
              <span>Additional notes</span>
              <textarea rows={3} value={form.additionalNotes} onChange={set('additionalNotes')} />
            </label>
            <label className="rw-contact-hp" aria-hidden="true">
              Website
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
            </label>
            <label className="rw-contact-consent" htmlFor="hh-privacy-brief">
              <input
                id="hh-privacy-brief"
                type="checkbox"
                checked={form.privacyConsent}
                onChange={set('privacyConsent')}
              />
              <span>
                I agree to the{' '}
                <Link to="/privacy-policy" target="_blank" rel="noreferrer">
                  Privacy Policy
                </Link>{' '}
                and to Team RW contacting me about this feature.
              </span>
            </label>
            <FieldError id="privacyConsent" errors={errors} />
          </div>
        </div>
      )}

      {submitError ? <p className="rw-contact-form-error">{submitError}</p> : null}

      <div className="rw-hh-brief-foot">
        {step > 0 ? (
          <button type="button" className="rw-hh-nav-btn is-back" onClick={goBack}>
            Back
          </button>
        ) : (
          <span />
        )}
        {step < STEP_LAST ? (
          <button type="button" className="rw-hh-nav-btn is-next" onClick={goNext}>
            Continue
          </button>
        ) : (
          <CtaButton type="submit" disabled={status === 'sending'} style={{ width: '100%' }}>
            {status === 'sending' ? HH_FORM.sending : HH_FORM.send}
          </CtaButton>
        )}
      </div>
    </form>
  )
}
