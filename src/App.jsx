import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BookingProvider } from './components/BookingModal'
import ScrollProgress from './components/ScrollProgress'
import SiteLoader from './components/SiteLoader'
import NewYearOpening from './newyear/NewYearOpening'
import HiringModal from './components/HiringModal'
import { ThemeProvider } from './components/ThemeProvider'
import { LangProvider } from './i18n/LangProvider'
import { ListingAuthProvider } from './listings/AuthContext'
import { headerOffset } from './hooks/useSmoothScroll'
import { useSiteVisitTracker } from './hooks/useSiteVisitTracker'
import Article from './pages/Article'
import Articles from './pages/Articles'
import Assessment from './pages/Assessment'
import AssessmentResult from './pages/AssessmentResult'
import Careers from './pages/Careers'
import CareersApply from './pages/CareersApply'
import Coaching from './pages/Coaching'
import CoachingProgram from './pages/CoachingProgram'
import CoachingResult from './pages/CoachingResult'
import CoachingPurchase from './pages/CoachingPurchase'
import Consulting from './pages/Consulting'
import Contact from './pages/Contact'
import Form from './pages/Form'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Project from './pages/Project'
import Realty from './pages/Realty'
import Start from './pages/Start'
import Partner from './pages/Partner'
import PartnerTerms from './pages/PartnerTerms'
import VendorPartner from './pages/VendorPartner'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import Faqs from './pages/Faqs'
import ContentLibrary from './pages/ContentLibrary'
import Gallery from './pages/Gallery'
import PropertyEnquiry from './pages/PropertyEnquiry'
const RequirementsPage = lazy(() => import('./requirements/RequirementsPage'))
const RequirementRoute = lazy(() => import('./requirements/RequirementPage'))
import BrandConsulting from './pages/BrandConsulting'
import BrandConsultingChecklist from './pages/BrandConsultingChecklist'
import SocialMedia from './pages/SocialMedia'
import HappeningHyderabad from './pages/HappeningHyderabad'
import HappeningHyderabadForm from './pages/HappeningHyderabadForm'
import WhatsAppFloat from './components/WhatsAppFloat'
import SitemapHub from './pages/SitemapHub'
import AreaPage, { AreaTypeRoute } from './pages/AreaPage'
import AreasIndex from './pages/AreasIndex'
import AreaSoonRoute from './pages/AreaSoonPage'
import BuyTypePage, { BUY_PAGES } from './pages/BuyTypePage'
import BuyHub from './pages/BuyHub'
import NriPage from './pages/NriPage'
import ProjectsIndex from './pages/ProjectsIndex'
import ReviewsPage from './pages/ReviewsPage'
import DevelopersPage from './pages/DevelopersPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import TeamPage from './pages/TeamPage'
import NotesPage from './pages/NotesPage'
import { AREAS } from './data/areas'

const ListPropertyPage = lazy(() => import('./listings/pages/ListPropertyPage'))
const DashboardPage = lazy(() => import('./listings/pages/DashboardPage'))
const LoginPage = lazy(() => import('./listings/pages/LoginPage'))
const ResetPasswordPage = lazy(() => import('./listings/pages/ResetPasswordPage'))
const ListingDetailPage = lazy(() => import('./listings/pages/ListingDetailPage'))

function ListingsRedirect() {
  const { search } = useLocation()
  return <Navigate to={{ pathname: '/sell', search, hash: '#listings' }} replace />
}

/** The owner listings page moved from /listings to /sell (wireframe 06). Keep the search and hash. */
function ListingsToSell() {
  const { search, hash } = useLocation()
  return <Navigate to={{ pathname: '/sell', search, hash }} replace />
}

/** Old /list-property URLs stay indexed; send them to /sell (sub-pages to /listings/...). */
function LegacyListPropertyRedirect() {
  const { pathname, search, hash } = useLocation()
  const next = pathname === '/list-property' ? '/sell' : pathname.replace(/^\/list-property/, '/listings')
  return <Navigate to={`${next}${search}${hash}`} replace />
}

// Stop the browser (Safari especially) restoring the old scroll position on reload,
// which would land a refreshed homepage on the finder instead of the hero.
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

/** The pixel in index.html already sends the landing PageView. This covers the
 *  routes a visitor opens after that, which never reload the document. */
function MetaPageView() {
  const { pathname } = useLocation()
  const skipFirst = useRef(true)
  useEffect(() => {
    if (skipFirst.current) { skipFirst.current = false; return }
    if (typeof window.fbq === 'function') window.fbq('track', 'PageView')
  }, [pathname])
  return null
}

/** Every route change lands at the top before the page is painted - unless the link
 *  names a section (e.g. /coaching#assessment), which lands on that section. */
/* Takes the loading mark in index.html away once the first page is on screen. It sits inside
   Suspense, so it waits for the page's own code too. */
function BootDone() {
  useLayoutEffect(() => { document.documentElement.classList.remove('rw-booting') }, [])
  return null
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    const id = decodeURIComponent(hash.slice(1))
    const targetY = (el) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset())
    let frame
    let settleTimer
    let tries = 0
    const go = () => {
      const el = document.getElementById(id)
      if (!el) {
        // The page may still be rendering; give it ~1s before falling back to the top.
        if (++tries < 60) frame = requestAnimationFrame(go)
        else window.scrollTo(0, 0)
        return
      }
      window.scrollTo(0, targetY(el))
      // Images above the section can still shift it; correct once, unless the visitor has scrolled.
      const landedAt = window.scrollY
      settleTimer = setTimeout(() => {
        if (Math.abs(window.scrollY - landedAt) < 4 && Math.abs(targetY(el) - landedAt) > 8) window.scrollTo(0, targetY(el))
      }, 700)
    }
    go()
    return () => { cancelAnimationFrame(frame); clearTimeout(settleTimer) }
  }, [pathname, hash])
  return null
}

export default function App() {
  useSiteVisitTracker()

  return (
    <ThemeProvider>
      <LangProvider>
        <SiteLoader />
        <NewYearOpening />
        <BookingProvider>
          <ListingAuthProvider>
          <ScrollToTop />
          <MetaPageView />
          <ScrollProgress />
          <HiringModal />
          <WhatsAppFloat />
          <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--bg)' }} />}>
          <BootDone />
          <Routes>
          <Route path="/" element={<Home />} />

          {/* Local SEO sitemap hubs and leaves (stubs until full copy). */}
          <Route path="/buy" element={<BuyHub />} />
          <Route path="/buy/luxury-villas-hyderabad" element={<BuyTypePage key="villas" page={BUY_PAGES.villas} />} />
          <Route path="/buy/luxury-apartments-hyderabad" element={<BuyTypePage key="apartments" page={BUY_PAGES.apartments} />} />
          <Route path="/buy/plots-hyderabad" element={<SitemapHub />} />
          <Route path="/buy/new-launch-projects-hyderabad" element={<SitemapHub />} />
          <Route path="/buy/nri-property-investment-hyderabad" element={<NriPage />} />
          <Route path="/projects" element={<ProjectsIndex />} />
          <Route path="/areas" element={<AreasIndex />} />
          <Route path="/areas/kokapet" element={<AreaPage area={AREAS.kokapet} />} />
          <Route path="/areas/financial-district-neopolis" element={<AreaPage area={AREAS['financial-district-neopolis']} />} />
          <Route path="/areas/narsingi" element={<AreaPage area={AREAS.narsingi} />} />
          <Route path="/areas/gachibowli" element={<AreaPage area={AREAS.gachibowli} />} />
          <Route path="/areas/tellapur" element={<AreaPage area={AREAS.tellapur} />} />
          <Route path="/areas/kollur" element={<AreaPage area={AREAS.kollur} />} />
          <Route path="/areas/jubilee-hills" element={<AreaPage area={AREAS['jubilee-hills']} />} />
          <Route path="/areas/gandipet-mokila" element={<AreaPage area={AREAS['gandipet-mokila']} />} />
          <Route path="/areas/manikonda-puppalguda" element={<AreaPage area={AREAS['manikonda-puppalguda']} />} />
          <Route path="/areas/shamshabad" element={<AreaPage area={AREAS.shamshabad} />} />
          <Route path="/areas/tukkuguda" element={<AreaPage area={AREAS.tukkuguda} />} />
          <Route path="/areas/:slug" element={<AreaSoonRoute />} />
          <Route path="/areas/:slug/:kind" element={<AreaTypeRoute />} />
          <Route path="/sell" element={<ListPropertyPage key="new" />} />
          <Route path="/sell/resale-villas-apartments" element={<Navigate to="/sell" replace />} />
          <Route path="/sell/rent-lease" element={<Navigate to="/sell" replace />} />
          <Route path="/developers" element={<DevelopersPage />} />
          <Route path="/developers/sales-mandate" element={<Realty />} />
          <Route path="/developers/project-marketing" element={<BrandConsulting />} />
          <Route path="/developers/sales-consulting" element={<Consulting />} />
          <Route path="/developers/sales-training" element={<Coaching />} />
          <Route path="/developers/investment-advisory" element={<Navigate to="/projects" replace />} />
          <Route path="/developers/case-studies" element={<CaseStudiesPage />} />
          <Route path="/insights" element={<SitemapHub />} />
          <Route path="/insights/hyderabad-luxury-market-report" element={<Navigate to="/insights" replace />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/about/team" element={<TeamPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />

          <Route path="/coaching" element={<Navigate to="/developers/sales-training" replace />} />
          {/* Programme landings (Three Ways In). /luxarysales is the old misspelt share URL, kept as a redirect. */}
          <Route path="/luxurysales" element={<CoachingProgram />} />
          <Route path="/luxarysales" element={<Navigate to="/luxurysales" replace />} />
          <Route path="/note" element={<Navigate to="/notes" replace />} />
          <Route path="/highticketsales" element={<CoachingProgram />} />
          <Route path="/one-to-one" element={<CoachingProgram />} />
          {/* KRISAH returns here after the assessment — the route maps to a score scenario. */}
          <Route path="/coaching/result" element={<CoachingResult />} />
          <Route path="/coaching/result/:scenario" element={<CoachingResult />} />
          {/* Checkout: selection → details → review → purchase request (UI only, no gateway wired). */}
          <Route path="/coaching/purchase" element={<CoachingPurchase />} />
          <Route path="/consulting" element={<Navigate to="/developers/sales-consulting" replace />} />
          {/* Clean shareable URLs (same style as /vendorpartner, /brandconsultingchecklist). */}
          <Route path="/brandconsulting" element={<BrandConsulting />} />
          <Route path="/socialmedia" element={<SocialMedia />} />
          <Route path="/happeninghyderabad" element={<HappeningHyderabad />} />
          <Route path="/happeninghyderabad/form" element={<HappeningHyderabadForm />} />
          <Route path="/investmentadvisory" element={<Navigate to="/projects" replace />} />
          <Route path="/realty" element={<Navigate to="/developers/sales-mandate" replace />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/hiring" element={<Navigate to="/careers" replace />} />
          <Route path="/careers/apply" element={<CareersApply />} />
          <Route path="/careers/:roleSlug" element={<CareersApply />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/assesment" element={<Assessment />} />
          <Route path="/assessment/result" element={<AssessmentResult />} />
          {/* Canonical About page (former Portfolio). Old portfolio URLs redirect here. */}
          <Route path="/about" element={<Portfolio />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/why-nris-are-investing-in-hyderabad-real-estate-in-2025-unlock-high-returns-with-a-strong-dollar-advantage" element={<Navigate to="/buy/nri-property-investment-hyderabad" replace />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/content-library" element={<ContentLibrary />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/enquire" element={<PropertyEnquiry />} />
          <Route path="/requirements" element={<RequirementsPage />} />
          <Route path="/requirements/:slug" element={<RequirementRoute />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/channelpartner/terms" element={<PartnerTerms />} />
          <Route path="/partner/terms" element={<Navigate to="/channelpartner/terms" replace />} />
          {/* /start is the guided finder on its own page; service pages link here with ?who= */}
          <Route path="/start" element={<Start />} />
          {/* Service forms live on landing pages at #enquire. Old /…/form URLs redirect there. */}
          <Route path="/coaching/form" element={<Navigate to="/developers/sales-training#enquire" replace />} />
          <Route path="/consulting/form" element={<Navigate to="/developers/sales-consulting#enquire" replace />} />
          <Route path="/realty/form" element={<Navigate to="/developers/sales-mandate#enquire" replace />} />
          <Route path="/form" element={<Form />} />
          {/* Legacy /form/:track → landing #enquire (or track picker) */}
          <Route path="/form/:track" element={<Form />} />
          {/* Shared with Branding & Marketing clients on site visits; not in main menus. */}
          <Route path="/brandconsultingchecklist" element={<BrandConsultingChecklist />} />
          <Route path="/site-visit-checklist/branding" element={<Navigate to="/brandconsultingchecklist" replace />} />
          <Route path="/forms/brandingconsultingchecklist" element={<Navigate to="/brandconsultingchecklist" replace />} />
          <Route path="/brandingconsultingchecklist" element={<Navigate to="/brandconsultingchecklist" replace />} />
          <Route path="/realty/portfolio" element={<Navigate to="/about" replace />} />
          <Route path="/channelpartner" element={<Partner />} />
          <Route path="/partner" element={<Navigate to="/channelpartner" replace />} />
          <Route path="/vendorpartner" element={<VendorPartner />} />
          {/* Legacy nested / spelling URLs → clean name-based paths */}
          <Route path="/brandingconsulting" element={<Navigate to="/brandconsulting" replace />} />
          <Route path="/consulting/brand-consulting" element={<Navigate to="/brandconsulting" replace />} />
          <Route path="/consulting/brand&marketing" element={<Navigate to="/brandconsulting" replace />} />
          <Route path="/social-media" element={<Navigate to="/socialmedia" replace />} />
          <Route path="/socialmediamanagement" element={<Navigate to="/socialmedia" replace />} />
          <Route path="/services/social-media" element={<Navigate to="/socialmedia" replace />} />
          <Route path="/project-hyderabad" element={<Navigate to="/projects" replace />} />
          {/* Project detail pages, keyed by API slug; both bare and realty-nested paths resolve here */}
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/realty/projects/:slug" element={<Project />} />

          {/* Property listings: builders list, team approves by email, approved ones go live */}
          <Route path="/listings" element={<ListingsToSell />} />
          <Route path="/listings/edit/:id" element={<ListPropertyPage key="edit" />} />
          <Route path="/listings/login" element={<LoginPage />} />
          <Route path="/login" element={<Navigate to="/listings/login" replace />} />
          <Route path="/listings/dashboard" element={<DashboardPage />} />
          <Route path="/listings/reset-password" element={<ResetPasswordPage />} />
          <Route path="/list-property" element={<LegacyListPropertyRedirect />} />
          <Route path="/list-property/*" element={<LegacyListPropertyRedirect />} />
          <Route path="/realty/listings" element={<ListingsRedirect />} />
          <Route path="/realty/listings/:slug" element={<ListingDetailPage />} />

          {/* Legacy URLs from the old site, still indexed — redirect to nearest live equivalent */}
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/services" element={<Navigate to="/" replace />} />
          <Route path="/services/luxury-sales-coach" element={<Navigate to="/developers/sales-training" replace />} />
          <Route path="/services/luxury-sales-consulting" element={<Navigate to="/developers/sales-consulting" replace />} />
          <Route path="/services/branding" element={<Navigate to="/brandconsulting" replace />} />
          <Route path="/portfolio" element={<Navigate to="/about" replace />} />
          <Route path="/blogs" element={<Navigate to="/articles" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
          </ListingAuthProvider>
        </BookingProvider>
      </LangProvider>
    </ThemeProvider>
  )
}
