import { HH_FORMATS } from '../../data/happening-hyderabad-content'

export default function HhFormats() {
  return (
    <section id="formats" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-split">
          <div>
            <p className="rw-hh-kicker">{HH_FORMATS.kicker}</p>
            <h2 className="rw-hh-display">
              {HH_FORMATS.heading} <em>{HH_FORMATS.headingAccent}</em>
            </h2>
          </div>
          <p className="rw-hh-lede">{HH_FORMATS.lede}</p>
        </div>

        <div className="rw-hh-feed-grid">
          {HH_FORMATS.posts.map((post) => (
            <article key={post.title} className="rw-hh-feed-card">
              <div className="rw-hh-feed-head">
                <span className="rw-hh-feed-avatar" aria-hidden>
                  HH
                </span>
                <div className="rw-hh-feed-meta">
                  <div>Happening Hyderabad</div>
                  <div>
                    {post.kind} · LinkedIn
                  </div>
                </div>
                <span className="rw-hh-feed-follow">+ Follow</span>
              </div>
              <p className="rw-hh-feed-caption">{post.caption}</p>
              <div className="rw-hh-feed-creative" style={{ background: post.bg }}>
                <span className="rw-hh-feed-frame" aria-hidden />
                <div className="rw-hh-feed-creative-top">
                  <span>HAPPENING HYDERABAD</span>
                  <span className="rw-hh-feed-tag">{post.tag}</span>
                </div>
                <div className="rw-hh-feed-creative-body">
                  <h3>{post.title}</h3>
                  <div className="rw-hh-feed-ribbon">{post.ribbon}</div>
                  <div className="rw-hh-feed-facts">
                    {post.facts.map((fact) => (
                      <div key={fact.k}>
                        <div>{fact.k}</div>
                        <strong>{fact.v}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="rw-hh-feed-site">rajivwilliams.com</div>
                </div>
              </div>
              <div className="rw-hh-feed-actions" aria-hidden>
                <span>Like</span>
                <span>Comment</span>
                <span>Repost</span>
                <span>Send</span>
              </div>
            </article>
          ))}
        </div>

        <div className="rw-hh-format-row">
          <span className="rw-hh-format-label">{HH_FORMATS.formatsLabel}</span>
          {HH_FORMATS.formats.map((format) => (
            <span key={format.title} className="rw-hh-chip" title={format.text}>
              {format.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}