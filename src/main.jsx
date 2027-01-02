import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { savedLangReady } from './i18n/LangProvider'
import { startLights } from './shine'
/* The pages load on demand, but their styles stay here in one file: the order decides which rule wins. */
import './components/OptionWheel.css'
import './pages/article.css'
import './components/BorderGlow.css'
import './form/form.css'
import './components/service-scenes.css'
import './pages/coaching-program.css'
import './pages/coaching-purchase.css'
import './pages/property-enquiry.css'
import './components/LogoLoop.css'
import './components/FoldText.css'
import './components/StrokeText.css'
import './components/ChromaGrid.css'
import './pages/vendor-partner.css'
import './pages/ContentLibrary.css'
import './pages/brand-consulting.css'
import './pages/brand-checklist.css'
import './pages/happening-hyderabad.css'
import './components/page-guide.css'
import './pages/area-page.css'
import './pages/projects-index.css'
import './pages/reviews-page.css'
import './pages/developers-page.css'
import './pages/case-studies-page.css'
import './pages/team-page.css'
import './pages/notes-page.css'
import './fonts.css'
import './global.css'
/* Listing Tailwind + .sy-root components — after global.css so @apply rules win the cascade. */
import './listings/listings.css'
import './mobile.css'

startLights()
savedLangReady().then(() => createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
))
