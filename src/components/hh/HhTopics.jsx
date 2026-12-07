import { HH_TOPICS } from '../../data/happening-hyderabad-content'

export default function HhTopics() {
  const items = [...HH_TOPICS, ...HH_TOPICS, ...HH_TOPICS]

  return (
    <section className="rw-hh-topics" aria-label="Topics">
      <div className="rw-hh-topics-track">
        {items.map((item, index) => (
          <span key={`${item.a}-${index}`} className="rw-hh-topics-item">
            <span className="rw-hh-topics-stroke">{item.a}</span>
            <span className="rw-hh-topics-accent">{item.b}</span>
            <span className="rw-hh-diamond" aria-hidden />
          </span>
        ))}
      </div>
    </section>
  )
}
