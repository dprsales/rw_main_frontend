/**
 * Build-time SEO pages for the SPA.
 *
 * The app sets title / description / canonical in the browser (Seo.jsx), but
 * link previews (WhatsApp, LinkedIn) and many crawlers read only the raw HTML,
 * which used to be index.html with the home page tags for every URL.
 *
 * After `vite build`, this writes one static copy of dist/index.html per route
 * (dist/<route>.html, e.g. dist/developers/sales-training.html) with that
 * route's title, description, canonical, Open Graph and Twitter tags, plus the
 * page H1 and a short intro inside #root. React replaces #root on load, so
 * visitors see the normal app. public/.htaccess serves <route>.html when it
 * exists, before falling back to index.html.
 *
 * Project pages (/projects/:slug) and articles (/articles/:slug) are read from
 * the live API at build time. If the API is down the build still succeeds;
 * those pages just get the neutral shell.
 *
 * It also rewrites dist/sitemap.xml from the same list: every indexable page,
 * project and article, at its canonical address. Careers role URLs are kept
 * from public/sitemap.xml (their slugs live in content.js, which imports images).
 *
 * dist/app-shell.html is the untouched template with no canonical or og:url.
 * .htaccess serves it for any route without a static page, so an unknown URL
 * never claims to be the home page in its raw HTML.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import sharp from 'sharp'
import { pageFiles } from './page-files.js'
import {
  SITE,
  ROUTE_SEO,
  ROUTE_H1,
  PRERENDER_SKIP,
  ROUTE_ALIASES,
  projectSeo,
  projectArea,
  projectDescription,
  fitTitle,
} from '../src/data/seo-config.js'
import { HUB_ROUTES, leafMeta } from '../src/data/sitemap-hubs.js'

const API_BASE = process.env.VITE_API_BASE_URL || 'https://api.rajivwilliams.com'
const CDN_BASE = process.env.VITE_STORAGE_DN_URL || 'https://dprstorage.b-cdn.net'

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/* Google shows about 155 characters; cut at a word and add an ellipsis. */
const clip = (text, max = 158) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`
}

const absUrl = (value, base = SITE.url) => {
  if (!value) return null
  if (/^https?:\/\//.test(value)) return value
  return base + (value.startsWith('/') ? value : `/${value}`)
}

/* Crawlable links in the static body: the main sections of the site. */
const NAV_LINKS = [
  ['/', 'Home'],
  ['/buy', 'Buy'],
  ['/areas', 'Areas'],
  ['/sell', 'Sell'],
  ['/developers', 'For developers'],
  ['/developers/sales-mandate', 'Sales mandate'],
  ['/developers/sales-consulting', 'Sales consulting'],
  ['/developers/sales-training', 'Sales training'],
  ['/developers/investment-advisory', 'Investment advisory'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

/** Remove the head tags this script owns, so each page gets exactly one of each. */
function stripHead(html, { replaceImage }) {
  const patterns = [
    /<title>[\s\S]*?<\/title>\s*/i,
    /<meta\s+name="description"[^>]*>\s*/gi,
    /<meta\s+name="robots"[^>]*>\s*/gi,
    /<link\s+rel="canonical"[^>]*>\s*/gi,
    /<meta\s+property="og:(title|description|url|locale)"[^>]*>\s*/gi,
    /<meta\s+name="twitter:(title|description|card)"[^>]*>\s*/gi,
  ]
  if (replaceImage) {
    patterns.push(/<meta\s+property="og:image[^"]*"[^>]*>\s*/gi, /<meta\s+name="twitter:image"[^>]*>\s*/gi)
  }
  return patterns.reduce((out, re) => out.replace(re, ''), html)
}

function headTags(page) {
  const tags = [
    `<title>${esc(fitTitle(page.title))}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    `<meta name="robots" content="${page.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">`,
    `<link rel="canonical" href="${esc(page.canonical)}">`,
    `<meta property="og:title" content="${esc(fitTitle(page.title))}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${esc(page.canonical)}">`,
    `<meta property="og:locale" content="${esc(SITE.locale)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(fitTitle(page.title))}">`,
    `<meta name="twitter:description" content="${esc(page.description)}">`,
  ]
  if (page.image) {
    tags.push(
      `<meta property="og:image" content="${esc(page.image)}">`,
      `<meta property="og:image:secure_url" content="${esc(page.image)}">`,
      `<meta name="twitter:image" content="${esc(page.image)}">`,
    )
    if (page.imageWidth) {
      tags.push(
        `<meta property="og:image:width" content="${page.imageWidth}">`,
        `<meta property="og:image:height" content="${page.imageHeight}">`,
      )
    }
    if (page.imageAlt) tags.push(`<meta property="og:image:alt" content="${esc(page.imageAlt)}">`)
  }
  return tags.join('\n')
}

function bodyFallback(page) {
  const links = NAV_LINKS.filter(([to]) => to !== page.route)
    .map(([to, label]) => `<a href="${to}">${esc(label)}</a>`)
    .join(' · ')
  return (
    `<main class="rw-prerender" style="max-width:760px;margin:0 auto;padding:140px 24px 80px;color:#F2EFE9;font-family:Poppins,system-ui,sans-serif">` +
    `<h1 style="font-weight:400;font-size:clamp(30px,5vw,52px);line-height:1.1;margin:0 0 20px">${esc(page.h1)}</h1>` +
    `<p style="opacity:.75;line-height:1.6;margin:0 0 28px">${esc(page.description)}</p>` +
    `<nav aria-label="Site" style="font-size:14px;opacity:.6;line-height:2">${links}</nav>` +
    `</main>`
  )
}

function renderPage(template, page, files) {
  let html = stripHead(template, { replaceImage: Boolean(page.image) })
  html = html.replace(/(<meta\s+name="viewport"[^>]*>)/i, `$1\n${headTags(page)}`)
  html = html.replace('</head>', () => `${files.map((file) => `<link rel="modulepreload" crossorigin href="/${file}">\n`).join('')}</head>`)
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${bodyFallback(page)}</div>`)
  return html
}

function routePages() {
  const skip = new Set(PRERENDER_SKIP)
  const pages = []

  for (const [route, cfg] of Object.entries(ROUTE_SEO)) {
    if (skip.has(route)) continue
    pages.push({
      route,
      title: cfg.title,
      description: cfg.description,
      noindex: Boolean(cfg.noindex),
      canonical: SITE.url + route,
      image: cfg.ogImage ? absUrl(cfg.ogImage) : null,
      imageAlt: cfg.ogImageAlt,
      h1: ROUTE_H1[route] || cfg.title.split(' | ')[0],
    })
  }

  for (const [alias, target] of Object.entries(ROUTE_ALIASES)) {
    const main = pages.find((p) => p.route === target)
    if (main) pages.push({ ...main, route: alias })
  }

  /* Coming-soon sitemap pages: real titles, kept out of the index until the copy ships. */
  for (const route of HUB_ROUTES) {
    if (ROUTE_SEO[route]) continue // a finished page has its own entry above
    const meta = leafMeta(route)
    pages.push({
      route,
      title: `${meta.title} | Rajiv Williams`,
      description: meta.lede,
      noindex: true,
      canonical: SITE.url + route,
      image: null,
      h1: meta.title,
    })
  }
  return pages
}

async function fetchJson(url, timeoutMs = 15000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

/**
 * A small 1200x630 JPEG of each project's hero for link previews. WhatsApp shows the site logo
 * instead when the picture is large, and the hero cutouts run to a few MB. The query string
 * changes with the source file, so a replaced hero is fetched again. If anything fails the
 * page keeps the original picture.
 */
async function shareImage(source, slug, outDir) {
  try {
    const res = await fetch(source, { signal: AbortSignal.timeout(30000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const picture = await sharp(Buffer.from(await res.arrayBuffer()))
      .resize(1200, 630, { fit: 'contain', position: 'bottom', background: '#0b0a09' })
      .flatten({ background: '#0b0a09' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer()
    await fs.mkdir(path.join(outDir, 'share'), { recursive: true })
    await fs.writeFile(path.join(outDir, 'share', `${slug}.jpg`), picture)
    const version = createHash('sha1').update(source).digest('hex').slice(0, 8)
    return { image: `${SITE.url}/share/${slug}.jpg?v=${version}`, imageWidth: 1200, imageHeight: 630 }
  } catch (err) {
    console.warn(`[seo-prerender] no share picture for ${slug} (${err.message}).`)
    return { image: source }
  }
}

async function projectPages(outDir) {
  let list
  try {
    const json = await fetchJson(`${API_BASE}/projects?page=1&limit=500`)
    list = json?.projects || []
  } catch (err) {
    console.warn(`[seo-prerender] project list unavailable (${err.message}); project pages keep the shell.`)
    return []
  }

  const pages = []
  const queue = list.filter((p) => p?.slug)
  const worker = async () => {
    while (queue.length) {
      const item = queue.shift()
      let detail = null
      try {
        detail = await fetchJson(`${API_BASE}/projects/${encodeURIComponent(item.slug)}`)
      } catch {
        /* fall back to the list row */
      }
      const hero = detail?.herosection || {}
      const details = detail?.projectdetails || {}
      const name = (details.title || item.title || '').trim()
      if (!name) continue
      const area = projectArea(hero.loc, details.location || item.location) || undefined
      const seo = projectSeo({ title: name, area })
      const description = projectDescription({ name, area, summary: detail?.aboutsection?.des || details.description, details })
      const image = hero.projectimage || item.projectimage
      pages.push({
        route: `/projects/${item.slug}`,
        title: seo.title,
        description: clip(description),
        noindex: false,
        canonical: `${SITE.url}/projects/${item.slug}`,
        ...(image ? await shareImage(absUrl(image, CDN_BASE), item.slug, outDir) : { image: null }),
        imageAlt: name,
        h1: area ? `${name}, ${area}` : name,
      })
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
  return pages
}

async function articlePages() {
  let blogs
  try {
    const json = await fetchJson(`${API_BASE}/blogs`)
    blogs = json?.blogs || []
  } catch (err) {
    console.warn(`[seo-prerender] articles unavailable (${err.message}); article pages keep the shell.`)
    return []
  }
  return blogs
    .filter((post) => post?.slug && (post.metaTitle || post.title))
    .map((post) => {
      const title = (post.metaTitle || post.title).trim()
      const description = (post.metaDescription || '').trim() || `${post.title}. Writing on luxury real estate sales from Rajiv Williams.`
      return {
        route: `/articles/${post.slug}`,
        title: `${title} | Rajiv Williams`,
        description: clip(description),
        noindex: false,
        canonical: `${SITE.url}/articles/${post.slug}`,
        image: post.imageurl ? absUrl(post.imageurl, CDN_BASE) : null,
        imageAlt: post.title,
        h1: (post.title || title).trim(),
      }
    })
}

async function careerUrls(root) {
  try {
    const xml = await fs.readFile(path.join(root, 'public', 'sitemap.xml'), 'utf8')
    return [...xml.matchAll(/<loc>([^<]*\/careers\/[^<]+)<\/loc>/g)].map((m) => m[1].trim())
  } catch {
    return []
  }
}

/* Same rule as careerRoleSlug() in src/data/jobs.js. */
const roleSlug = (title) => String(title || '').toLowerCase().replace(/[^a-z0-9]/g, '')

/**
 * One page per open role (/careers/<role>) with the same title and description the app sets,
 * so the role pages stop sharing the home page's title. Role names come from the live jobs feed
 * plus the curated lists the careers page also uses (read as text: content.js imports images).
 */
async function careerPages(root, urls) {
  const titles = new Map()
  const descs = new Map()
  try {
    const jobs = await fetchJson(`${API_BASE}/jobs`)
    for (const job of Array.isArray(jobs) ? jobs : jobs?.jobs || []) {
      const title = String(job?.jobTitle || job?.title || '').trim()
      if (!title) continue
      titles.set(roleSlug(title), title)
      if (job.description) descs.set(roleSlug(title), String(job.description))
    }
  } catch (err) {
    console.warn(`[seo-prerender] jobs feed unavailable (${err.message}); using the curated role names.`)
  }
  for (const file of ['src/data/content.js', 'src/data/jobs.js']) {
    try {
      const src = await fs.readFile(path.join(root, file), 'utf8')
      const isContent = file.endsWith('content.js')
      const start = src.indexOf(isContent ? 'export const CAREER_ROLES' : 'const CURATED_SALES_HEADS')
      if (start < 0) continue
      const block = isContent
        ? src.slice(start, src.indexOf('\nexport', start + 10))
        : src.slice(start, src.indexOf(']', start))
      const pattern = isContent ? /title:\s*'([^'\n]{3,80})'/g : /'([^'\n]{3,80})'/g
      for (const m of block.matchAll(pattern)) {
        const slug = roleSlug(m[1])
        if (slug && !titles.has(slug)) titles.set(slug, m[1].trim())
      }
    } catch {
      /* the role keeps the shell */
    }
  }
  const pages = []
  for (const url of urls) {
    const route = url.replace(SITE.url, '')
    const title = titles.get(route.split('/').pop())
    if (!title) continue
    pages.push({
      route,
      title: `Apply for ${title} | Rajiv Williams`,
      description: clip(descs.get(roleSlug(title)) || `Apply for the ${title} role with Team Rajiv Williams in Hyderabad.`),
      noindex: false,
      canonical: url,
      image: null,
      h1: ROUTE_H1['/careers/apply'] || `Apply for ${title}`,
    })
  }
  return pages
}

function sitemapXml(urls) {
  const today = new Date().toISOString().slice(0, 10)
  const rows = urls.map((loc) => `  <url><loc>${esc(loc)}</loc><lastmod>${today}</lastmod></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- Generated at build by scripts/seo-prerender.js. Edit seo-config.js, not this file. -->',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    '</urlset>',
    '',
  ].join('\n')
}

export default function seoPrerender() {
  let root = process.cwd()
  let outDir = 'dist'
  let buildFailed = false
  let filesFor = () => []
  return {
    name: 'rw-seo-prerender',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(config.root, config.build.outDir)
    },
    buildEnd(error) {
      buildFailed = Boolean(error)
    },
    /* Load the main stylesheet after the loading mark, not in the head. The head styles in index.html
       can then paint the dark screen and the mark at once, without waiting for the full stylesheet. */
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const link = html.match(/[ \t]*<link rel="stylesheet"[^>]*href="\/assets\/index-[^>]*>\r?\n?/)
        if (!link || !html.includes('<div id="root">')) return html
        return html.replace(link[0], '').replace('<div id="root">', () => `${link[0].trim()}\n<div id="root">`)
      },
    },
    async generateBundle(_options, bundle) {
      filesFor = pageFiles(await fs.readFile(path.join(root, 'src', 'App.jsx'), 'utf8'), bundle)
    },
    async closeBundle() {
      /* A failed build has no index.html; stay quiet so Vite shows the real error. */
      if (buildFailed) return
      const templatePath = path.join(outDir, 'index.html')
      const template = await fs.readFile(templatePath, 'utf8')

      /* Neutral shell for routes without a static page (see .htaccess). */
      const shell = template.replace(/<meta\s+property="og:url"[^>]*>\s*/gi, '')
      await fs.writeFile(path.join(outDir, 'app-shell.html'), shell)

      /* Home stays at index.html; give it the shared home tags and H1 too. */
      const roleUrls = await careerUrls(root)
      const [projects, articles, careers] = await Promise.all([projectPages(outDir), articlePages(), careerPages(root, roleUrls)])
      const all = [...routePages(), ...projects, ...articles, ...careers]
      let written = 0
      for (const page of all) {
        const html = renderPage(template, page, filesFor(page.route))
        if (page.route === '/') {
          await fs.writeFile(templatePath, html)
        } else {
          const file = path.join(outDir, `${page.route.replace(/^\//, '')}.html`)
          await fs.mkdir(path.dirname(file), { recursive: true })
          await fs.writeFile(file, html)
        }
        written += 1
      }
      /* Sitemap: indexable pages only, canonical addresses, no aliases or duplicates. */
      const urls = new Set(
        all.filter((p) => !p.noindex && !ROUTE_ALIASES[p.route] && p.canonical === SITE.url + (p.route === '/' ? '/' : p.route))
          .map((p) => p.canonical),
      )
      for (const url of roleUrls) urls.add(url)
      await fs.writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml([...urls]))

      console.log(`[seo-prerender] sitemap.xml lists ${urls.size} URLs.`)
      console.log(`[seo-prerender] wrote ${written} pages with their own title, description, canonical and H1.`)
    },
  }
}
