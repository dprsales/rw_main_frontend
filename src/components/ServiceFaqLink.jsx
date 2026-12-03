import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LangProvider'
import { mono, text } from '../theme'

/**
 * End-of-service FAQ jump (Revamap Day 3).
 * Links to the matching /faqs#section and the anonymised About case study.
 */
export default function ServiceFaqLink({ section = 'coaching', showCase = true }) {
  const { t } = useLang()
  return (
    <section className="rw-service-faq" aria-label={t('serviceFaq.aria')}>
      <div className="rw-service-faq-inner rw-pad">
        <p className="rw-service-faq-lede" style={{ fontFamily: text }}>
          {t('serviceFaq.lede')}
        </p>
        <div className="rw-service-faq-actions">
          <Link
            to={`/faqs#${section}`}
            className="rw-service-faq-link"
            style={{ fontFamily: mono }}
          >
            {t(`serviceFaq.${section}`)} <span aria-hidden>→</span>
          </Link>
          {showCase && (
            <Link
              to="/about#cases"
              className="rw-service-faq-link is-quiet"
              style={{ fontFamily: mono }}
            >
              {t('serviceFaq.case')} <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
