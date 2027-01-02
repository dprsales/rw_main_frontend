import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Seo from '../../components/Seo'
import { FOOTER_LINKS } from '../../theme'

/** Wraps every listing page in the site's own header/footer and the scoped Tailwind root.
 *  listings.css is loaded once from main.jsx. */
export default function ListingsShell({ title, description, noindex, children, footer = true }) {
  return (
    <>
      <Seo title={title} description={description} noindex={noindex} />
      <Header />
      <div className="sy-root">{children}</div>
      {footer && <Footer chip links={FOOTER_LINKS} />}
    </>
  )
}
