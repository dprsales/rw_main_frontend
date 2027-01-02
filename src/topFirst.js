/** The parts of the page below the header. */
function pageParts() {
  const parts = []
  let part = document.querySelector('#rw-app-shell > .rw-header')?.nextElementSibling
  for (; part; part = part.nextElementSibling) {
    if (part.matches('main, div') && part.childElementCount > 1) parts.push(...part.children)
    else parts.push(part)
  }
  return parts
}

const hide = ({ style }) => { style.contentVisibility = 'hidden'; style.containIntrinsicHeight = '100vh' }
const show = ({ style }) => { style.contentVisibility = ''; style.containIntrinsicHeight = '' }

/**
 * Draws the first screen of a new page at once and the parts below it right after, one by one. A slow
 * phone needs more than a second to lay out a whole page, and the visitor would wait for parts they
 * cannot see yet. Only in Chrome and its relatives, which is what slow phones have.
 */
export function drawTopFirst() {
  const parts = navigator.userAgentData ? pageParts() : []
  parts.forEach(hide)
  window.scrollTo(0, 0)
  const below = parts.filter((part) => {
    if (part.getBoundingClientRect().top >= window.innerHeight) return true
    show(part)
    return false
  })

  const showRest = () => { below.splice(0).forEach(show) }
  const showNext = () => {
    if (!below.length) return
    show(below.shift())
    afterDrawing(showNext)
  }
  const afterDrawing = (then) => { requestAnimationFrame(() => { setTimeout(then) }) }
  afterDrawing(showNext)

  // A click may jump to a part further down, which needs the real heights above it. The timer is for
  // a page opened in a background tab, which is not drawn until someone looks at it.
  window.addEventListener('click', showRest, true)
  const backup = setTimeout(showRest, 3000)
  return () => {
    window.removeEventListener('click', showRest, true)
    clearTimeout(backup)
    showRest()
  }
}
