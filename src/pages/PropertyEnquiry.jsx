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
import { isValidPhone, toPhoneDigits } from '../data/booking'
import '../form/form.css'
import './brand-consulting.css'

/**
 * One Property Enquiry form (/enquire) for buy, sell, rent out and rent.
 * No signup. Saves as a company lead (source property_enquiry); the API marks
 * Hot / Warm / Cold and flags developer-size requests for a senior person.
 * Share links can carry ?src=instagram (or facebook, linkedin, whatsapp) so the team sees where it came from.
 */

const WANTS = [
  { v: 'buy', label: 'Buy', note: 'A plot, home or commercial space' },
  { v: 'sell', label: 'Sell', note: 'Your plot, flat, villa or house' },
  { v: 'rent_out', label: 'Rent out my property', note: 'Find a tenant' },
  { v: 'rent', label: 'Looking to rent', note: 'A home or office' },
]
const TYPES = [
  { v: 'plot', label: 'Plot' },
  { v: 'apartment', label: 'Apartment' },
  { v: 'villa', label: 'Villa' },
  { v: 'independent_house', label: 'Independent house' },
  { v: 'commercial', label: 'Commercial' },
]
const AREAS = [
  'Kokapet', 'Financial District & Neopolis', 'Narsingi', 'Gandipet & Mokila', 'Shankarpally',
  'Moinabad', 'Kollur', 'Tellapur', 'Manikonda & Puppalaguda', 'Gachibowli & Raidurg',
  'Kondapur & Madhapur', 'Jubilee Hills & Banjara Hills', 'Shamshabad', 'Tukkuguda', 'Kompally',
]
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
const PURPOSES = [
  { v: 'self_use', label: 'Self use' },
  { v: 'investment', label: 'Investment' },
  { v: 'develop', label: 'Build or develop (apartments, villas)' },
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
    want: preWant, propertyType: '', areas: [], otherArea: '', plotSize: '', bhk: '',
    budget: '', expectedPrice: '', timeline: '', purpose: '', readiness: '',
    name: '', phone: '', email: '', note: '', consent: false, website: '',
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
  const renting = f.want === 'rent' || f.want === 'rent_out'
  const isPlot = f.propertyType === 'plot'
  const homeType = ['apartment', 'villa', 'independent_house'].includes(f.propertyType)

  const areasOut = [...f.areas, ...(f.otherArea.trim() ? [f.otherArea.trim()] : [])]

  const check = (s) => {
    if (s === 0 && !f.want) return 'Choose what you want to do.'
    if (s === 1) {
      if (!f.propertyType) return 'Choose the property type.'
      if (!areasOut.length) return owner ? 'Choose where your property is.' : 'Choose at least one area.'
      if (owner && isPlot && !f.plotSize) return 'Choose the plot size.'
      if (!owner && !f.budget) return 'Choose a budget.'
      if (!f.timeline) return 'Choose a timeline.'
    }
    if (s === 2) {
      if (!f.name.trim()) return 'Please add your name.'
      if (!isValidPhone(f.phone)) return 'Please add a 10 digit WhatsApp number.'
      if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) return 'Please check the email address.'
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
      await submitLead({
        type: 'contact',
        source: 'property_enquiry',
        intent: 'enquiry',
        pageSource: 'Property Enquiry',
        name: f.name.trim(),
        phoneNumber: toPhoneDigits(f.phone),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        ...(f.note.trim() ? { message: f.note.trim() } : {}),
        website: f.website,
        propertyEnquiry: {
          want: f.want,
          propertyType: f.propertyType,
          areas: areasOut.slice(0, 12),
          ...(isPlot && f.plotSize ? { plotSize: f.plotSize } : {}),
          ...(homeType && f.bhk ? { bhk: f.bhk } : {}),
          ...(!owner && f.budget ? { budget: f.budget } : {}),
          ...(owner && f.expectedPrice.trim() ? { expectedPrice: f.expectedPrice.trim().slice(0, 60) } : {}),
          timeline: f.timeline,
          ...(!renting && !owner && f.purpose ? { purpose: f.purpose } : {}),
          ...(owner && f.readiness ? { readiness: f.readiness } : {}),
          ...(channel ? { channel } : {}),
          consent: true,
        },
      })
      setDone({ name: f.name.trim().split(/\s+/)[0] })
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

      <main className="rw-bc">
        <section className="rw-bc-hero" aria-labelledby="pe-hero-title">
          <div className="rw-bc-hero-copy rw-pad">
            <p className="rw-bc-eyebrow" style={{ fontFamily: mono }}>Property enquiry</p>
            <h1 id="pe-hero-title" className="rw-bc-title" style={{ fontFamily: serif }}>
              <span>Buy, sell or rent</span>
              <span className="rw-bc-title-italic">in Hyderabad</span>
            </h1>
            <p className="rw-bc-lede" style={{ fontFamily: text }}>
              Plots, apartments, villas and commercial space. Tell us what you are looking for in about a minute.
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
                  Enquiry received, {done.name}
                </h2>
                <p className="rw-bc-note" style={{ fontFamily: text }}>
                  Our property team will call you within one working day. To add anything, message us on WhatsApp.
                </p>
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
                      <legend className="rw-bc-block-title">What you want</legend>
                      <div className="rw-form-panel rw-form-panel--compact rw-bc-grid">
                        <Question id="want" title="What do you want to do?">
                          <Chips
                            id="pe-want"
                            options={WANTS}
                            value={f.want}
                            onChange={(v) => { setError(''); setF((s) => ({ ...s, want: v, budget: '' })) }}
                          />
                        </Question>
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset className="rw-bc-block rw-bc-step-panel">
                      <legend className="rw-bc-block-title">The property</legend>
                      <div className="rw-form-panel rw-form-panel--compact rw-bc-grid">
                        <Question id="type" title="Property type">
                          <Chips id="pe-type" options={TYPES} value={f.propertyType} onChange={set('propertyType')} />
                        </Question>

                        <Question id="areas" title={owner ? 'Where is your property?' : 'Which areas? Choose one or more'}>
                          <Chips
                            id="pe-areas"
                            multi
                            options={AREAS}
                            value={f.areas}
                            onChange={(v) => set('areas')(owner ? v.slice(-1) : v)}
                          />
                          <input
                            className="rw-form-field rw-bc-other-field"
                            aria-label="Another area"
                            placeholder={owner ? 'Or type the area' : 'Another area, or "Open to suggestions"'}
                            value={f.otherArea}
                            maxLength={60}
                            onChange={(e) => set('otherArea')(e.target.value)}
                          />
                        </Question>

                        {isPlot && (
                          <Question id="plot" title="Plot size" optional={!owner}>
                            <Chips id="pe-plot" options={PLOT_SIZES} value={f.plotSize} onChange={set('plotSize')} />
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
                          <Question id="budget" title={f.want === 'rent' ? 'Monthly rent budget' : 'Budget'}>
                            <Chips id="pe-budget" options={f.want === 'rent' ? RENT_BUDGETS : BUY_BUDGETS} value={f.budget} onChange={set('budget')} />
                          </Question>
                        )}

                        <Question
                          id="timeline"
                          title={owner ? `When do you want to ${f.want === 'sell' ? 'sell' : 'rent it out'}?` : 'When do you plan to move ahead?'}
                        >
                          <Chips id="pe-timeline" options={TIMELINES} value={f.timeline} onChange={set('timeline')} />
                        </Question>

                        {f.want === 'buy' && (
                          <Question id="purpose" title="Purpose" optional>
                            <Chips id="pe-purpose" options={PURPOSES} value={f.purpose} onChange={set('purpose')} />
                          </Question>
                        )}

                        {owner && (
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
                        <label className="rw-form-field-wrap rw-form-field-wrap--wide" htmlFor="pe-note">
                          <span className="rw-form-q-title">Anything else? <span className="rw-bc-hint"> (optional)</span></span>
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
                    </fieldset>
                  )}

                  <label className="rw-bc-hp" aria-hidden="true">
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website')(e.target.value)} />
                  </label>

                  <div className="rw-bc-foot">
                    <div className="rw-bc-foot-inner">
                      <button type="button" className="rw-bc-nav-btn" onClick={back} disabled={step === 0 || sending}>
                        Back
                      </button>
                      {step < 2 ? (
                        <button key="continue" type="button" className="rw-cta" style={ctaCopper} onClick={next} disabled={sending}>
                          Continue
                        </button>
                      ) : (
                        <button key="send" type="submit" className="rw-cta rw-bc-submit" style={ctaCopper} disabled={sending}>
                          {sending ? 'Sending...' : 'Send enquiry'}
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
