import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { matchTopics } from '../data/carousel-topic-words'
import { mono } from '../theme'
import { fs } from '../styles'

/**
 * One box for both jobs: type to search cover lines, and the same box suggests topics
 * (by name or by everyday words such as "price" or "whatsapp"). A picked topic sits in
 * the box as a gold chip, so topics are never listed twice on the page.
 */
export default function TopicSearch({ t, query, onQuery, topic, onTopic, topics, onOpenChange }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const wrap = useRef(null)
  const input = useRef(null)
  const listId = useId()

  const options = useMemo(
    () => matchTopics(topics.filter((tp) => tp.name !== topic), query),
    [topics, topic, query],
  )

  useEffect(() => { setActive(0) }, [query, open])

  // Open only when it has something to offer: all topics on an empty box, or topics that fit the words.
  // No fitting topic: stay closed, the cards below already show the title matches.
  const showList = open && topics.length > 0 && (!query.trim() || options.length > 0)
  useEffect(() => { onOpenChange?.(showList) }, [showList, onOpenChange])

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  function pick(name) {
    onTopic(name)
    onQuery('') // the words were only to find the topic; keeping them would narrow it to nothing
    setOpen(false)
    input.current?.focus()
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open) setOpen(true)
      else setActive((i) => Math.min(i + 1, options.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      if (open && options[active] && query.trim()) {
        e.preventDefault()
        pick(options[active].name)
      } else {
        setOpen(false)
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
    } else if (e.key === 'Backspace' && !query && topic !== 'all') {
      onTopic('all')
    }
  }

  const hasTopic = topic !== 'all'
  const typed = query.trim()

  return (
    <div className={`rw-cl-tsearch${showList ? ' is-open' : ''}`} ref={wrap}>
      <div className="rw-cl-search rw-cl-tsearch-box" onClick={() => input.current?.focus()}>
        <Search size={16} strokeWidth={1.7} aria-hidden="true" />
        {hasTopic && (
          <span className="rw-cl-tchip">
            <span>{topic}</span>
            <button
              type="button"
              aria-label={t('cl.topicClear', { topic })}
              onClick={(e) => { e.stopPropagation(); onTopic('all'); input.current?.focus() }}
            >
              <X size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </span>
        )}
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label={t('cl.search')}
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && options[active] ? `${listId}-${active}` : undefined}
          value={query}
          onChange={(e) => { onQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={hasTopic ? t('cl.searchInTopic') : t('cl.searchPh')}
          style={{ fontFamily: mono, fontSize: fs('13px') }}
        />
      </div>

      {showList && (
        <div className="rw-cl-tpanel">
          <p className="rw-cl-thead">
            {typed ? t('cl.topicMatches') : t('cl.topicBrowse')}
          </p>
          <ul id={listId} role="listbox" aria-label={t('cl.topic')} className="rw-cl-tlist">
            {options.map((op, i) => (
              <li
                key={op.name}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={`rw-cl-topt${i === active ? ' is-active' : ''}`}
                onPointerDown={(e) => e.preventDefault()}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(op.name)}
              >
                <span className="rw-cl-tname">{op.name}</span>
                {op.hint && <span className="rw-cl-thint">{t('cl.topicHint', { word: op.hint })}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
