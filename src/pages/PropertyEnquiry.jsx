import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import BriefStepper from '../components/BriefStepper'
import { FOOTER_LINKS, WHATSAPP_CHAT, mono, serif, text } from '../theme'
import { ctaCopper, fs } from '../styles'
import { submitLead, getErrorMessage } from '../data/api'
import { postRequirement } from '../requirements/api'
import { AREAS, OTHER_AREA } from '../requirements/options'
import { isValidPhone, toPhoneDigits } from '../data/booking'
import '../form/form.css'
import './brand-consulting.css'
import './property-enquiry.css'

/**
 * One Property Enquiry form (/enquire). No signup.
 * People looking for a property: saved as a requirement (a company lead, plus a card on /requirements
 * once our team approves it and only if they allow it). Owners: saved as a company lead.
 * Share links can carry ?src=instagram (or facebook, linkedin, whatsapp) so the team sees where it came from.
 */

const SEEKER_WANTS = [
  { v: 'buy', label: 'Buy' },
  { v: 'rent', label: 'Rent' },
  { v: 'lease', label: 'Lease (shop, office, land)' },
  { v: 'develop', label: 'Land for development' },
  { v: 'other', label: 'Something else' },
]
const OWNER_WANTS = [
  { v: 'sell', label: 'To sell' },
  { v: 'rent_out', label: 'To rent out' },
]
const WANTS = [...SEEKER_WANTS, ...OWNER_WANTS]
const TYPES = [
  { v: 'plot', label: 'Plot' },
  { v: 'land', label: 'Land' },
  { v: 'apartment', label: 'Apartment' },
  { v: 'villa', label: 'Villa' },
  { v: 'independent_house', label: 'Independent house' },
  { v: 'commercial', label: 'Commercial' },
  { v: 'other', label: 'Other' },
]
/** Only the property types that make sense for what they picked in step 1. */
const LAND_TYPES = ['plot', 'land']
const typesFor = (want) => {
  if (want === 'develop') return ['land', 'plot', 'other'].map((v) => TYPES.find((t) => t.v === v))
  if (want === 'rent') return TYPES.filter((t) => !LAND_TYPES.includes(t.v))
  return TYPES
}
const PLOT_SIZES = [
  { v: 'under_200', label: 'Under 200 sq yd' },
  { v: '200_500', label: '200 to 500' },
  { v: '500_1000', label: '500 to 1,000' },
  { v: '1000_2000', label: '1,000 to 2,000' },
  { v: '2000_plus', label: '2,000+ sq yd' },
  { v: 'acres', label: 'Acres' },
]
const BHKS = ['1', '2', '3', '4', '5+']
const BUY_BUDGETS = [
  { v: 'under_50l', label: 'Under ₹50 L' },
  { v: '50l_1cr', label: '₹50 L to 1 Cr' },
  { v: '1_2cr', label: '₹1 to 2 Cr' },
  { v: '2_5cr', label: '₹2 to 5 Cr' },
  { v: '5_10cr', label: '₹5 to 10 Cr' },
  { v: '10cr_plus', label: '₹10 Cr+' },
  { v: 'discuss', label: 'Prefer to discuss' },
]
const RENT_BUDGETS = [
  { v: 'rent_under_25k', label: 'Under ₹25k / month' },
  { v: 'rent_25_50k', label: '₹25k to 50k' },
  { v: 'rent_50k_1l', label: '₹50k to 1 L' },
  { v: 'rent_1l_plus', label: '₹1 L+' },
  { v: 'discuss', label: 'Prefer to discuss' },
]
const TIMELINES = [
  { v: 'now', label: 'Now' },
  { v: '3_months', label: 'In 3 months' },
  { v: '3_6_months', label: '3 to 6 months' },
  { v: 'exploring', label: 'Just exploring' },
]
const PURPOSES = ['Self use', 'Investment', 'Build or develop', 'Other']
const UNITS = [
  { v: 'sq_yd', label: 'sq yd' },
  { v: 'sq_ft', label: 'sq ft' },
  { v: 'acres', label: 'acres' },
]
const WHO = [
  { v: 'direct', label: 'Direct buyer' },
  { v: 'broker', label: 'Broker' },
  { v: 'company', label: 'Company' },
]
const READINESS = [
  { v: 'ready', label: 'Ready' },
  { v: 'under_construction', label: 'Under construction' },
]
const CHANNELS = ['instagram', 'facebook', 'linkedin', 'whatsapp', 'youtube', 'x']
const STEPS = [
  { id: 'want', label: 'What you want' },
  { id: 'property', label: 'The property' },
  { id: 'you', label: 'About you' },
]

function Chips({ id, options, value, onChange, multi = false }) {
  const isOn = (v) => (multi ? (value || []).includes(v) : value === v)
  const toggle = (v) => {
    if (!multi) return onChange(v)
    const cur = value || []
    onChange(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v])
  }
  return (
    <div className="rw-bc-chips" id={id}>
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.v
        const label = typeof o === 'string' ? o : o.label
        return (
          <button
            key={v}
            type="button"
            className={`rw-bc-chip${isOn(v) ? ' is-on' : ''}`}
            aria-pressed={isOn(v)}
            onClick={() => toggle(v)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

/** One question in the shared brief layout (same markup as the Brand and Social briefs). */
function Question({ id, title, required = true, optional = false, children }) {
  return (
    <div className="rw-form-field-wrap rw-form-field-wrap--wide" role="group" aria-labelledby={`pe-${id}-label`}>
      <span id={`pe-${id}-label`} className="rw-form-q-title">
        {title} {required && !optional ? <span className="rw-form-req">*</span> : null}
        {optional ? <span className="rw-bc-hint"> (optional)</span> : null}
      </span>
      {children}
    </div>
  )
}

/** Opens under the options when someone picks Other, with the cursor already in it. */
function OtherField({ label, value, onChange, maxLength = 80, placeholder }) {
  const ref = useRef(null)
  useEffect(() => { if (!ref.current.value) ref.current.focus({ preventScroll: true }) }, [])
  return (
    <input
      ref={ref}
      className="rw-form-field rw-pe-other"
      aria-label={label}
      placeholder={placeholder || label}
      value={value}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default function PropertyEnquiry() {
  const [params] = useSearchParams()
  const channel = useMemo(() => {
    const raw = String(params.get('src') || params.get('utm_source') || '').toLowerCase().trim()
    return CHANNELS.includes(raw) ? raw : raw ? 'other' : ''
  }, [params])

  const preWant = WANTS.some((w) => w.v === params.get('want')) ? params.get('want') : ''
  const [step, setStep] = useState(preWant ? 1 : 0)
  const [reached, setReached] = useState(preWant ? 1 : 0)
  const panelRef = useRef(null)
  const scrollToForm = () =>
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const [f, setF] = useState({
    want: preWant, wantOther: '', propertyType: preWant === 'develop' ? 'land' : '', typeOther: '',
    areas: [], otherArea: '', plotSize: '', bhk: '', sizeFrom: '', sizeTo: '', sizeUnit: 'sq_yd',
    budget: '', expectedPrice: '', timeline: '', purpose: '', purposeOther: '', readiness: '',
    name: '', phone: '', email: '', who: '', alsoDeal: false, note: '', consent: false, showPublic: false, website: '',
  })
  const [error, setError] = useState('')
  // Bumped on every failed Continue / Send so the page jumps to the error even when the text is the same.
  const [errorTick, setErrorTick] = useState(0)
  const errorRef = useRef(null)
  const fail = (msg) => { setError(msg); setErrorTick((n) => n + 1) }
  useEffect(() => {
    if (!errorTick || !errorRef.current) return
    errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    errorRef.current.focus({ preventScroll: true })
  }, [errorTick])
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(null)

  const set = (k) => (v) => { setF((s) => ({ ...s, [k]: v })); setError('') }
  const owner = f.want === 'sell' || f.want === 'rent_out'
  const monthly = f.want === 'rent' || f.want === 'lease'
  const isPlot = LAND_TYPES.includes(f.propertyType)
  const homeType = ['apartment', 'villa', 'independent_house'].includes(f.propertyType)

  const otherArea = f.areas.includes(OTHER_AREA)
  const areasOut = [
    ...f.areas.filter((a) => a !== OTHER_AREA),
    ...(otherArea ? f.otherArea.split(',').map((a) => a.trim()).filter(Boolean) : []),
  ].slice(0, 12)
  const sizeNum = (v) => Number(String(v).replace(/,/g, ''))
  const badSize = (v) => String(v).trim() !== '' && !(sizeNum(v) > 0)

  const chooseWant = (v) => {
    setError('')
    if (v === f.want) return
    // The next steps may ask something else now, so they go through them again.
    setReached(0)
    setF((s) => {
      // Land is filled in for them on Land for development, so it does not carry over to another choice.
      const filledForThem = s.want === 'develop' && s.propertyType === 'land'
      const fits = !filledForThem && typesFor(v).some((t) => t.v === s.propertyType)
      const nowOwner = v === 'sell' || v === 'rent_out'
      return {
        ...s,
        want: v,
        budget: '',
        alsoDeal: false,
        propertyType: fits ? s.propertyType : v === 'develop' ? 'land' : '',
        areas: nowOwner ? s.areas.slice(-1) : s.areas,
      }
    })
  }

  const check = (s) => {
    if (s === 0) {
      if (!f.want) return 'Choose one option.'
      if (f.want === 'other' && !f.wantOther.trim()) return 'Type what you are looking for.'
    }
    if (s === 1) {
      if (!f.propertyType) return 'Choose the property type.'
      if (f.propertyType === 'other' && !f.typeOther.trim()) return 'Type the kind of property.'
      if (otherArea && !f.otherArea.trim()) return 'Type the name of the other area.'
      if (!areasOut.length) return owner ? 'Choose where your property is.' : 'Choose at least one area.'
      if (owner && isPlot && !f.plotSize) return 'Choose the plot size.'
      if (!owner && !homeType && (badSize(f.sizeFrom) || badSize(f.sizeTo))) return 'Write the size in numbers, for example 300.'
      if (!owner && !f.budget) return 'Choose a budget.'
      if (!f.timeline) return 'Choose a timeline.'
    }
    if (s === 2) {
      if (!f.name.trim()) return 'Please add your name.'
      if (!isValidPhone(f.phone)) return 'Please add a 10 digit WhatsApp number.'
      if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) return 'Please check the email address.'
      if (!owner && !f.who) return 'Choose who you are.'
      if (!f.consent) return 'Please tick the box so our team can contact you.'
    }
    return ''
  }

  const next = (e) => {
    // Continue must never count as a submit when the button becomes Send on the last step.
    e?.preventDefault()
    const msg = check(step)
    if (msg) return fail(msg)
    const to = Math.min(step + 1, 2)
    setStep(to)
    setReached((r) => Math.max(r, to))
    scrollToForm()
  }
  const back = () => { setError(''); setStep((s) => Math.max(s - 1, 0)); scrollToForm() }
  const jump = (i) => { setError(''); setStep(i); scrollToForm() }

  const submit = async (e) => {
    e.preventDefault()
    const msg = check(0) || check(1) || check(2)
    if (msg) return fail(msg)
    setSending(true)
    setError('')
    try {
      const person = {
        name: f.name.trim(),
        phoneNumber: toPhoneDigits(f.phone),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        website: f.website,
      }
      const typeOther = f.propertyType === 'other' ? { typeOther: f.typeOther.trim() } : {}
      const purpose = f.purpose === 'Other' ? f.purposeOther.trim() : f.purpose
      let ref = ''
      if (owner) {
        await submitLead({
          ...person,
          type: 'contact',
          source: 'property_enquiry',
          intent: 'enquiry',
          pageSource: 'Property Enquiry',
          ...(f.note.trim() ? { message: f.note.trim() } : {}),
          propertyEnquiry: {
            want: f.want,
            propertyType: f.propertyType,
            ...typeOther,
            areas: areasOut,
            ...(isPlot && f.plotSize ? { plotSize: f.plotSize } : {}),
            ...(homeType && f.bhk ? { bhk: f.bhk } : {}),
            ...(f.expectedPrice.trim() ? { expectedPrice: f.expectedPrice.trim().slice(0, 60) } : {}),
            timeline: f.timeline,
            ...(f.want === 'sell' && f.alsoDeal ? { alsoDeal: true } : {}),
            ...(!isPlot && f.readiness ? { readiness: f.readiness } : {}),
            ...(channel ? { channel } : {}),
            consent: true,
          },
        })
      } else {
        const from = homeType ? 0 : sizeNum(f.sizeFrom)
        const to = homeType ? 0 : sizeNum(f.sizeTo)
        const res = await postRequirement({
          ...person,
          want: f.want,
          ...(f.want === 'other' ? { wantOther: f.wantOther.trim() } : {}),
          propertyType: f.propertyType,
          ...typeOther,
          areas: areasOut,
          ...(from ? { sizeFrom: from } : {}),
          ...(to ? { sizeTo: to } : {}),
          ...(from || to ? { sizeUnit: f.sizeUnit } : {}),
          ...(homeType && f.bhk ? { bhk: f.bhk } : {}),
          budget: f.budget,
          timeline: f.timeline,
          ...(f.want === 'buy' && purpose ? { purpose } : {}),
          ...(f.want === 'buy' && f.alsoDeal ? { alsoDeal: true } : {}),
          ...(f.note.trim() ? { words: f.note.trim() } : {}),
          who: f.who,
          showPublic: f.showPublic,
          ...(channel ? { channel } : {}),
          consent: true,
        })
        ref = res?.ref || ''
      }
      setDone({ name: f.name.trim().split(/\s+/)[0], ref, showPublic: !owner && f.showPublic })
      scrollToForm()
    } catch (err) {
      fail(getErrorMessage ? getErrorMessage(err) : 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Seo route="/enquire" />
      <Header />

      <main className="rw-bc rw-pe">
        <section className="rw-bc-hero" aria-labelledby="pe-hero-title">
          <div className="rw-bc-hero-copy rw-pad">
            <p className="rw-bc-eyebrow" style={{ fontFamily: mono }}>Property enquiry</p>
            <h1 id="pe-hero-title" className="rw-bc-title" style={{ fontFamily: serif }}>
              <span>Buy, sell or rent</span>
              <span className="rw-bc-title-italic">in Hyderabad</span>
            </h1>
            <p className="rw-bc-lede" style={{ fontFamily: text }}>
              Plots, land, homes and commercial space. Tell us what you need in about a minute.
              No signup. Our property team calls you back.
            </p>
          </div>
        </section>

        <section id="enquire" className="rw-bc-form-section is-stepper rw-pad">
          <div className="rw-bc-shell" ref={panelRef}>
            {done ? (
              <Reveal className="rw-bc-panel rw-bc-done">
                <p className="rw-bc-eyebrow" style={{ fontFamily: mono }}>Thank you</p>
                <h2 className="rw-bc-panel-title" style={{ fontFamily: serif }}>
                  {done.ref ? 'Requirement received' : 'Enquiry received'}, {done.name}
                </h2>
                <p className="rw-bc-note" style={{ fontFamily: text }}>
                  Our property team will call you within one working day. To add anything, message us on WhatsApp.
                </p>
                {done.ref ? (
                  <p className="rw-bc-note" style={{ fontFamily: text, marginTop: 10 }}>
                    Your number is <strong style={{ color: 'var(--ink)' }}>{done.ref}</strong>.
                    {done.showPublic ? ' Our team checks it on the call. Then it can go on the website, without your name or number.' : ' We keep it private and look for you.'}
                  </p>
                ) : null}
                <a className="rw-cta" style={{ ...ctaCopper, marginTop: 22 }} href={WHATSAPP_CHAT} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Reveal>
            ) : (
              <>
                <header className="rw-bc-intro">
                  <p className="rw-bc-eyebrow" style={{ fontFamily: mono }}>Your requirement</p>
                  <h2 className="rw-bc-panel-title" style={{ fontFamily: serif }}>
                    Tell us what you need
                  </h2>
                  <p className="rw-bc-note" style={{ fontFamily: text }}>
                    Three short steps. Fields marked * are required.
                  </p>
                </header>

                <form className="rw-bc-form is-stepper" onSubmit={submit} noValidate>
                  <BriefStepper
                    steps={STEPS}
                    current={step}
                    reached={reached}
                    onJump={jump}
                    ariaLabel="Property enquiry steps"
                  />

                  {error ? (
                    <div className="rw-bc-alert" role="alert" tabIndex={-1} ref={errorRef}>
                      <h3>There is a problem</h3>
                      <p>{error}</p>
                    </div>
                  ) : null}

                  {step === 0 && (
                    <fieldset className="rw-bc-block rw-bc-step-panel">
                      <legend className="rw-pe-ask">
                        What do you want to do? <span className="rw-form-req">*</span>
                        <span className="rw-pe-ask-hint">Choose one.</span>
                      </legend>
                      <div className="rw-form-panel rw-form-panel--compact rw-bc-grid">
                        <Question id="want" title="I need a property" required={false}>
                          <Chips id="pe-want" options={SEEKER_WANTS} value={f.want} onChange={chooseWant} />
                          {f.want === 'other' && (
                            <OtherField
                              label="Type what you are looking for"
                              placeholder="For example: land for a joint venture"
                              maxLength={160}
                              value={f.wantOther}
                              onChange={set('wantOther')}
                            />
                          )}
                        </Question>
                        <Question id="owner" title="I have a property" required={false}>
                          <Chips id="pe-owner" options={OWNER_WANTS} value={f.want} onChange={chooseWant} />
                        </Question>
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset className="rw-bc-block rw-bc-step-panel">
                      <legend className="rw-bc-block-title">The property</legend>
                      <div className="rw-form-panel rw-form-panel--compact rw-bc-grid">
                        <Question id="type" title="Property type">
                          <Chips id="pe-type" options={typesFor(f.want)} value={f.propertyType} onChange={set('propertyType')} />
                          {f.propertyType === 'other' && (
                            <OtherField
                              label="Type the kind of property"
                              placeholder="For example: farmhouse, warehouse"
                              value={f.typeOther}
                              onChange={set('typeOther')}
                            />
                          )}
                        </Question>

                        <Question id="areas" title={owner ? 'Where is your property?' : 'Which areas? Choose one or more'}>
                          <Chips
                            id="pe-areas"
                            multi
                            options={[...AREAS, OTHER_AREA]}
                            value={f.areas}
                            // Other area means "mine is not listed", so it is never on together with a listed area.
                            // Chips adds the newest choice last.
                            onChange={(v) => set('areas')(
                              owner || v[v.length - 1] === OTHER_AREA ? v.slice(-1) : v.filter((a) => a !== OTHER_AREA),
                            )}
                          />
                          {otherArea && (
                            <OtherField
                              label="Type the area"
                              placeholder={owner ? 'Type the area' : 'Example: Patancheru, Medchal'}
                              maxLength={owner ? 60 : 160}
                              value={f.otherArea}
                              onChange={set('otherArea')}
                            />
                          )}
                        </Question>

                        {owner && isPlot && (
                          <Question id="plot" title={f.propertyType === 'land' ? 'Land size' : 'Plot size'}>
                            <Chips id="pe-plot" options={PLOT_SIZES} value={f.plotSize} onChange={set('plotSize')} />
                          </Question>
                        )}

                        {!owner && f.propertyType && !homeType && (
                          <Question id="size" title="Size" optional>
                            <div className="rw-pe-size">
                              <input className="rw-form-field" inputMode="decimal" aria-label="Size from" placeholder="From" maxLength={10} value={f.sizeFrom} onChange={(e) => set('sizeFrom')(e.target.value)} />
                              <input className="rw-form-field" inputMode="decimal" aria-label="Size to" placeholder="To" maxLength={10} value={f.sizeTo} onChange={(e) => set('sizeTo')(e.target.value)} />
                              <Chips id="pe-unit" options={UNITS} value={f.sizeUnit} onChange={set('sizeUnit')} />
                            </div>
                          </Question>
                        )}

                        {homeType && (
                          <Question id="bhk" title="Bedrooms" optional>
                            <Chips id="pe-bhk" options={BHKS.map((b) => ({ v: b, label: `${b} BHK` }))} value={f.bhk} onChange={set('bhk')} />
                          </Question>
                        )}

                        {owner ? (
                          <label className="rw-form-field-wrap rw-form-field-wrap--wide" htmlFor="pe-price">
                            <span className="rw-form-q-title">
                              {f.want === 'rent_out' ? 'Expected rent' : 'Expected price'}
                              <span className="rw-bc-hint"> (optional)</span>
                            </span>
                            <input
                              id="pe-price"
                              className="rw-form-field"
                              placeholder={f.want === 'rent_out' ? 'For example ₹45,000 a month' : 'For example ₹1.2 Cr'}
                              value={f.expectedPrice}
                              maxLength={60}
                              onChange={(e) => set('expectedPrice')(e.target.value)}
                            />
                          </label>
                        ) : (
                          <Question id="budget" title={monthly ? 'Monthly rent budget' : 'Budget'}>
                            <Chips id="pe-budget" options={monthly ? RENT_BUDGETS : BUY_BUDGETS} value={f.budget} onChange={set('budget')} />
                          </Question>
                        )}

                        <Question
                          id="timeline"
                          title={owner ? `When do you want to ${f.want === 'sell' ? 'sell' : 'rent it out'}?` : 'When do you need it?'}
                        >
                          <Chips id="pe-timeline" options={TIMELINES} value={f.timeline} onChange={set('timeline')} />
                        </Question>

                        {f.want === 'buy' && (
                          <Question id="purpose" title="Purpose" optional>
                            <Chips id="pe-purpose" options={PURPOSES} value={f.purpose} onChange={set('purpose')} />
                            {f.purpose === 'Other' && (
                              <OtherField label="Type the purpose" value={f.purposeOther} onChange={set('purposeOther')} />
                            )}
                          </Question>
                        )}

                        {owner && f.propertyType && !isPlot && (
                          <Question id="ready" title="Is the property ready?" optional>
                            <Chips id="pe-ready" options={READINESS} value={f.readiness} onChange={set('readiness')} />
                          </Question>
                        )}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <fieldset className="rw-bc-block rw-bc-step-panel">
                      <legend className="rw-bc-block-title">About you</legend>
                      <div className="rw-form-panel rw-form-panel--compact rw-bc-grid">
                        <label className="rw-form-field-wrap" htmlFor="pe-name">
                          <span className="rw-form-q-title">Name <span className="rw-form-req">*</span></span>
                          <input id="pe-name" className="rw-form-field" autoComplete="name" value={f.name} maxLength={120} onChange={(e) => set('name')(e.target.value)} />
                        </label>
                        <label className="rw-form-field-wrap" htmlFor="pe-phone">
                          <span className="rw-form-q-title">WhatsApp number <span className="rw-form-req">*</span></span>
                          <input id="pe-phone" className="rw-form-field" inputMode="tel" autoComplete="tel" placeholder="10 digit number" value={f.phone} onChange={(e) => set('phone')(e.target.value)} />
                        </label>
                        <label className="rw-form-field-wrap rw-form-field-wrap--wide" htmlFor="pe-email">
                          <span className="rw-form-q-title">Email <span className="rw-bc-hint"> (optional)</span></span>
                          <input id="pe-email" className="rw-form-field" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email')(e.target.value)} />
                        </label>
                        {!owner && (
                          <Question id="who" title="You are">
                            <Chips id="pe-who" options={WHO} value={f.who} onChange={set('who')} />
                          </Question>
                        )}
                        {(f.want === 'buy' || f.want === 'sell') && (
                          <label className="rw-pe-also" htmlFor="pe-also">
                            <input id="pe-also" type="checkbox" checked={f.alsoDeal} onChange={(e) => set('alsoDeal')(e.target.checked)} />
                            <span>
                              {f.want === 'buy' ? 'I also have a property to sell' : 'I am also looking to buy'}
                              <span className="rw-bc-hint"> (optional)</span>
                            </span>
                          </label>
                        )}
                        <label className="rw-form-field-wrap rw-form-field-wrap--wide" htmlFor="pe-note">
                          <span className="rw-form-q-title">{owner ? 'Anything else?' : 'In your own words'} <span className="rw-bc-hint"> (optional)</span></span>
                          <textarea
                            id="pe-note"
                            className="rw-form-field rw-bc-message"
                            rows={3}
                            maxLength={1500}
                            placeholder="For example: gated layout, east facing, near the ORR"
                            value={f.note}
                            onChange={(e) => set('note')(e.target.value)}
                          />
                        </label>
                      </div>
                      <label
                        className="rw-bc-consent"
                        htmlFor="pe-consent"
                        style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--line)', maxWidth: 'none' }}
                      >
                        <input id="pe-consent" type="checkbox" checked={f.consent} onChange={(e) => set('consent')(e.target.checked)} />
                        <span style={{ fontFamily: text, fontSize: fs('13px') }}>
                          I agree to the{' '}
                          <Link to="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</Link>
                          {' '}and agree that you may contact me about this enquiry by call, WhatsApp or email.
                        </span>
                      </label>
                      {!owner && (
                        <label className="rw-bc-consent" htmlFor="pe-public" style={{ marginTop: 14, maxWidth: 'none' }}>
                          <input id="pe-public" type="checkbox" checked={f.showPublic} onChange={(e) => set('showPublic')(e.target.checked)} />
                          <span style={{ fontFamily: text, fontSize: fs('13px') }}>
                            Show my requirement on the website, without my name or number, so owners can reply through your team. (Optional)
                          </span>
                        </label>
                      )}
                    </fieldset>
                  )}

                  <label className="rw-bc-hp" aria-hidden="true">
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website')(e.target.value)} />
                  </label>

                  <div className="rw-bc-foot">
                    <div className={`rw-bc-foot-inner${step === 0 ? ' is-first' : ''}`}>
                      {step > 0 && (
                        <button type="button" className="rw-bc-nav-btn" onClick={back} disabled={sending}>
                          Back
                        </button>
                      )}
                      {step < 2 ? (
                        <button key="continue" type="button" className="rw-cta" style={ctaCopper} onClick={next} disabled={sending}>
                          Continue
                        </button>
                      ) : (
                        <button key="send" type="submit" className="rw-cta rw-bc-submit" style={ctaCopper} disabled={sending}>
                          {sending ? 'Sending...' : owner ? 'Send enquiry' : 'Send requirement'}
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </>
  )
}
