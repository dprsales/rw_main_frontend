/**
 * Rajiv's Notes (/notes).
 *
 * Short notes in Rajiv Williams' own words, taken from his LinkedIn posts, grouped by who they
 * help: buyers, site visits, sales teams, developers. Each note is a question (our heading),
 * his opening line, a few lines of his text and a link to the original post.
 * The two newsletters sit in the hero so readers can subscribe; their long essays stay on /articles.
 *
 * Every note is in the page and in FAQ structured data, so search and AI tools can quote it.
 */
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import { ctaCopper } from '../styles'
import { ALL_NOTES, NEWSLETTERS, NOTE_TOPICS } from '../data/notes'
import { ROUTE_H1 } from '../data/seo-config'
import { FOOTER_LINKS } from '../theme'
import { WhatsAppIcon, whatsappHref } from './AreaPage'
import './area-page.css'
import './projects-index.css'
import './reviews-page.css'
import './notes-page.css'

const ROUTE = '/notes'
const SITE = 'https://www.rajivwilliams.com'

const tw = {
  wrap: 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10',
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--copper)]',
}
const cx = (...a) => a.filter(Boolean).join(' ')

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const dateLabel = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}` }
const plain = (block) => (typeof block === 'string' ? block : block.list.join(' '))

/** FAQ structured data: one question per note, answered by Rajiv Williams. Built once. */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  name: "Rajiv's Notes",
  url: `${SITE}${ROUTE}`,
  mainEntity: ALL_NOTES.map((n) => ({
    '@type': 'Question',
    name: n.q,
    url: `${SITE}${ROUTE}#${n.id}`,
    acceptedAnswer: {
      '@type': 'Answer',
      text: [n.lead, ...n.body.map(plain)].join(' '),
      dateCreated: n.date,
      url: n.post,
      author: { '@type': 'Person', name: 'Rajiv Williams', url: `${SITE}/about` },
    },
  })),
}

function Body({ blocks }) {
  return blocks.map((b, i) =>
    typeof b === 'string' ? (
      <p key={i} className="rn-p">{b}</p>
    ) : (
      <ul key={i} className="rn-list">
        {b.list.map((li) => <li key={li}>{li}</li>)}
      </ul>
    ),
  )
}

function Note({ n }) {
  return (
    <article id={n.id} className="rn-note" aria-labelledby={`${n.id}-q`}>
      <h3 id={`${n.id}-q`} className="rn-q">{n.q}</h3>
      <p className="rn-lead">{n.lead}</p>
      <Body blocks={n.body} />
      <footer className="rn-meta">
        <time dateTime={n.date}>{dateLabel(n.date)}</time>
        <a href={n.post} target="_blank" rel="noopener noreferrer" className={cx('rn-src', tw.focus)} aria-label={`Read "${n.q}" on LinkedIn (opens in a new tab)`}>
          Original post on LinkedIn <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
        </a>
      </footer>
    </article>
  )
}

export default function NotesPage() {
  const wa = whatsappHref("Hi Team RW, I read Rajiv's Notes on your website and would like to talk to Rajiv Williams.")

  return (
    <div className="rw-area rw-pi font-poppins">
      <Seo route={ROUTE} jsonLd={JSON_LD} />
      <Header />

      <main>
        {/* 1. Hero: what the notes are, left; his two newsletters to subscribe to, right */}
        <section className="rv-hero">
          <div className={cx(tw.wrap, 'pt-3')}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-poppins text-[13px] text-[var(--faded)]">
              <Link to="/" className={cx('inline-flex min-h-[44px] items-center rounded-sm text-[var(--faded)] no-underline hover:text-[var(--copper)]', tw.focus)}>Home</Link><span aria-hidden>›</span>
              <span aria-current="page" className="text-[var(--ink)]">Rajiv&apos;s Notes</span>
            </nav>

            <div className="rv-hero-grid rn-hero-grid">
              <div>
                <h1 className="rv-title">
                  <span className="sr-only">{ROUTE_H1[ROUTE]}. </span>
                  <span aria-hidden>Rajiv&apos;s Notes</span>
                </h1>
                <p className="rv-lede rv-hero-lede">
                  Short notes on luxury buyers, site visits and leading sales teams, in Rajiv Williams&apos; own words. Each one answers a question we hear from buyers, sales heads and developers.
                </p>
                <nav aria-label="Topics" className="rn-topics">
                  {NOTE_TOPICS.map((t) => (
                    <a key={t.id} href={`#${t.id}`} className={cx('rn-topic', tw.focus)}>{t.title}</a>
                  ))}
                </nav>
              </div>

              <aside aria-labelledby="rn-nl-h" className="rn-letters">
                <h2 id="rn-nl-h" className="rn-letters-h">He also writes two newsletters on LinkedIn</h2>
                {NEWSLETTERS.map((nl) => (
                  <div key={nl.name} className="rn-letter">
                    <p className="rn-letter-name">{nl.name}</p>
                    <p className="rn-letter-line">{nl.line}</p>
                    <div className="rn-letter-foot">
                      <span className="rn-letter-readers">{nl.readers}</span>
                      <a href={nl.href} target="_blank" rel="noopener noreferrer" className={cx('rn-subscribe', tw.focus)} aria-label={`Subscribe to ${nl.name} on LinkedIn (opens in a new tab)`}>
                        Subscribe <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden />
                      </a>
                    </div>
                  </div>
                ))}
                <p className="rn-letters-note">
                  Past editions are on <Link to="/articles" className={cx('rn-inline', tw.focus)}>Articles</Link>.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. Notes, one section per topic. Topic name stays in view while you read its notes. */}
        <div className={cx(tw.wrap, 'rn-body')}>
          {NOTE_TOPICS.map((t) => (
            <section key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="rn-topic-sec">
              <div className="rn-side">
                <h2 id={`${t.id}-h`} className="rv-h2">{t.title}</h2>
                <p className="rn-side-line">{t.line}</p>
              </div>
              <div className="rn-notes">
                {t.notes.map((n) => <Note key={n.id} n={n} />)}
              </div>
            </section>
          ))}
        </div>

        {/* 3. Closing CTA: same booking flow as the header, WhatsApp as the second way in */}
        <section className="rw-area-cta mt-14 md:mt-20">
          <div className="rw-area-wrap rw-area-cta-inner">
            <h2 className="rw-area-h2">Want to talk through your project or team?</h2>
            <p className="rw-area-lede">Book a strategy call with Rajiv Williams, or message the team on WhatsApp.</p>
            <div className="rw-area-actions">
              <BookButton interest="Strategy call" source="notes" className="rw-cta" style={{ ...ctaCopper, textTransform: 'uppercase' }}>Book a strategy call</BookButton>
              <CtaButton href={wa} target="_blank" rel="noopener noreferrer" variant="outline">
                <span className="inline-flex items-center gap-2.5 leading-none"><WhatsAppIcon /><span>WhatsApp us</span></span>
              </CtaButton>
            </div>
          </div>
        </section>
      </main>

      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
