import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BriefStepper from './BriefStepper'
import CtaButton from './CtaButton'
import { getErrorMessage, submitHappeningHyderabadEnquiry } from '../data/api'
import { isValidPhone, toPhoneDigits } from '../data/booking'
import {
  HH_ATTACH_OPTIONS,
  HH_BRIEF_STEPS,
  HH_BRAND_TONES,
  HH_FEATURE_PURPOSE,
  HH_FEATURE_TYPES,
  HH_FOUNDER_GOALS,
  HH_PRODUCTION_ROUTES,
  HH_YES_NO_LATER,
  buildHappeningHyderabadBriefPayload,
  emptyHappeningHyderabadBrief,
  missingForBriefStep,
  promoteGoalFromBrief,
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

function SegChoice({ id, label, options, value, onChange, errors }) {
  return (
    <fieldset className="rw-hh-brief-fieldset" id={id}>
      <legend>{label}</legend>
      <div className="rw-hh-seg">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`rw-hh-seg-btn${value === opt ? ' is-on' : ''}`}
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <FieldError id={id} errors={errors} />
    </fieldset>
  )
}

function ReviewRow({ label, value, onEdit }) {
  const display = Array.isArray(value) ? (value.length ? value.join(', ') : '—') : value || '—'
  return (
    <li>
      <button type="button" className="rw-hh-review-link" onClick={onEdit}>
        <span>{label}</span>
        <span className="rw-hh-review-val">{display}</span>
      </button>
    </li>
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
    const missing = [...missingForBriefStep(0, form)]
    for (let i = 1; i < STEP_LAST; i += 1) missing.push(...missingForBriefStep(i, form))
    if (!form.privacyConsent) {
      missing.push({ id: 'privacyConsent', message: 'Please agree to the Privacy Policy to continue.' })
    }
    if (!isValidPhone(form.phone)) {
      missing.push({ id: 'phone', message: 'Enter a valid 10-digit phone number.' })
    }
    if (missing.length) {
      setFieldErrors(missing)
      const first = missing[0]
      if (first.id === 'privacyConsent' || first.id === 'brandName' || first.id === 'contactPerson') {
        moveToStep(first.id === 'privacyConsent' ? STEP_LAST : 0)
      }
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
          We will review your requirement pack and come back on email. Share any large assets by reply to our message.
        </p>
        <CtaButton href={HH_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ marginTop: 18 }}>
          {HH_FORM.whatsappLabel}
        </CtaButton>
      </div>
    )
  }

  const errors = fieldErrors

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
          <h3 className="rw-hh-brief-step-title">1. Brand details</h3>
          <div className="rw-hh-brief-grid">
            <label className="rw-contact-field">
              <span>Brand name *</span>
              <input value={form.brandName} onChange={set('brandName')} autoComplete="organization" />
              <FieldError id="brandName" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Legal entity (if different)</span>
              <input value={form.legalEntityName} onChange={set('legalEntityName')} />
            </label>
            <label className="rw-contact-field">
              <span>Industry / sector</span>
              <input value={form.industry} onChange={set('industry')} />
            </label>
            <label className="rw-contact-field">
              <span>Contact person *</span>
              <input value={form.contactPerson} onChange={set('contactPerson')} autoComplete="name" />
              <FieldError id="contactPerson" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Designation</span>
              <input value={form.designation} onChange={set('designation')} />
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
              <span>Approvals contact (if different)</span>
              <input value={form.approvalsContact} onChange={set('approvalsContact')} />
            </label>
            <label className="rw-contact-field">
              <span>LinkedIn profile / page</span>
              <input value={form.linkedIn} onChange={set('linkedIn')} placeholder="https://linkedin.com/company/…" />
            </label>
            <label className="rw-contact-field">
              <span>Other social handles</span>
              <input value={form.socialHandles} onChange={set('socialHandles')} />
            </label>
            <label className="rw-contact-field">
              <span>Website</span>
              <input value={form.websiteUrl} onChange={set('websiteUrl')} />
            </label>
            <label className="rw-contact-field rw-contact-field--wide">
              <span>Business location</span>
              <input value={form.businessLocation} onChange={set('businessLocation')} />
            </label>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">2. About the brand</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Briefly tell us about your brand *</span>
              <textarea rows={4} value={form.aboutBrand} onChange={set('aboutBrand')} />
              <FieldError id="aboutBrand" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>Products or services *</span>
              <textarea rows={3} value={form.productsServices} onChange={set('productsServices')} />
              <FieldError id="productsServices" errors={errors} />
            </label>
            <label className="rw-contact-field">
              <span>What makes your brand unique?</span>
              <textarea rows={3} value={form.uniqueValue} onChange={set('uniqueValue')} />
            </label>
            <label className="rw-contact-field">
              <span>Who should this feature speak to first?</span>
              <textarea rows={2} value={form.audienceFirst} onChange={set('audienceFirst')} />
            </label>
            <label className="rw-contact-field">
              <span>Primary offer we should leave people with</span>
              <input value={form.primaryOffer} onChange={set('primaryOffer')} />
            </label>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">3. Feature requirement</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Why would you like to be featured on Happening Hyderabad? *</span>
              <textarea rows={3} value={form.whyFeature} onChange={set('whyFeature')} />
              <FieldError id="whyFeature" errors={errors} />
            </label>
            <ChipGroup
              id="featureTypes"
              label="Feature type (tick all that apply) *"
              options={HH_FEATURE_TYPES}
              value={form.featureTypes}
              onChange={(v) => setValue('featureTypes', v)}
              otherKey="featureTypesOther"
              otherValue={form.featureTypesOther}
              onOther={(v) => setValue('featureTypesOther', v)}
              errors={errors}
            />
            <ChipGroup
              id="featurePurpose"
              label="Purpose of this feature *"
              options={HH_FEATURE_PURPOSE}
              value={form.featurePurpose}
              onChange={(v) => setValue('featurePurpose', v)}
              otherKey="featurePurposeOther"
              otherValue={form.featurePurposeOther}
              onOther={(v) => setValue('featurePurposeOther', v)}
              errors={errors}
            />
            <SegChoice
              id="scopeConfirm"
              label="Working scope: 4 reels and 6 statics over 60–75 days (please confirm) *"
              options={[
                { key: 'confirm', label: 'Confirm' },
                { key: 'different', label: 'Different mix' },
              ].map((o) => o.label)}
              value={form.scopeConfirm === 'confirm' ? 'Confirm' : form.scopeConfirm === 'different' ? 'Different mix' : ''}
              onChange={(v) => setValue('scopeConfirm', v === 'Confirm' ? 'confirm' : 'different')}
              errors={errors}
            />
            {form.scopeConfirm === 'different' ? (
              <label className="rw-contact-field">
                <span>Describe your preferred mix</span>
                <textarea rows={2} value={form.scopeDifferent} onChange={set('scopeDifferent')} />
                <FieldError id="scopeDifferent" errors={errors} />
              </label>
            ) : null}
            <label className="rw-contact-field rw-hh-check-line">
              <input
                type="checkbox"
                checked={form.appearLinkedIn}
                onChange={(e) => setValue('appearLinkedIn', e.target.checked)}
              />
              <span>Happening Hyderabad LinkedIn (default channel)</span>
            </label>
            <label className="rw-contact-field">
              <span>Other Happening Hyderabad channels</span>
              <input value={form.appearOther} onChange={set('appearOther')} placeholder="If any" />
            </label>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">4. Director / founder intake</h3>
          <p className="rw-hh-brief-hint">Complete if a person is to be featured. You can skip this step if not needed.</p>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field rw-hh-check-line">
              <input
                type="checkbox"
                checked={form.includeDirector}
                onChange={(e) => setValue('includeDirector', e.target.checked)}
              />
              <span>Include a director or founder feature</span>
            </label>
            <label className="rw-contact-field">
              <span>Whom to tag on the post</span>
              <input
                value={form.tagOnPost}
                onChange={set('tagOnPost')}
                placeholder="LinkedIn names or @handles to tag"
              />
            </label>
          {form.includeDirector ? (
            <>
              <label className="rw-contact-field">
                <span>Person to feature *</span>
                <input value={form.directorName} onChange={set('directorName')} />
                <FieldError id="directorName" errors={errors} />
              </label>
              <label className="rw-contact-field">
                <span>Designation and on-screen company name *</span>
                <input value={form.directorDesignation} onChange={set('directorDesignation')} />
                <FieldError id="directorDesignation" errors={errors} />
              </label>
              <label className="rw-contact-field">
                <span>Short biography</span>
                <textarea rows={3} value={form.directorBio} onChange={set('directorBio')} placeholder="80–120 words, or note assets to follow" />
              </label>
              <label className="rw-contact-field">
                <span>One-line introduction</span>
                <input value={form.directorIntro} onChange={set('directorIntro')} />
              </label>
              <label className="rw-contact-field">
                <span>Achievements we may publish</span>
                <textarea rows={2} value={form.directorAchievements} onChange={set('directorAchievements')} />
              </label>
              <label className="rw-contact-field">
                <span>Approved quotes</span>
                <textarea rows={2} value={form.directorQuotes} onChange={set('directorQuotes')} />
              </label>
              <SegChoice
                id="directorPhotos"
                label="Photo set"
                options={['Yes', 'No', 'To follow']}
                value={form.directorPhotos}
                onChange={(v) => setValue('directorPhotos', v)}
                errors={errors}
              />
              <label className="rw-contact-field">
                <span>Topics to cover / to avoid</span>
                <textarea rows={2} value={form.directorTopics} onChange={set('directorTopics')} />
              </label>
              <SegChoice
                id="directorVoice"
                label="Voice on reels"
                options={['Own voice', 'Voice artist', 'Not sure']}
                value={form.directorVoice}
                onChange={(v) => setValue('directorVoice', v)}
                errors={errors}
              />
              <label className="rw-contact-field">
                <span>Interview and/or shoot availability</span>
                <textarea rows={2} value={form.directorAvailability} onChange={set('directorAvailability')} />
              </label>
              <ChipGroup
                id="founderGoals"
                label="What success looks like (founder / director goals)"
                options={HH_FOUNDER_GOALS}
                value={form.founderGoals}
                onChange={(v) => setValue('founderGoals', v)}
                otherKey="founderGoalsOther"
                otherValue={form.founderGoalsOther}
                onOther={(v) => setValue('founderGoalsOther', v)}
                errors={errors}
              />
              <label className="rw-contact-field">
                <span>In your own words: what should a reader think, feel, or do?</span>
                <textarea rows={3} value={form.successInOwnWords} onChange={set('successInOwnWords')} />
              </label>
            </>
          ) : null}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">5. Brand communication</h3>
          <motionfields form={form} setValue={setValue} set={set} errors={errors} />
        </div>
      )}

      {step === 5 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">6. Key inputs</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Key message to highlight</span>
              <textarea rows={2} value={form.keyMessage} onChange={set('keyMessage')} />
            </label>
            <label className="rw-contact-field">
              <span>Upcoming launch, event, or announcement</span>
              <input value={form.upcomingLaunch} onChange={set('upcomingLaunch')} />
            </label>
            <ChipGroup
              id="assetsAttach"
              label="What you can share (we will follow up for files)"
              options={HH_ATTACH_OPTIONS}
              value={form.assetsAttach}
              onChange={(v) => setValue('assetsAttach', v)}
              errors={errors}
            />
            <label className="rw-contact-field">
              <span>Landing page or demo-request URL</span>
              <input value={form.landingUrl} onChange={set('landingUrl')} />
            </label>
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">7. Timeline</h3>
          <div className="rw-hh-brief-stack">
            <label className="rw-contact-field">
              <span>Preferred posting / feature timeline</span>
              <input value={form.preferredTimeline} onChange={set('preferredTimeline')} placeholder="e.g. February 2026" />
            </label>
            <SegChoice
              id="programme75Days"
              label="Does a 60–75 day programme from when inputs arrive work for you?"
              options={['Yes', 'No']}
              value={form.programme75Days}
              onChange={(v) => setValue('programme75Days', v)}
              errors={errors}
            />
            <label className="rw-contact-field">
              <span>Blackout dates, embargoes, or fixed announcement days</span>
              <textarea rows={2} value={form.timelineNotes} onChange={set('timelineNotes')} />
            </label>
            <label className="rw-contact-field">
              <span>Availability for interview or shoot, if needed</span>
              <textarea rows={2} value={form.interviewAvailability} onChange={set('interviewAvailability')} />
            </label>
          </div>
        </div>
      )}

      {step === 7 && (
        <div className="rw-hh-brief-panel">
          <h3 className="rw-hh-brief-step-title">Review and submit</h3>
          <p className="rw-hh-brief-hint">Tap a row to edit that step. Production starts after we review this pack.</p>
          <ul className="rw-hh-review-list">
            <ReviewRow label="Brand" value={form.brandName} onEdit={() => goToStep(0)} />
            <ReviewRow label="Contact" value={`${form.contactPerson} · ${form.email}`} onEdit={() => goToStep(0)} />
            <ReviewRow label="About" value={form.aboutBrand.slice(0, 80)} onEdit={() => goToStep(1)} />
            <ReviewRow label="Feature types" value={form.featureTypes} onEdit={() => goToStep(2)} />
            <ReviewRow
              label="Director feature"
              value={form.includeDirector ? form.directorName || 'Yes' : 'Not included'}
              onEdit={() => goToStep(3)}
            />
            <ReviewRow
              label="Tag on post"
              value={form.tagOnPost || 'Not set'}
              onEdit={() => goToStep(3)}
            />
            <ReviewRow label="Tone" value={form.tone || form.toneOther} onEdit={() => goToStep(4)} />
            <ReviewRow label="Timeline" value={form.preferredTimeline} onEdit={() => goToStep(6)} />
          </ul>
          <label className="rw-contact-field rw-contact-field--wide">
            <span>Additional notes</span>
            <textarea rows={3} value={form.additionalNotes} onChange={set('additionalNotes')} />
          </label>
          <SegChoice
            id="productionRoute"
            label="Preferred production route"
            options={HH_PRODUCTION_ROUTES}
            value={form.productionRoute}
            onChange={(v) => setValue('productionRoute', v)}
            errors={errors}
          />
          <label className="rw-contact-field">
            <span>Existing or preferred production vendors</span>
            <input value={form.productionVendors} onChange={set('productionVendors')} />
          </label>
          <label className="rw-contact-field">
            <span>Locations we may film, and any constraints</span>
            <textarea rows={2} value={form.filmLocations} onChange={set('filmLocations')} />
          </label>
          <label className="rw-contact-field">
            <span>Language(s), usage rights beyond organic posts, production contact</span>
            <textarea rows={2} value={form.languagesRights} onChange={set('languagesRights')} />
          </label>
          <SegChoice
            id="paidAmplify"
            label="Interested in paid amplification of approved pieces?"
            options={HH_YES_NO_LATER.filter((x) => ['Yes', 'No', 'Discuss later'].includes(x))}
            value={form.paidAmplify}
            onChange={(v) => setValue('paidAmplify', v)}
            errors={errors}
          />
          <label className="rw-contact-field">
            <span>Collateral to keep in step (brochure, deck, landing page)</span>
            <textarea rows={2} value={form.collateralNotes} onChange={set('collateralNotes')} />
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
              and to Team RW contacting me about this feature programme.
            </span>
          </label>
          <FieldError id="privacyConsent" errors={errors} />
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
            {status === 'sending' ? HH_FORM.sending : 'Submit requirement pack'}
          </CtaButton>
        )}
      </div>
    </form>
  )
}

function motionfields({ form, setValue, set, errors }) {
  return (
    <div className="rw-hh-brief-stack">
      <fieldset className="rw-hh-brief-fieldset" id="tone">
        <legend>Which tone best represents your brand? *</legend>
        <div className="rw-hh-chips">
          {HH_BRAND_TONES.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`rw-hh-chip${form.tone === opt ? ' is-on' : ''}`}
              aria-pressed={form.tone === opt}
              onClick={() => setValue('tone', opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        <label className="rw-contact-field rw-hh-brief-other">
          <span>Other</span>
          <input value={form.toneOther} onChange={set('toneOther')} />
        </label>
        <FieldError id="tone" errors={errors} />
      </fieldset>
      <label className="rw-contact-field">
        <span>Words or claims we should use</span>
        <textarea rows={2} value={form.wordsUse} onChange={set('wordsUse')} />
      </label>
      <label className="rw-contact-field">
        <span>Words, comparisons or claims we must avoid</span>
        <textarea rows={2} value={form.wordsAvoid} onChange={set('wordsAvoid')} />
      </label>
      <label className="rw-contact-field">
        <span>Preferred call to action and destination URL</span>
        <input value={form.ctaUrl} onChange={set('ctaUrl')} />
      </label>
      <label className="rw-contact-field">
        <span>Who approves creative, and revision rounds to plan for</span>
        <textarea rows={2} value={form.approvalProcess} onChange={set('approvalProcess')} />
      </label>
      <SegChoice
        id="brandKitAttached"
        label="Brand kit (logo, colours, type)"
        options={['Yes', 'No', 'To follow']}
        value={form.brandKitAttached}
        onChange={(v) => setValue('brandKitAttached', v)}
        errors={errors}
      />
    </div>
  )
}