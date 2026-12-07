import { HH_QUOTE } from '../../data/happening-hyderabad-content'

export default function HhQuote() {
  return (
    <section className="rw-hh-quote" aria-label="Desk note">
      <div className="rw-hh-shell rw-hh-quote-inner">
        <span className="rw-hh-quote-mark" aria-hidden>
          “
        </span>
        <p className="rw-hh-quote-text">
          {HH_QUOTE.textBefore} <em>{HH_QUOTE.textAccent}</em> {HH_QUOTE.textAfter}
        </p>
        <p className="rw-hh-quote-attr">{HH_QUOTE.attribution}</p>
      </div>
    </section>
  )
}
