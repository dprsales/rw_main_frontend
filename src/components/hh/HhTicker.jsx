import { HH_TICKER } from '../../data/happening-hyderabad-content'

export default function HhTicker() {
  const items = [...HH_TICKER, ...HH_TICKER]

  return (
    <div className="rw-hh-ticker" aria-hidden>
      <div className="rw-hh-ticker-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="rw-hh-ticker-item">
            <span className="rw-hh-live-dot" aria-hidden />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
