import { lazy, useEffect, useLayoutEffect, useState } from 'react'
import { matchRoutes, useLocation } from 'react-router-dom'
import { ctaCopper } from './styles'
import { mono } from './theme'

const RELOADED = 'rw-page-reloaded'
const wait = (ms) => new Promise((done) => { setTimeout(done, ms) })
const quietMoment = () => new Promise((done) => {
  if (window.requestIdleCallback) window.requestIdleCallback(done, { timeout: 300 })
  else setTimeout(done, 200)
})

function PageNotLoaded() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 24, padding: 24, textAlign: 'center' }}>
      <p style={{ fontFamily: mono }}>This page could not load. Please check your internet and try again.</p>
      <button type="button" className="rw-cta" style={ctaCopper} onClick={() => window.location.reload()}>Try again</button>
    </main>
  )
}

/* A new version of the site may have just gone live, with new file names: opening the address again
   finds them. Only once, so a page that keeps failing shows a message instead of reloading for ever. */
function openAgain() {
  const last = Number(sessionStorage.getItem(RELOADED))
  if (Date.now() - last < 20000) return { default: PageNotLoaded }
  sessionStorage.setItem(RELOADED, String(Date.now()))
  window.location.reload()
  return new Promise(() => {})
}

/* Takes the loading mark in index.html away once the first page is on screen. */
function BootDone() {
  useLayoutEffect(() => { document.documentElement.classList.remove('rw-booting') }, [])
  return null
}

/**
 * A page whose code is fetched when it is opened, so a visitor downloads only what they look at.
 * A failed fetch (weak signal) is tried once more. The build adds the files of each page to its own
 * html (scripts/page-files.js), so on a first visit they come together with the main file.
 */
export function page(load) {
  let Code
  let coming
  const keep = (file) => { Code = file.default; return file }
  const fetchCode = () => {
    coming ??= load()
      .catch(() => wait(800).then(load))
      .catch(openAgain)
      .catch(() => ({ default: PageNotLoaded }))
      .then(keep)
    return coming
  }
  const Late = lazy(fetchCode)

  function Page(props) {
    const [Shown] = useState(() => Code ?? Late)
    return <><BootDone /><Shown {...props} /></>
  }
  Page.isThere = () => Boolean(Code)
  Page.fetchCode = fetchCode
  Page.warmUp = async () => { if (!Code) await load().then(keep, () => {}) }
  return Page
}

const pageAt = (routes, address) => matchRoutes(routes, address)?.at(-1).route.element.type
const warmUp = (routes, address) => pageAt(routes, address)?.warmUp?.()

/** The pages that are linked from the first page, fetched three at a time after the first page has
 *  settled, so that opening one of them needs no waiting. A slow phone is busy for many seconds, so
 *  this does not wait long for a quiet moment. */
async function warmUpLinks(routes) {
  if (navigator.connection?.saveData) return
  if (document.readyState !== 'complete') await new Promise((done) => { window.addEventListener('load', done, { once: true }) })
  await wait(3000)
  const links = [...document.querySelectorAll('a[href^="/"]')].map((link) => pageAt(routes, link.getAttribute('href')))
  const pages = [...new Set(links)].filter((Page) => Page?.warmUp && !Page.isThere())
  while (pages.length) {
    await quietMoment()
    await Promise.all(pages.splice(0, 3).map((Page) => Page.warmUp()))
  }
}

/**
 * The address whose page to show: the new address as soon as the code of its page is there. Until
 * then the page you are on stays, so there is no empty flash, and the new one is built in one go.
 * The code of a page is already asked for when a finger or the mouse comes onto a link to it.
 */
export function usePageLocation(routes) {
  const next = useLocation()
  const [shown, setShown] = useState(null)
  const Page = pageAt(routes, next)
  const ready = !Page?.fetchCode || Page.isThere()
  if (ready && shown !== next) setShown(next)

  useLayoutEffect(() => {
    if (ready) return undefined
    let left = false
    Page.fetchCode().then(() => { if (!left) setShown(next) })
    return () => { left = true }
  }, [next])

  useEffect(() => {
    const onLink = ({ target }) => {
      const link = target.closest?.('a[href^="/"]')
      if (link) warmUp(routes, link.getAttribute('href'))
    }
    document.addEventListener('pointerover', onLink)
    warmUpLinks(routes)
    return () => document.removeEventListener('pointerover', onLink)
  }, [routes])

  return ready ? next : shown
}
