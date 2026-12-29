import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './property-enquiry.css'
import heroImage from '../assets/site/hero-rajiv.webp'
import heroCoaching from '../assets/site/hero-slider-coaching.jpeg'
import heroConsulting from '../assets/site/hero-slider-consulting.webp'
import heroRealty from '../assets/site/hero-slider-realty.webp'
import { Lottie } from 'lottie-react'
import peopleGrowthLottie from '../utils/people-growth.json'
import salesSystemLottie from '../utils/sales-system.json'
import endToEndOwnershipLottie from '../utils/end-to-end-ownership.json'
import hraLogo from '../assets/site/logo-hra.png'
import narLogo from '../assets/site/logo-nar.png'
import founderSignature from '../assets/site/founder-sign.png'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import GuidedFinder from '../components/GuidedFinder'
import GlimpsesSection from '../components/GlimpsesSection'
import Seo from '../components/Seo'
import Header from '../components/Header'
import { Skeleton } from 'boneyard-js/react'
import { BookButton } from '../components/BookingModal'
import CtaButton from '../components/CtaButton'
import LogoLoop from '../components/LogoLoop'
import Reveal from '../components/Reveal'
import FoldText from '../components/FoldText'
import StrokeText from '../components/StrokeText'
import SectionHead from '../components/SectionHead'
import SupportCloud from '../components/SupportCloud'
import VideoTestimonialsSection from '../components/VideoTestimonialsSection'
import { useParallax } from '../hooks/useParallax'
import { useInView } from '../hooks/useInView'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { BLOGS, HOME_TESTIMONIALS, WAYS } from '../data/content'
import { LOGO_MAX_H, LOGO_MAX_W, orgLogoLoopItems } from '../data/organisations'
import { useLang } from '../i18n/LangProvider'
import { HOME_FEATURED, featureFirst, fetchBlogsOnce } from '../data/blogs'
import { HOME_FOOTER_LINKS, jost, mono, serif, text } from '../theme'
import { fs,
  body, container, ctaCopper, ctaInk, ctaInline,
  sectionRule,
} from '../styles'



/* Blog posts as Gallery cards, each a link-out; every fifth card runs wide.
   Static set from content.js is the fallback until the live feed responds. */
const withRhythm = (posts) => posts.map((post, i) => ({ ...post, wide: i % 5 === 0 }))
const FALLBACK_BLOG_ITEMS = withRhythm(BLOGS)
const HOME_BLOG_COUNT = 5

/* Mirrors the .rw-gallery card grid so there's zero layout shift when real posts arrive. */
function BlogFeedSkeleton({ count = HOME_BLOG_COUNT }) {
  return (
    <div className="rw-gallery" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`rw-figure${i % 5 === 0 ? ' rw-figure-wide' : ''}`} style={{ border: '1px solid var(--line)', overflow: 'hidden' }}>
          <div className="rw-skel" style={{ aspectRatio: i % 5 === 0 ? '16/9' : '4/3' }} />
          <div style={{ padding: '18px 20px 22px', borderTop: '1px solid var(--line)' }}>
            <div className="rw-skel" style={{ height: 18, width: '85%' }} />
            <div className="rw-skel" style={{ height: 11, width: '40%', marginTop: 12 }} />
          </div>
        </div>
      ))}
    </div>
  )
}

const TESTIMONIAL_KEYS = ['home.t1', 'home.t2', 'home.t3', 'home.t4', 'home.t5']

/** Compact trust strip: same LogoLoop pattern as orgs, one row, pause on hover/focus. */
function VoicesStrip({ t }) {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const logos = useMemo(
    () => HOME_TESTIMONIALS.map((item, i) => ({
      ...item,
      quote: t(TESTIMONIAL_KEYS[i]),
    })),
    [t],
  )

  const renderCard = (item) => (
    <blockquote className="rw-home-voice-card" tabIndex={0}>
      <p className="rw-home-voice-quote">{item.quote}</p>
      <footer className="rw-home-voice-meta">
        <cite className="rw-home-voice-name">{item.name}</cite>
        {item.role ? <span className="rw-home-voice-role">{item.role}</span> : null}
      </footer>
    </blockquote>
  )

  if (reduced) {
    return (
      <div className="rw-home-voices-static" role="region" aria-label={t('home.voices.aria')}>
        {logos.map((item) => (
          <div key={item.name} className="rw-home-voices-static-item">
            {renderCard(item)}
          </div>
        ))}
      </div>
    )
  }

  return (
    <LogoLoop
      logos={logos}
      speed={28}
      direction="left"
      gap={20}
      logoHeight={16}
      hoverSpeed={0}
      fadeOut
      fadeOutColor="var(--bg)"
      ariaLabel={t('home.voices.aria')}
      className="rw-voices-loop"
      renderItem={renderCard}
    />
  )
}

function HeroTitle({ lang, t, slide }) {
  const line1 = slide ? t(`home.slide.${slide.id}.line1`) : t('home.line1')
  const line2 = slide ? t(`home.slide.${slide.id}.line2`) : t('home.line2')
  if (lang === 'te') {
    return (
      <>
        <span className="rw-hero-te-line">{line1}</span>
        <span className="rw-hero-te-line is-accent">{line2}</span>
      </>
    )
  }
  return (
    <>
      <StrokeText
        key={`${slide?.id || 'lead'}-1`}
        text={line1}
        strokeColor="#F2EFE9"
        fillColor="#F2EFE9"
        strokeWidth={1.1}
        drawDuration={1.4}
        fillDelay={0.1}
        stagger={0.02}
        trigger="mount"
        fillMode="wipe"
        fontSize={78}
        fontWeight={400}
        letterSpacing={-1}
        className="rw-hero-stroke-line"
      />
      <StrokeText
        key={`${slide?.id || 'lead'}-2`}
        text={line2}
        strokeColor="#E8C97A"
        fillColor="#C39B53"
        strokeWidth={1.1}
        drawDuration={1.4}
        fillDelay={0.1}
        stagger={0.02}
        trigger="mount"
        fillMode="wipe"
        fontSize={78}
        fontWeight={400}
        letterSpacing={-1}
        reverse
        className="stroke-text--italic rw-hero-stroke-line"
        style={{ marginTop: 0 }}
      />
    </>
  )
}

function WayMedia({ cover }) {
  const lottieRef = useRef(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (!cover.lottie) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [cover.lottie])

  useEffect(() => {
    if (!cover.lottie || reduced) return undefined
    const onVisibility = () => {
      const instance = lottieRef.current
      if (!instance) return
      if (document.hidden) instance.pause()
      else instance.play()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [cover.lottie, reduced])

  if (cover.lottie) {
    return (
      <span className="rw-way-media is-lottie">
        <span className="sr-only">{cover.alt}</span>
        {reduced ? (
          <Lottie
            lottieRef={lottieRef}
            src={cover.lottie}
            loop={false}
            autoplay={false}
            className="rw-way-lottie"
            aria-hidden
          />
        ) : (
          <Lottie
            lottieRef={lottieRef}
            src={cover.lottie}
            loop
            autoplay
            className="rw-way-lottie"
            aria-hidden
          />
        )}
      </span>
    )
  }

  return (
    <span className="rw-way-media">
      <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
    </span>
  )
}

/** Infographic covers for the three service cards, in WAYS order. */
const WAY_COVERS = [
  {
    lottie: peopleGrowthLottie,
    alt: 'People Growth: Listen, Advise, Negotiate, Close',
  },
  {
    lottie: salesSystemLottie,
    alt: 'Sales System: Audit, Design, Implement, Scale',
  },
  {
    lottie: endToEndOwnershipLottie,
    alt: 'End-to-End Ownership: Leads through Closure',
  },
]

/** Rajiv's gold signature at the end of the hero meta row, beside the HRA/NAR
 *  logos — reuses the exact Realty signature reveal (same "draw-on" sweep). */
function FounderSignature() {
  const [ref, inView] = useInView({ rootMargin: '0px 0px -10% 0px' })
  return (
    <div className="rw-hero-sign">
      <span ref={ref} className={`rw-realty-signature-reveal${inView ? ' is-drawn' : ''}`}>
        <img className="rw-realty-signature" src={founderSignature} alt="Rajiv Williams" />
      </span>
    </div>
  )
}

/* Service plates: coaching boardroom, consulting session, golden-hour towers. */
const HERO_SLIDES = [
  {
    id: 'lead',
    image: heroImage,
    alt: 'Rajiv Williams',
    imgClass: 'rw-hero-img--lead',
  },
  {
    id: 'coaching',
    image: heroCoaching,
    alt: 'Coach presenting a sales-progress pipeline to a luxury boardroom',
    imgClass: 'rw-hero-img--coaching',
    eyebrow: 'FOR DEVELOPERS · SALES LEADERSHIP · TOP CLOSERS',
    line1: 'Sales',
    line2: 'Coaching',
    lede: '1,200 professionals coached. Value your team as much as your customers.',
    to: '/coaching',
    cta: 'Explore Sales Coaching',
  },
  {
    id: 'consulting',
    image: heroConsulting,
    alt: 'Consultant presenting sales performance to a developer leadership pair',
    imgClass: 'rw-hero-img--bridge',
    eyebrow: 'FOR DEVELOPERS · SALES LEADERSHIP · TOP CLOSERS',
    line1: 'Sales',
    line2: 'Consulting',
    lede: '₹2,700+ Cr sold, quietly. Built for absorption, not brochures.',
    to: '/consulting',
    cta: 'Explore Sales Consulting',
  },
  {
    id: 'realty',
    image: heroRealty,
    alt: 'Young family receiving house keys from a salesperson at a luxury villa',
    imgClass: 'rw-hero-img--sky',
    eyebrow: 'END-TO-END SALES MANDATE',
    line1: 'Sales',
    line2: 'Mandates',
    lede: 'We take ownership of the sale, from strategy to closure.',
    to: '/realty',
    cta: 'Explore Sales Mandate',
  },
]

function HeroCinematic() {
  const { lang, t } = useLang()
  const { targetRef, targetStyle, container: parallax } = useParallax()
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const total = HERO_SLIDES.length
  const slide = HERO_SLIDES[active]
  const go = (n) => setActive((n + total) % total)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced || paused) return
    // First slide stays longer on load so visitors can read it before the carousel moves.
    const delay = active === 0 ? 9000 : 5000
    const timer = setTimeout(() => go(active + 1), delay)
    return () => clearTimeout(timer)
  }, [active, reduced, paused])

  return (
    <section
      id="home"
      className={`rw-hero${active > 0 ? ' rw-hero--night' : ''}`}
      aria-roledescription="carousel"
      aria-label={t('home.heroAria')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
      }}
      onTouchStart={(e) => { touchX.current = e.changedTouches[0].clientX }}
      onTouchEnd={(e) => {
        const start = touchX.current
        if (start == null) return
        const dx = e.changedTouches[0].clientX - start
        if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      <div className="rw-hero-media" {...parallax}>
        <div ref={targetRef} className="rw-hero-photo rw-hero-photo-stack" style={targetStyle}>
          {HERO_SLIDES.map((item, i) => (
            <picture
              key={item.id}
              className={`rw-hero-img ${item.imgClass} ${i === active ? 'is-on' : ''}`}
            >
              <img
                src={item.image}
                alt={t(`home.alt.${item.id}`)}
                width={item.id === 'lead' ? 1179 : 3840}
                height={item.id === 'lead' ? 717 : 2160}
                sizes="100vw"
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding={i === 0 ? 'sync' : 'async'}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            </picture>
          ))}
        </div>
        <div aria-hidden className="rw-hero-scrim" />
        <div aria-hidden className="rw-hero-fade" />
      </div>

      <div className="rw-hero-copy">
        <div className={`rw-hero-panel ${active === 0 ? 'is-on' : ''}`}>
        <FoldText
            key={lang}
            text={t('home.eyebrow')}
          splitBy="word"
          hinge="top"
          trigger="mount"
          duration={0.6}
          stagger={0.06}
          fontSize={15}
          fontWeight={400}
          color="var(--copper)"
          className="rw-hero-eyebrow"
          style={{ fontFamily: mono, letterSpacing: '.3em', marginBottom: 30 }}
        />

        <h1 style={{ fontFamily: serif, lineHeight: .98, letterSpacing: '-.01em' }}>
            <HeroTitle lang={lang} t={t} />
        </h1>

          <p style={{ ...body, margin: '32px 0 0', maxWidth: '34em', fontSize: fs('clamp(16px,1.6vw,19px)'), lineHeight: 1.6, color: 'rgba(234,241,249,.82)' }}>
            {t('home.lede')}
          </p>

          <div className="rw-hero-actions">
            <BookButton to="/form" className="rw-cta" style={ctaCopper}>{t('cta.enquireNow')}</BookButton>
            <Link to="/about" className="rw-inline-cta" style={{ ...ctaInline, color: '#F2EFE9' }}>
              {t('home.story')}
          </Link>
          </div>

          <div className="rw-hero-meta" style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(234,241,249,.22)', display: 'flex', alignItems: 'center', gap: 20, fontFamily: mono, fontSize: fs('11px'), letterSpacing: '.14em', color: 'rgba(234,241,249,.7)', flexWrap: 'wrap' }}>
            <span>{t('home.tgrera')}</span>
          <span className="rw-hero-meta-sep" style={{ opacity: 0.5 }}>|</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              {t('home.member')}
            <img
              src={hraLogo}
                alt={t('home.alt.hra')}
              style={{ height: 26, width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 1, alignSelf: 'center' }}
            />
            <img
              src={narLogo}
                alt={t('home.alt.nar')}
              style={{ height: 26, width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 1, alignSelf: 'center' }}
            />
          </span>
          <FounderSignature />
          </div>
        </div>

        <div className={`rw-hero-panel ${active > 0 ? 'is-on' : ''}`}>
          {active > 0 && (
            <>
              <p className="rw-hero-eyebrow" style={{ fontFamily: mono, letterSpacing: '.3em', marginBottom: 30, color: 'var(--copper)' }}>
                {t(`home.slide.${slide.id}.eyebrow`)}
              </p>
              <h2 style={{ fontFamily: serif, lineHeight: .98, letterSpacing: '-.01em' }}>
                <HeroTitle lang={lang} t={t} slide={slide} />
              </h2>
              <p style={{ ...body, margin: '32px 0 0', maxWidth: '34em', fontSize: fs('clamp(16px,1.6vw,19px)'), lineHeight: 1.6, color: 'rgba(234,241,249,.82)' }}>
                {t(`home.slide.${slide.id}.lede`)}
              </p>
              <div className="rw-hero-actions">
                <BookButton
                  to={slide.id === 'coaching' ? '/coaching#enquire' : slide.id === 'consulting' ? '/consulting#enquire' : '/realty#enquire'}
                  className="rw-cta"
                  style={ctaCopper}
                >
                  {t(`home.slide.${slide.id}.book`)}
                </BookButton>
                <CtaButton to={slide.to} variant="secondary" arrow="→" className="rw-hero-explore">{t(`home.slide.${slide.id}.cta`)}</CtaButton>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rw-hero-slider" role="group" aria-label={t('home.slidesAria')}>
        <button type="button" className="rw-hero-slider-btn" aria-label={t('home.prevSlide')} onClick={() => go(active - 1)}>‹</button>
        <div className="rw-hero-slider-dots">
          {HERO_SLIDES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`rw-hero-slider-dot${i === active ? ' is-on' : ''}`}
              aria-label={t('home.goSlide', { n: i + 1 })}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="rw-hero-slider-btn" aria-label={t('home.nextSlide')} onClick={() => go(active + 1)}>›</button>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useLang()
  const scrollToId = useSmoothScroll()
  const navigate = useNavigate()
  const location = useLocation()

  // /start sends "browse the three services" back here with a target section.
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
    const id = requestAnimationFrame(() => scrollToId(target))
    return () => cancelAnimationFrame(id)
  }, [location.state, scrollToId])

  // Live blog feed: one featured post per vertical, then newest first; falls back to the static set on failure.
  // `visibleCount` grows a page at a time on "Load more".
  const [allBlogs, setAllBlogs] = useState(FALLBACK_BLOG_ITEMS)
  const [visibleCount, setVisibleCount] = useState(HOME_BLOG_COUNT)
  const [loadingBlogs, setLoadingBlogs] = useState(true)
  useEffect(() => {
    let alive = true
    fetchBlogsOnce()
      .then((cards) => {
        if (alive && cards.length) setAllBlogs(featureFirst(cards, HOME_FEATURED))
      })
      .catch(() => {})
      .finally(() => { if (alive) setLoadingBlogs(false) })
    return () => { alive = false }
  }, [])
  const blogItems = useMemo(() => withRhythm(allBlogs.slice(0, visibleCount)), [allBlogs, visibleCount])
  const hasMoreBlogs = !loadingBlogs && visibleCount < allBlogs.length

  return (
    <>
      <Seo route="/" />
      <Header />

      <HeroCinematic />


      {/* Philosophy */}
      {/* <section style={{ ...sectionRule, borderBottom: '1px solid var(--line)', background: 'var(--chip)' }}>
        <div className="rw-pad" style={{ maxWidth: 1000, margin: '0 auto', padding: 'var(--rw-sy-lg) 40px', textAlign: 'center' }}>
          <Reveal as="h2" style={{ ...sectionHeadingLg, fontSize: fs('clamp(30px,4.2vw,56px)'), lineHeight: 1.1 }}>
He helps developers and their sales teams<br />
            <span style={{ fontStyle: 'italic', color: 'var(--copper)' }}>sell homes in Hyderabad.</span>
          </Reveal>
          <Reveal as="p" delay={160} style={{ ...body, margin: '34px auto 0', fontSize: fs('19px'), lineHeight: 1.65, maxWidth: '44em' }}>
            That is the work. He has done it for years, and he gives each developer and each team the same attention.
          </Reveal>
        </div>
      </section> */}

      {/* Guided finder sits at the decision point: right before the three service cards it chooses between.
          The same questions also open first inside the booking modal, so every lead is qualified either way. */}
      <GuidedFinder variant="inline" location="home" className="rw-finder--home" />

      {/* Three ways in */}
      <section id="services" className="rw-ways-section" style={sectionRule}>
        <div className="rw-pad" style={{ ...container, paddingTop: 'clamp(40px, 5vw, 64px)' }}>
          <SectionHead
            eyebrow={t('home.ways.eyebrow')}
            titleWidth="14em"
            title={t('home.ways.title.a')}
            titleAccent={t('home.ways.title.b')}
          />
          <div className="rw-grid-3 rw-ways">
            {WAYS.map((way, i) => {
              const slideId = ['coaching', 'consulting', 'realty'][i]
              return (
              <Reveal
                key={way.title}
                as="button"
                delay={i * 90}
                type="button"
                className="rw-way"
                onClick={() => navigate(way.to)}
                >
                  <WayMedia
                    cover={{
                      ...WAY_COVERS[i],
                      alt: t(`home.way.alt.${i + 1}`),
                    }}
                  />
                  <span className="rw-way-body">
                    <span className="rw-way-meta">
                  <span className="rw-way-numeral" style={{ fontFamily: serif }} aria-hidden>{way.k}</span>
                      <span className="rw-way-service-name">
                        {t(`home.slide.${slideId}.line1`)}{' '}
                        <span className="rw-way-service-accent">{t(`home.slide.${slideId}.line2`)}</span>
                      </span>
                </span>
                    <span className="rw-way-title">{t(`home.way.${i + 1}.title`)}</span>
                    <span className="rw-way-line">{t(`home.way.${i + 1}.line`)}</span>
                </span>
              </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Property Enquiry: one short form for buy, sell and rent (/enquire). */}
      <section className="rw-pad" style={{ padding: '0 40px var(--rw-sy-lg, 64px)' }}>
        <div className="rw-pe-strip">
          <div>
            <p>Looking to buy, sell or rent in Hyderabad?</p>
            <span>Tell us in 1 minute. No signup, our team calls you back.</span>
          </div>
          <div className="rw-pe-strip-actions">
            <Link to="/requirements" className="rw-pe-strip-link">See what people want</Link>
            <Link to="/enquire" className="rw-cta" style={ctaCopper}>Enquire</Link>
          </div>
        </div>
      </section>

      {/* Organisations / partners trust strip (same logos as About). */}
      <section id="organisations" className="rw-home-orgs rw-band" style={sectionRule}>
        <div className="rw-pad" style={{ ...container, padding: 'clamp(40px, 5vw, 64px) 40px' }}>
        <SectionHead
            eyebrow={t('home.orgs.eyebrow')}
            titleWidth="16em"
            title={t('home.orgs.title.a')}
            titleAccent={t('home.orgs.title.b')}
          />
          <Reveal delay={100}>
            <LogoLoop
              logos={orgLogoLoopItems()}
              speed={40}
              direction="left"
              gap={12}
              hoverSpeed={0}
              fadeOut
              fadeOutColor="var(--rw-band-solid)"
              ariaLabel={t('home.orgs.aria')}
              className="rw-logoloop"
              renderItem={(item) => (
                <div className={`rw-loop-tile${item.dark ? ' is-dark' : ''}`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    style={{ maxWidth: `${LOGO_MAX_W * (item.scale || 1)}%`, maxHeight: `${LOGO_MAX_H * (item.scale || 1)}%` }}
                  />
                </div>
              )}
            />
          </Reveal>
        </div>
      </section>

      {/* Testimonials: same section-head pattern as ways / orgs / support. */}
      <section id="testimonials" className="rw-home-voices" style={{ ...sectionRule, borderBottom: '1px solid var(--line)' }}>
        <div className="rw-pad" style={{ ...container, padding: 'clamp(40px, 5vw, 64px) 40px' }}>
          <SectionHead
            eyebrow={t('home.words.eyebrow')}
            titleWidth="14em"
            title={t('home.words.title.a')}
            titleAccent={t('home.words.title.b')}
          />
          <Reveal delay={60}>
            <VoicesStrip t={t} />
            </Reveal>
        </div>
      </section>

      {/* Client films: social proof rail after written voices. */}
      <VideoTestimonialsSection />

      <section id="support" className="rw-band" style={sectionRule}>
        <div className="rw-pad" style={{ ...container, padding: 'clamp(40px, 5vw, 64px) 40px clamp(32px, 4vw, 48px)' }}>
          <SectionHead
            eyebrow={t('home.more.eyebrow')}
            titleWidth="14em"
            title={t('home.more.title.a')}
            titleAccent={t('home.more.title.b')}
          />

          <Reveal delay={80}>
            <SupportCloud />
          </Reveal>
        </div>
      </section>

      <Footer links={HOME_FOOTER_LINKS} />
    </>
  )
}
