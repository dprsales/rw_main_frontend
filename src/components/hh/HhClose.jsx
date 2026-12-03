import { useState } from 'react'
import { HH_CLOSE } from '../../data/happening-hyderabad-content'
import { getErrorMessage, requestIntroHappeningHyderabad } from '../../data/api'

export default function HhClose({ onFeature }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function onSubmit(event) {
    event.preventDefault()
    const next = email.trim()
    if (!next) return
    setStatus('sending')
    setError('')
    const website = event.currentTarget.elements.website?.value || ''
    try {
      await requestIntroHappeningHyderabad({ email: next, website })
      setStatus('sent')
      setEmail('')
    } catch (err) {
      setError(getErrorMessage(err))
      setStatus('idle')
    }
  }

  return (
    <section id="contact" className="rw-hh-close">
      <div className="rw-hh-close-glow" aria-hidden />
      <div className="rw-hh-close-copy">
        <h2 className="rw-hh-close-title">
          {HH_CLOSE.heading}
          <br />
          <em className="rw-hh-accent">{HH_CLOSE.headingAccent}</em>
        </h2>
        <p className="rw-hh-close-lede">{HH_CLOSE.lede}</p>
        <form className="rw-hh-close-cta" onSubmit={onSubmit}>
          <input
            className="rw-hh-close-honeypot"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label className="rw-hh-sr" htmlFor="rw-hh-close-email">Work email</label>
          <input
            id="rw-hh-close-email"
            className="rw-hh-close-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder={HH_CLOSE.emailPlaceholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" className="rw-hh-btn rw-hh-btn--solid" disabled={status === 'sending'}>
            {status === 'sending' ? HH_CLOSE.sending : HH_CLOSE.getInTouch}
          </button>
        </form>
        {status === 'sent' ? <p className="rw-hh-close-note">{HH_CLOSE.sent}</p> : null}
        {error ? <p className="rw-hh-close-note rw-hh-close-note--error">{error}</p> : null}
        <button type="button" className="rw-hh-close-direct" onClick={onFeature}>
          {HH_CLOSE.cta}
        </button>
      </div>
      <div className="rw-hh-stroke" aria-hidden>
        {HH_CLOSE.stroke}
      </div>
    </section>
  )
}
