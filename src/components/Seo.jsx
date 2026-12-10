/**
 * Per-route <head> management (no react-helmet) — gives each route its own title/meta
 * instead of one hardcoded set Google collapses. `<Seo route="/coaching" />`, or pass
 * title/description directly for API-driven pages.
 */
import { useEffect } from 'react'
import { DEFAULT_SEO, ROUTE_SEO, SITE, fitTitle } from '../data/seo-config'
import { useLang } from '../i18n/LangProvider'
import { seoRouteKey } from '../i18n/pages'

function setMeta(selector, attrs, content) {
  if (content == null) return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
    document.head.appendChild(el)
  }
  el.setAttribute('content', String(content))
}

function setLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({ route, title, description, image, noindex, jsonLd }) {
  const { lang, t } = useLang()
  const config = route ? ROUTE_SEO[route] : null
  const seoKey = seoRouteKey(route)
  const resolvedTitle = fitTitle(title || (seoKey && lang === 'te' ? t(`seo.${seoKey}.title`) : null) || config?.title || DEFAULT_SEO.title)
  const resolvedDesc = description || (seoKey && lang === 'te' ? t(`seo.${seoKey}.desc`) : null) || config?.description || DEFAULT_SEO.description
  const resolvedImage = image || config?.ogImage || SITE.ogImage
  const resolvedNoindex = noindex ?? config?.noindex ?? false
  const canonical = SITE.url + (route || (typeof window !== 'undefined' ? window.location.pathname : '/'))
  const locale = lang === 'te' ? 'te_IN' : SITE.locale

  useEffect(() => {
    document.title = resolvedTitle

    setMeta('meta[name="description"]', { name: 'description' }, resolvedDesc)
    setMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      resolvedNoindex ? 'noindex,follow' : 'index,follow,max-image-preview:large',
    )

    setMeta('meta[property="og:title"]', { property: 'og:title' }, resolvedTitle)
    setMeta('meta[property="og:description"]', { property: 'og:description' }, resolvedDesc)
    setMeta('meta[property="og:type"]', { property: 'og:type' }, 'website')
    setMeta('meta[property="og:url"]', { property: 'og:url' }, canonical)
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE.name)
    setMeta('meta[property="og:locale"]', { property: 'og:locale' }, locale)
    const imageUrl = resolvedImage?.startsWith('http') ? resolvedImage : SITE.url + resolvedImage
    setMeta('meta[property="og:image"]', { property: 'og:image' }, imageUrl)
    setMeta('meta[property="og:image:secure_url"]', { property: 'og:image:secure_url' }, imageUrl)
    if (config?.ogImageWidth) {
      setMeta('meta[property="og:image:width"]', { property: 'og:image:width' }, config.ogImageWidth)
    }
    if (config?.ogImageHeight) {
      setMeta('meta[property="og:image:height"]', { property: 'og:image:height' }, config.ogImageHeight)
    }
    if (config?.ogImageType) {
      setMeta('meta[property="og:image:type"]', { property: 'og:image:type' }, config.ogImageType)
    }
    if (config?.ogImageAlt) {
      setMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, config.ogImageAlt)
    }
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl)

    setMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image')
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, resolvedTitle)
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, resolvedDesc)

    setLink('canonical', canonical)
  }, [resolvedTitle, resolvedDesc, resolvedImage, resolvedNoindex, canonical, locale])

  useEffect(() => {
    if (!jsonLd) return
    const id = 'rw-jsonld-route'
    document.getElementById(id)?.remove()
    const script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)
    return () => document.getElementById(id)?.remove()
  }, [jsonLd])

  return null
}
