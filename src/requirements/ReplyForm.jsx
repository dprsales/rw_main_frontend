import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage } from '../data/api'
import { isValidPhone, toPhoneDigits } from '../data/booking'
import { commissionTermsFor } from '../listings/commission'
import { ctaCopper } from '../styles'
import { postReply } from './api'

const WHO = [['owner', 'Owner'], ['broker', 'Broker']]
const BHKS = ['1', '2', '3', '4', '5+']
const HOMES = ['apartment', 'villa', 'independent_house']
/** Size example that fits what was asked for. */
const SIZE_EXAMPLE = {
  apartment: '1,200 sq ft', villa: '3,000 sq ft', independent_house: '2,000 sq ft', commercial: '2,000 sq ft',
  plot: '350 sq yd', land: '2 acres',
}

/** "I have this property". Goes to our team only, never to the website or to the person who asked. */
export default function ReplyForm({ item }) {
  const [f, setF] = useState({ who: 'owner', area: '', bhk: item.bhk || '', size: '', price: '', note: '', name: '', phone: '', consent: false, fee: false, website: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const box = useRef(null)
  const monthly = item.want === 'rent' || item.want === 'lease'
  const home = HOMES.includes(item.propertyType)
  const owner = f.who === 'owner'
  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setF((s) => ({ ...s, [k]: value }))
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const msg = !f.area.trim() ? 'Tell us where the property is.'
      : !f.name.trim() ? 'Please add your name.'
        : !isValidPhone(f.phone) ? 'Please add a 10 digit WhatsApp number.'
          : !f.consent ? 'Please tick the box so our team can contact you.'
            : owner && !f.fee ? 'Please read and tick the fee terms.' : ''
    if (msg) return setError(msg)
    setSending(true)
    try {
      await postReply(item.ref, {
        who: f.who, area: f.area.trim(), ...(home && f.bhk ? { bhk: f.bhk } : {}), size: f.size.trim(), price: f.price.trim(), note: f.note.trim(),
        name: f.name.trim(), phoneNumber: toPhoneDigits(f.phone), consent: true,
        ...(owner ? { feeAgreed: true } : {}), website: f.website,
      })
      setDone(true)
      box.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSending(false)
    }
  }

  const field = (k, label, extra = {}) => (
    <label className="rw-rq-field">
      <span>{label}</span>
      <input value={f[k]} onChange={set(k)} maxLength={60} {...extra} />
    </label>
  )

  return (
    <section id="reply" ref={box} className="rw-rq-reply" aria-labelledby="rq-reply">
      {done ? (
        <div role="status">
          <h2 id="rq-reply">Thank you, we have it</h2>
          <p>Our team will call you about {item.ref}. We check the property first and then connect you.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <h2 id="rq-reply">I have this property</h2>
          <p>Only our team sees your reply. No signup.</p>
          <div className="rw-rq-who" role="group" aria-label="You are">
            {WHO.map(([v, label]) => (
              <button key={v} type="button" aria-pressed={f.who === v} onClick={() => { setError(''); setF((s) => ({ ...s, who: v })) }}>{label}</button>
            ))}
          </div>
          {field('area', 'Where is it?', { placeholder: 'Area or landmark', maxLength: 80 })}
          {home && (
            <div className="rw-rq-field" role="group" aria-labelledby="rq-bhk">
              <span id="rq-bhk">Bedrooms (BHK)</span>
              <div className="rw-rq-who rw-rq-bhk">
                {BHKS.map((b) => (
                  <button key={b} type="button" aria-label={`${b} BHK`} aria-pressed={f.bhk === b} onClick={() => setF((s) => ({ ...s, bhk: s.bhk === b ? '' : b }))}>{b}</button>
                ))}
              </div>
            </div>
          )}
          <div className="rw-rq-two">
            {field('size', 'Size', { placeholder: SIZE_EXAMPLE[item.propertyType] || '' })}
            {field('price', monthly ? 'Rent a month' : 'Price', { placeholder: monthly ? 'Your rent' : 'Your price' })}
          </div>
          <div className="rw-rq-two">
            {field('name', 'Your name', { autoComplete: 'name', maxLength: 120 })}
            {field('phone', 'WhatsApp number', { inputMode: 'tel', autoComplete: 'tel', placeholder: '10 digits', maxLength: 16 })}
          </div>
          <label className="rw-rq-field">
            <span>Anything else (optional)</span>
            <textarea rows={2} maxLength={600} value={f.note} onChange={set('note')} />
          </label>
          <label className="rw-rq-check">
            <input type="checkbox" checked={f.consent} onChange={set('consent')} />
            <span>I agree to the <Link to="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</Link> and agree that you may contact me about this by call or WhatsApp.</span>
          </label>
          {owner ? (
            <label className="rw-rq-check">
              <input type="checkbox" checked={f.fee} onChange={set('fee')} />
              <span>{commissionTermsFor(monthly ? 'Rent' : 'Sale').text}</span>
            </label>
          ) : (
            <p className="rw-rq-broker">Brokers work with us as <Link to="/channelpartner">channel partners</Link>. We will explain the terms on the call.</p>
          )}
          <label className="rw-rq-hp" aria-hidden="true">Website<input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label>
          {error && <p className="rw-rq-error" role="alert">{error}</p>}
          <button type="submit" className="rw-cta" style={{ ...ctaCopper, width: '100%' }} disabled={sending}>{sending ? 'Sending...' : 'Send to the team'}</button>
        </form>
      )}
    </section>
  )
}
