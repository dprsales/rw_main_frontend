/**
 * Coming-soon shell for Local SEO sitemap routes until full page copy ships.
 * Type on these pages is Poppins only. No Cinzel, no Cormorant.
 */
import { Link, useLocation } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Seo from '../components/Seo'
import { FOOTER_LINKS } from '../theme'
import { leafMeta } from '../data/sitemap-hubs'

export default function SitemapHub() {
  const { pathname } = useLocation()
  const meta = leafMeta(pathname)

  return (
    <div className="rw-soon">
      <Seo title={`${meta.title} | Rajiv Williams`} description={meta.lede} noindex />
      <Header />
      <main className="rw-soon-stage" id="top">
        <h1 className="rw-soon-kicker">{meta.title}</h1>
        <p className="rw-soon-word">Coming soon</p>
        <p className="rw-soon-lede">{meta.lede}</p>
        <nav className="rw-soon-links" aria-label="Related pages">
          {(meta.links || []).map((link) => (
            <Link key={link.to} to={link.to} className="rw-soon-link">
              {link.label}
            </Link>
          ))}
        </nav>
      </main>
      <Footer links={FOOTER_LINKS} />
    </div>
  )
}
