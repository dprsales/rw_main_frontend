import { useCallback, useState } from 'react'
import {
  HH_TOP_STORIES_COPY,
  formatHhPostDate,
  formatHhStatsLine,
  hhTopStories,
} from '../data/happeningHyderabadTopStories'

function StoryCardImage({ src }) {
  const [failed, setFailed] = useState(false)
  const onError = useCallback(() => setFailed(true), [])

  if (failed) {
    return (
      <div className="rw-hh-story-thumb rw-hh-story-thumb--placeholder" aria-hidden>
        <img src="/happeninghyderabad/hh-logo.png" alt="" className="rw-hh-story-placeholder-logo" />
        <span className="rw-hh-story-placeholder-text">Happening Hyderabad</span>
      </div>
    )
  }

  return (
    <div className="rw-hh-story-thumb">
      <img src={src} alt="" loading="lazy" decoding="async" onError={onError} />
    </div>
  )
}

function storyCategory(story) {
  if (story.contentType) return story.contentType
  if (story.featured) return HH_TOP_STORIES_COPY.featuredBadge
  return 'LinkedIn'
}

function StoryCard({ story }) {
  const stats = formatHhStatsLine(story)
  const dateLabel = formatHhPostDate(story.date)
  const category = storyCategory(story)

  return (
    <a
      className="rw-hh-story-card"
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${story.title}. ${stats}. View on LinkedIn`}
    >
      <StoryCardImage src={story.image} />
      <div className="rw-hh-story-body">
        <span className="rw-hh-story-meta">
          <span className="rw-hh-story-badge">{category}</span>
          {dateLabel ? <span className="rw-hh-story-date">{dateLabel}</span> : null}
        </span>
        <h3 className="rw-hh-story-title">{story.title}</h3>
        <p className="rw-hh-story-stats">{stats}</p>
      </div>
    </a>
  )
}

export default function HappeningHyderabadTopStories() {
  const [tab, setTab] = useState('trending')

  const list = hhTopStories.filter((row) => row.tag === (tab === 'trending' ? 'trending' : 'allTime'))

  return (
    <section id="stories" className="rw-hh-section rw-hh-top-stories" aria-labelledby="hh-top-stories-title">
      <div className="rw-hh-shell">
        <p className="rw-hh-kicker">{HH_TOP_STORIES_COPY.eyebrow}</p>
        <h2 id="hh-top-stories-title" className="rw-hh-section-title">
          Stories from <em>Hyderabad</em>
        </h2>
        <p className="rw-hh-section-lede">{HH_TOP_STORIES_COPY.subtext}</p>

        <div className="rw-hh-tabs" role="tablist" aria-label="Top stories">
          <button
            type="button"
            role="tab"
            id="hh-tab-trending"
            aria-selected={tab === 'trending'}
            aria-controls="hh-tabpanel-stories"
            className={tab === 'trending' ? 'is-active' : ''}
            onClick={() => setTab('trending')}
          >
            {HH_TOP_STORIES_COPY.tabTrending}
          </button>
          <button
            type="button"
            role="tab"
            id="hh-tab-alltime"
            aria-selected={tab === 'allTime'}
            aria-controls="hh-tabpanel-stories"
            className={tab === 'allTime' ? 'is-active' : ''}
            onClick={() => setTab('allTime')}
          >
            {HH_TOP_STORIES_COPY.tabAllTime}
          </button>
        </div>

        <div
          id="hh-tabpanel-stories"
          role="tabpanel"
          aria-labelledby={tab === 'trending' ? 'hh-tab-trending' : 'hh-tab-alltime'}
          className="rw-hh-story-grid"
        >
          {list.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </div>
    </section>
  )
}
