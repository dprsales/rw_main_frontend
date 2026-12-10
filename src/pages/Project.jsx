import { useEffect, useState } from 'react'
import projectHeroImage from '../assets/site/projects-hero.jpeg'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import CountUp from '../components/CountUp'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import Header from '../components/Header'
import Reveal from '../components/Reveal'
import RiseText from '../components/RiseText'
import Seo from '../components/Seo'
import { BookButton } from '../components/BookingModal'
import { useParallax } from '../hooks/useParallax'
import { useTilt } from '../hooks/useTilt'
import { fetchProject, flattenGallery, projectImage } from '../data/projects'
import { SITE, projectArea, projectDescription, projectSeo } from '../data/seo-config'
import { AREAS } from '../data/areas'
import { PROJECT_FOOTER_LINKS, cinzel, mono, text } from '../theme'
import { fs, body, container, ctaInk, eyebrow, pageHeading, sectionRule } from '../styles'
import { useLang } from '../i18n/LangProvider'

/* Project pages use Poppins throughout, matching the area pages. Light weight stands in for the old serif. */
const heading = "'Poppins', system-ui, -apple-system, sans-serif"

/* ₹9,500 → "₹9,500". The API gives a plain number. */
const rupees = (n) => (typeof n === 'number' ? `₹${n.toLocaleString('en-IN')}` : n)

/* Break a sentence into `n` roughly balanced lines; the last line takes the copper accent. */
function splitLines(str, n = 3) {
  const words = String(str || '').trim().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const per = Math.ceil(words.length / n)
  const lines = []
  for (let i = 0; i < words.length; i += per) lines.push(words.slice(i, i + per).join(' '))
  return lines.map((textLine, i) => ({
    text: i === lines.length - 1 ? textLine : textLine + ' ',
    // Cinzel has no italic cut — keep the last line copper only.
    italic: false,
    copper: i === lines.length - 1,
  }))
}

/* Parse an API stat string into an animatable value; only clean integers count up. */
/* A stat is "wordy" when the API sends a phrase (Elegant Architecture) rather than a figure (4.05, 666). */
const isWordyStat = (raw) => { const t = String(raw ?? '').trim(); return t.length > 12 || !/\d/.test(t) }

function StatValue({ raw }) {
  const m = String(raw ?? '').match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/)
  const wordy = isWordyStat(raw)
  const style = wordy
    ? { fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(20px,1.9vw,28px)'), lineHeight: 1.18, letterSpacing: '-.015em', color: 'var(--copper)', overflowWrap: 'anywhere' }
    : { fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(30px,4.2vw,58px)'), lineHeight: .95, letterSpacing: '-.02em', color: 'var(--copper)' }
  if (wordy) return <div style={style}>{raw}</div>
  if (m) {
    const prefix = m[1] || ''
    const numStr = m[2]
    const suffix = m[3] || ''
    const isInteger = !numStr.includes('.')
    if (isInteger) {
      const to = parseInt(numStr.replace(/,/g, ''), 10)
      return <div style={style}><CountUp to={to} prefix={prefix} suffix={suffix} duration={1800} /></div>
    }
  }
  return <div style={style}>{raw}</div>
}

/** A titled section wrapper - eyebrow, big heading, then children. */
function Section({ id, eyebrow: kicker, title, intro, chip = false, bleed = false, children }) {
  // API heading fields vary from a tight headline to a full paragraph; long titles drop to prose scale.
  const isParagraph = typeof title === 'string' && title.trim().length > 72
  const titleStyle = isParagraph
    ? { fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(18px,1.7vw,23px)'), letterSpacing: '-.005em', lineHeight: 1.5, color: 'var(--ink)', maxWidth: '34em' }
    : { fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(28px,3vw,40px)'), letterSpacing: '-.02em', lineHeight: 1.12, color: 'var(--ink)', maxWidth: '16em' }
  return (
    <section id={id} style={{ ...sectionRule, ...(chip ? { background: 'var(--chip)' } : {}) }}>
      <div className="rw-pad" style={{ ...container, padding: 'var(--rw-sy-lg) 40px' }}>
        {(kicker || title) && (
          <Reveal style={{ marginBottom: 'clamp(24px,3.2vw,44px)' }}>
            {kicker && <div style={{ ...eyebrow, marginBottom: 18 }}>{kicker}</div>}
            {title && (
              // maxWidth in `em` scales with the heading's own font, not the base 16px.
              <h2 style={titleStyle}>
                {title}
              </h2>
            )}
            {intro && <p style={{ ...body, marginTop: 24, maxWidth: '38em' }}>{intro}</p>}
          </Reveal>
        )}
        {bleed ? <div className="rw-bleed">{children}</div> : children}
      </div>
    </section>
  )
}

function ProjectHero({ hero, details, name }) {
  const { t } = useLang()
  const { targetRef, targetStyle, container: parallax } = useParallax({ strength: 22 })

  const sideImage = projectImage(hero?.projectimage) || projectImage(hero?.backgroundimage)

  /* Mobile stage behind the cutout: always the site sky plate, never the villa/property photo. */
  const stageBg = projectHeroImage

  const logo = projectImage(hero?.projectlogo)

  const bhk = details?.bhk?.length
    ? `${details.bhk.join(', ')} BHK`
    : null

  const sqft = details?.sqft?.length
    ? `${details.sqft.join(' – ')} sq.ft.`
    : null

  const lines = splitLines(hero?.h1, 3)

  const facts = [
    ['CONFIGURATION', bhk],
    ['SIZES', sqft],
    // ['PRICE', details?.sftPrice ? `${rupees(details.sftPrice)}/sq.ft.` : null],
    ['UNITS', details?.units],
    ['TOWERS', details?.towers],
  ].filter(([, value]) => value)

  return (
    <section className={`rw-projx-hero${sideImage ? ' rw-projx-hero--has-render' : ''}`} {...parallax}>

      {/* Background */}
      <div aria-hidden className="rw-projx-kb">
        <div
          ref={targetRef}
          style={{
            ...targetStyle,
            width: '100%',
            height: '100%',
          }}
        >
          <img
            src={projectHeroImage}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        <div className="rw-projx-kb-veil" aria-hidden />
      </div>

      {/* Project render: cutout on sky (desktop) or on its own image stage (mobile). */}
      {sideImage && (
        <div aria-hidden className="rw-projx-render">
          <img className="rw-projx-render-bg" src={stageBg} alt="" />
          <div className="rw-projx-render-bg-veil" />
          <img className="rw-projx-render-cut" src={sideImage} alt="" />
        </div>
      )}

      {/* Sits above the render so a full scene cannot wash out the type. */}
      <div aria-hidden className="rw-projx-scrim" />

      {/* Main content */}
      <div className="rw-pad rw-projx-content">
        <div className="rw-projx-grid">

          {/* LEFT CONTENT */}
          <div className="rw-projx-main">

            {(hero?.loc || details?.location) && (
              <div
                className="rw-projx-in rw-projx-loc"
                style={{
                  ...eyebrow,
                  letterSpacing: '.2em',
                  fontFamily: "'Poppins', system-ui, sans-serif",
                  marginTop: 0,
                  color: 'var(--copper)',
                  animationDelay: '.08s',
                }}
              >
                {(hero?.loc || details?.location).trim()}
                {details?.propertyType
                  ? ` · ${details.propertyType}`
                  : ''}
              </div>
            )}

            {/* Project Logo. The logo is an image, so the page H1 (name + area) is screen-reader text. */}
            {logo ? (
              <>
              <h1 className="sr-only">{name}{projectArea(hero?.loc, details?.location) ? `, ${projectArea(hero?.loc, details?.location)}` : ''}</h1>
              <div
                className="rw-projx-in rw-projx-logo"
                style={{
                  marginTop: 24,
                  animationDelay: '.14s',
                }}
              >
                {/* Bounding box, not a fixed height: wide wordmarks are width-capped so the
                    headline stays dominant, square badges are height-capped so they stay legible. */}
                <img
                  src={logo}
                  alt={name}
                  className="rw-projx-logo-img"
                />
              </div>
              </>
            ) : (
              <h1
                className="rw-projx-in"
                style={{
                  marginTop: 20,
                  fontFamily: heading, fontWeight: 300,
                  fontWeight: 400,
                  fontSize: fs('clamp(48px, 8vw, 110px)'),
                  lineHeight: .92,
                  letterSpacing: '-.02em',
                  color: '#F2EFE9',
                  maxWidth: '8em',
                }}
              >
                {name}
              </h1>
            )}

            {/* Hero Heading */}
            {lines.length > 0 && (
              <h2 className="rw-projx-headline">
                <RiseText
                  lines={lines}
                  block
                  baseDelay={0.2}
                  step={0.12}
                />
              </h2>
            )}

            {/* Facts */}
            {facts.length > 0 && (
              <div
                className="rw-projx-in rw-projx-facts"
                style={{ animationDelay: '.5s' }}
              >
                {facts.map(([label, value]) => (
                  <div key={label} className="rw-projx-fact">
                    {/* Poppins, not Cormorant: the values are mostly digits, and Cormorant's
                        old-style figures sit at uneven heights (2, 2.5, 3, 3.5 / 1085 – 2615). */}
                    <div className="rw-projx-fact-value">
                      {value}
                    </div>

                    <div className="rw-projx-fact-label">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div
              className="rw-projx-in rw-projx-cta"
              style={{ animationDelay: '.6s' }}
            >
              <BookButton
                to="/realty/form"
                interest="RW Realty mandate"
                specular
                className="rw-projx-enquire"
              >
                Enquire now
              </BookButton>

              {(hero?.rera || details?.ocReceived) && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    flexWrap: 'wrap',
                  }}
                >
                  {details?.ocReceived && (
                    <span
                      title="Occupancy certificate"
                      style={{
                        display: 'inline-block',
                        fontFamily: mono,
                        fontSize: fs('10px'),
                        letterSpacing: '.14em',
                        textTransform: 'uppercase',
                        lineHeight: 1,
                        color: '#1a1408',
                        background: 'var(--copper)',
                        padding: '6px 10px',
                      }}
                    >
                      OC received
                    </span>
                  )}
                  {hero?.rera && (
                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: fs('11px'),
                        letterSpacing: '.12em',
                        color: 'rgba(234,241,249,.6)',
                      }}
                    >
                      RERA {hero.rera}
                    </span>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="rw-projx-cue"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 22,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          color: 'rgba(234,241,249,.7)',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: fs('9px'),
            letterSpacing: '.22em',
          }}
        >
          SCROLL
        </span>

        <span
          style={{
            width: 1,
            height: 30,
            background:
              'linear-gradient(rgba(234,241,249,.7), transparent)',
          }}
        />
      </div>

    </section>
  )
}

/** Large tilting feature image. */
function FeatureImage({ src, alt, ratio = '4/5' }) {
  const tilt = useTilt({ max: 4 })
  return (
    <Reveal delay={120} className="rw-frame" style={{ position: 'relative' }}>
      <div className="rw-feature-img" ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} style={{ ...tilt.style, aspectRatio: ratio, border: '1px solid var(--line)', overflow: 'hidden', background: 'var(--chip)' }}>
        <img src={src} alt={alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </Reveal>
  )
}

/** The built area page this project belongs to, matched on its locality text. */
function areaFor(locationText) {
  const lower = String(locationText || '').toLowerCase()
  return Object.values(AREAS).find((a) => a.match.some((k) => lower.includes(k))) || null
}

function ProjectCrumbs({ name, area, fromArea }) {
  const navigate = useNavigate()
  const link = { color: 'var(--faded)', textDecoration: 'none' }
  const cameFromArea = Boolean(area && fromArea && fromArea.split('?')[0] === area.route)
  const back = area
    ? { label: `Back to ${area.name}`, to: area.route }
    : { label: 'Back to all projects', to: '/projects' }
  return (
    <nav aria-label="Breadcrumb" className="rw-pad" style={{ ...container, fontFamily: "'Poppins', system-ui, sans-serif", paddingTop: 'clamp(20px, 2.4vw, 32px)', paddingBottom: 'clamp(12px, 1.6vw, 20px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px 24px', fontSize: 13, color: 'var(--faded)' }}>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Link to="/" style={link}>Home</Link><span aria-hidden>/</span>
        <Link to="/areas" style={link}>Areas</Link><span aria-hidden>/</span>
        {area && (<><Link to={area.route} style={link}>{area.name}</Link><span aria-hidden>/</span></>)}
        <span aria-current="page" style={{ color: 'var(--ink)' }}>{name}</span>
      </span>
      {cameFromArea ? (
        <button type="button" onClick={() => navigate(-1)} style={{ ...link, background: 'none', border: 0, padding: 0, cursor: 'pointer', font: 'inherit', color: 'var(--copper)' }}>
          ← {back.label}
        </button>
      ) : (
        <Link to={back.to} style={{ ...link, color: 'var(--copper)' }}>← {back.label}</Link>
      )}
    </nav>
  )
}

export default function Project() {
  const { slug } = useParams()
  const { state: navState } = useLocation()
  const [data, setData] = useState(null)
  const [state, setState] = useState('loading') // loading | ready | error

  useEffect(() => {
    let alive = true
    setState('loading')
    setData(null)
    fetchProject(slug)
      .then((json) => { if (alive) { setData(json); setState('ready') } })
      .catch(() => { if (alive) setState('error') })
    return () => { alive = false }
  }, [slug])

  const name = data?.projectdetails?.title?.trim() || data?.herosection?.h1 || 'Project'
  const area = projectArea(data?.herosection?.loc, data?.projectdetails?.location)
  const summary = data?.aboutsection?.des || data?.projectdetails?.description

  return (
    <>
      {data ? (
        <Seo
          {...projectSeo({ title: name, area })}
          description={projectDescription({ name, area, summary, details: data?.projectdetails })}
          jsonLd={[{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
              { '@type': 'ListItem', position: 2, name: 'Areas', item: `${SITE.url}/areas` },
              ...(areaFor(area) ? [{ '@type': 'ListItem', position: 3, name: areaFor(area).name, item: `${SITE.url}${areaFor(area).route}` }] : []),
              { '@type': 'ListItem', position: areaFor(area) ? 4 : 3, name, item: `${SITE.url}/projects/${slug}` },
            ],
          }]}
        />
      ) : null}
      <Header />

      {state === 'loading' && (
        <div className="rw-pad" style={{ ...container, minHeight: '80vh', display: 'grid', placeItems: 'center', padding: '120px 40px' }}>
          <div style={{ ...eyebrow, color: 'var(--faded)' }}>LOADING PROJECT…</div>
        </div>
      )}

      {state === 'error' && (
        <div className="rw-pad" style={{ ...container, minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 22, padding: '120px 40px' }}>
          <div style={{ ...eyebrow }}>PROJECT UNAVAILABLE</div>
          <h1 style={{ ...pageHeading, fontSize: fs('clamp(34px,5vw,64px)'), letterSpacing: '-.02em', maxWidth: '13em' }}>
            We couldn’t load this project right now.
          </h1>
          <p style={{ ...body, maxWidth: '32em' }}>The listing may have moved, or the connection dropped. Explore the full portfolio, or reach out and we’ll send the details directly.</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
            <Link to="/about" style={ctaInk}>About us</Link>
            <BookButton to="/realty/form" interest="RW Realty mandate" specular>Request details</BookButton>
          </div>
        </div>
      )}

      {state === 'ready' && data && <ProjectCrumbs name={name} area={areaFor(area)} fromArea={navState?.fromArea} />}
      {state === 'ready' && data && <ProjectBody data={data} name={name} />}

      <Footer chip links={PROJECT_FOOTER_LINKS} />
    </>
  )
}

function ProjectBody({ data, name }) {
  const { projectdetails: details, herosection: hero, aboutsection: about, gallerysection: gallery, layout, floorplans, amenities, connectedliving: connect } = data

  const aboutImages = (about?.images || []).map((x) => projectImage(x.img)).filter(Boolean)
  const aboutStats = about?.highlights || []
  const interior = flattenGallery(gallery?.interior).map(projectImage).filter(Boolean)
  const exterior = flattenGallery(gallery?.exterior).map(projectImage).filter(Boolean)
  const exteriorLabels = gallery?.exteriorLabels || []
  const interiorLabels = gallery?.interiorLabels || []
  const galleryItems = [
    ...exterior.map((src, i) => ({
      src,
      title: exteriorLabels[i] || 'The grounds',
      wide: i === 0,
    })),
    ...interior.map((src, i) => ({
      src,
      title: interiorLabels[i] || 'Inside the home',
    })),
  ]
  const layoutImg = projectImage(layout?.img)
  const amenityItems = amenities?.data || []
  const connectImg = projectImage(connect?.locationimage)
  const connectGroups = connect?.data || []
  const floorplanUnits = floorplans?.data || []
  const closingImg = exterior[0] || projectImage(hero?.projectimage) || projectImage(hero?.backgroundimage)

  return (
    <>
      <ProjectHero hero={hero} details={details} name={name} />

      {/* About + oversized stat band */}
      {(about?.des || details?.description || aboutStats.length > 0) && (
        <Section id="about" eyebrow="THE RESIDENCE" title={`About ${name}.`}>
          <div className="rw-split" style={{ display: 'grid', gridTemplateColumns: aboutImages.length ? '1.05fr .95fr' : '1fr', gap: 'clamp(36px,6vw,80px)', alignItems: 'start' }}>
            <Reveal as="p" style={{ fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(16px,1.4vw,19px)'), lineHeight: 1.75, letterSpacing: 0, color: 'var(--faded)', maxWidth: '38em' }}>
              {about?.des || details?.description}
            </Reveal>
            {aboutImages[0] && <FeatureImage src={aboutImages[0]} alt={name} ratio="1/1" />}
          </div>

          {aboutStats.length > 0 && (
            <div className={`rw-projx-stats${aboutStats.length === 5 || (aboutStats.length > 4 && aboutStats.length % 3 === 0) ? ' rw-projx-stats--3' : ''}${aboutStats.length > 4 ? ' rw-projx-stats--rows' : ''}`} style={{ marginTop: 'clamp(48px,6vw,80px)' }}>
              {aboutStats.map((s, i) => (
                <Reveal key={i} delay={(i % 4) * 100} className="rw-projx-stat">
                  <StatValue raw={s.h1} />
                  <div style={isWordyStat(s.h1)
                    ? { fontFamily: heading, fontWeight: 300, fontSize: fs('14px'), lineHeight: 1.65, letterSpacing: 0, color: 'var(--faded)', marginTop: 12, maxWidth: '30em' }
                    : { ...eyebrow, fontSize: fs('10px'), color: 'var(--faded)', marginTop: 16 }}>{s.d1}</div>
                </Reveal>
              ))}
            </div>
          )}

          {aboutImages.length > 1 && (
            <div className="rw-proj-about-imgs" style={{ marginTop: 'clamp(36px,4.4vw,56px)', display: 'grid', gridTemplateColumns: `repeat(${Math.min(aboutImages.length - 1, 3)}, 1fr)`, gap: 'clamp(12px,1.6vw,20px)' }}>
              {aboutImages.slice(1).map((src, i) => (
                <Reveal key={src} delay={(i % 3) * 90} className="rw-figure" style={{ aspectRatio: '16/10', maxHeight: 420, border: '1px solid var(--line)', overflow: 'hidden' }}>
                  <img src={src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
                </Reveal>
              ))}
            </div>
          )}
        </Section>
      )}

      {/* Design / layout */}
      {(layout?.highlights?.length || layoutImg) && (
        <Section id="layout" chip eyebrow="THE DESIGN" title={layout?.d1}>
          <div className="rw-split" style={{ display: 'grid', gridTemplateColumns: layoutImg ? '.5fr .5fr' : '1fr', gap: 'clamp(36px,6vw,72px)', alignItems: 'center' }}>
            {layoutImg && (
              <Reveal className="rw-frame" style={{ border: '1px solid var(--line)', overflow: 'hidden', background: 'var(--bg)' }}>
                <img src={layoutImg} alt={`${name} master layout`} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </Reveal>
            )}
            <div>
              {(layout?.highlights || []).map((h, i) => (
                <Reveal key={i} delay={(i % 8) * 60} style={{ display: 'flex', gap: 20, padding: 'clamp(16px,1.8vw,22px) 0', borderTop: '1px solid var(--line)' }}>
                  <span style={{ fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(20px,2vw,26px)'), color: 'var(--copper)', flexShrink: 0, lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontFamily: text, fontWeight: 300, fontSize: fs('clamp(15px,1.6vw,18px)'), lineHeight: 1.5, color: 'var(--ink)' }}>{h}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Gallery - full-bleed */}
      {galleryItems.length > 0 && (
        <Section id="gallery" eyebrow="GALLERY" title="Inside &amp; out.">
          <Gallery items={galleryItems} />
        </Section>
      )}

      {/* Floor plans */}
      {floorplanUnits.length > 0 && (
        <Section id="floorplans" chip eyebrow="FLOOR PLANS" title="Unit plans &amp; configurations.">
          <div className="rw-proj-floorplans" style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(floorplanUnits.length, 3)}, 1fr)`, gap: 'clamp(18px,2.4vw,30px)' }}>
            {floorplanUnits.map((u, i) => {
              const img = projectImage(u.floorplanimage)
              return (
                <Reveal key={u.gid || i} delay={(i % 3) * 100} className="rw-figure" style={{ border: '1px solid var(--line)', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
                  {img && (
                    <div style={{ aspectRatio: '1/1', overflow: 'hidden', background: '#fff' }}>
                      <img src={img} alt={`Unit ${u.gid} floor plan`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
                    </div>
                  )}
                  <div style={{ padding: 'clamp(20px,2.2vw,28px)', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(22px,2.2vw,28px)'), color: 'var(--ink)' }}>{u.bhk} BHK</div>
                      {u.facing && <div style={{ ...eyebrow, fontSize: fs('13px'), letterSpacing: '.1em', color: 'var(--faded)', marginTop: 10 }}>{String(u.facing).toUpperCase()} FACING</div>}
                    </div>
                    {u.sft && <div style={{ fontFamily: mono, fontSize: fs('13px'), letterSpacing: '.06em', color: 'var(--copper)' }}>{u.sft} sq.ft.</div>}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Section>
      )}

      {/* Amenities */}
      {amenityItems.length > 0 && (
        <Section id="amenities" eyebrow="AMENITIES" title="Life above the city." intro={amenities?.d1}>
          <div className="rw-proj-amenities" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 'clamp(12px,1.4vw,18px)' }}>
            {amenityItems.map((a, i) => {
              const logo = projectImage(a.logo)
              return (
                <Reveal key={i} delay={(i % 6) * 60} className="rw-projx-amenity" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, padding: 'clamp(28px,3vw,40px) 16px', border: '1px solid var(--line)', background: 'var(--card)' }}>
                  {logo && (
                   <div
  style={{
    width: 46,
    height: 46,
    display: 'grid',
    placeItems: 'center',
    background: 'transparent',
  }}
>
  <img
    className="rw-projx-amenity-icon"
    src={logo}
    alt=""
    style={{
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain',
      background: 'transparent',
      transition: 'transform .4s ease',
    }}
  />
</div>
                  )}
                  <span className="rw-projx-amenity-label" style={{ fontFamily: mono, fontSize: fs('11px'), letterSpacing: '.12em', color: 'var(--ink)', lineHeight: 1.4, transition: 'color .4s ease' }}>{(a.h1 || '').trim()}</span>
                </Reveal>
              )
            })}
          </div>
        </Section>
      )}

      {/* Connected living */}
      {(connectGroups.length > 0 || connectImg) && (
        <Section id="connectivity" chip eyebrow="CONNECTED LIVING" title="Everything, minutes away.">
          <div className="rw-split" style={{ display: 'grid', gridTemplateColumns: connectImg ? '.5fr .5fr' : '1fr', gap: 'clamp(36px,6vw,72px)', alignItems: 'start' }}>
            {connectImg && (
              <Reveal className="rw-frame" style={{ border: '1px solid var(--line)', overflow: 'hidden', background: 'var(--bg)' }}>
                <img src={connectImg} alt={`${name} location`} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </Reveal>
            )}
            <div style={{ display: 'grid', gap: 'clamp(26px,3.4vw,40px)' }}>
              {connectGroups.map((g, gi) => (
                <Reveal key={gi} delay={(gi % 4) * 90}>
                  <div style={{ ...eyebrow, marginBottom: 16 }}>{g.type}</div>
                  <ul style={{ listStyle: 'none' }}>
                    {(g.data || []).map((p, pi) => (
                      <li key={pi} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '13px 0', borderTop: '1px solid var(--line)' }}>
                        <span style={{ fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(16px,1.7vw,19px)'), color: 'var(--ink)' }}>{p.h1}</span>
                        {p.time != null && <span style={{ fontFamily: mono, fontSize: fs('12px'), letterSpacing: '.06em', color: 'var(--copper)', flexShrink: 0 }}>{p.time} min</span>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Closing CTA - full-bleed image with the invitation over it */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>
        {closingImg && (
          <div aria-hidden style={{ position: 'absolute', inset: 0 }}>
            <img src={closingImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,10,9,.72), rgba(11,10,9,.86))' }} />
          </div>
        )}
        <div className="rw-pad" style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', padding: 'var(--rw-sy-lg) 40px', textAlign: 'center' }}>
          <Reveal as="h2" style={{ fontFamily: heading, fontWeight: 300, fontSize: fs('clamp(34px,5vw,68px)'), lineHeight: 1.04, letterSpacing: '-.02em', color: '#F2EFE9', maxWidth: '15em', margin: '0 auto' }}>
Let’s connect and discover if {name} feels like home.
</Reveal>
          <Reveal delay={140} style={{ marginTop: 44 }}>
            <BookButton
              to="/realty/form"
              interest="RW Realty mandate"
              specular
            >Enquire now</BookButton>
          </Reveal>
        </div>
      </section>
    </>
  )
}
