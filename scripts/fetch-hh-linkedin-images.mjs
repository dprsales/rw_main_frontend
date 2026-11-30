/**
 * Build-time helper: fetch og:image from LinkedIn embed pages into
 * public/happeninghyderabad/posts/<slug>.jpg
 *
 * Usage (from rw_main_frontend): node scripts/fetch-hh-linkedin-images.mjs
 * Requires network. Does not run in the browser. Skips files that already exist.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { hhTopStories } from '../src/data/happeningHyderabadTopStories.js'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'public', 'happeninghyderabad', 'posts')

function activityId(url) {
  const m = String(url).match(/activity:(\d+)/)
  return m ? m[1] : null
}

async function fetchOgImage(embedUrl) {
  const res = await fetch(embedUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RW-HH-export/1.0)' },
    redirect: 'follow',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const html = await res.text()
  const m = html.match(/property="og:image"\s+content="([^"]+)"/i)
    || html.match(/content="([^"]+)"\s+property="og:image"/i)
  return m ? m[1].replace(/&amp;/g, '&') : null
}

async function download(url, dest) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Download HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(dest, buf)
}

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

for (const story of hhTopStories) {
  const dest = path.join(root, 'public', story.image.replace(/^\//, ''))
  if (fs.existsSync(dest)) {
    console.log('skip (exists)', story.slug)
    continue
  }
  const id = activityId(story.url)
  if (!id) {
    console.warn('no activity id', story.slug)
    continue
  }
  const embed = `https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`
  try {
    const imgUrl = await fetchOgImage(embed)
    if (!imgUrl) {
      console.warn('no og:image', story.slug)
      continue
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    await download(imgUrl, dest)
    console.log('saved', story.slug, dest)
  } catch (err) {
    console.warn('failed', story.slug, err.message)
  }
}