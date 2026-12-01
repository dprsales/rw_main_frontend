import { HH_STORIES } from '../../data/happening-hyderabad-content'

export default function HhStories() {
  return (
    <section id="stories" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-split">
          <div>
            <p className="rw-hh-kicker">{HH_STORIES.kicker}</p>
            <h2 className="rw-hh-display">
              {HH_STORIES.heading} <em>{HH_STORIES.headingAccent}</em>
            </h2>
          </div>
          <p className="rw-hh-lede">{HH_STORIES.lede}</p>
        </div>
        <div className="rw-hh-story-grid">
          {HH_STORIES.items.map((story) => (
            <a
              key={story.title}
              className="rw-hh-story-card"
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="rw-hh-story-photo" src={story.image} alt="" />
              <div className="rw-hh-story-body">
                <span className="rw-hh-story-tag">{story.tag}</span>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
