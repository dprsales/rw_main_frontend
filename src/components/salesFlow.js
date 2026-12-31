/**
 * The moving picture behind SalesMethods: people walk along a corridor of five gates into a
 * building, and every one who arrives lights a window. A picked gate closes, a crowd builds up
 * in front of it, then it opens wide. Gate positions are read from their labels, so the layout
 * lives in the stylesheet only.
 */
const OPEN = .72
const SHUT = .23
const HOLD_MS = 2000
const HURRY_MS = 5200
const EVERY = 5

/* People are drawn once on a sheet, one row per person and one column per walking pose, and
   stamped from there. The light falls from the right, where the building is. */
const CELL = { w: 16, h: 24 }
const POSES = 8
const STANDING = POSES
const MAN = 0
const WOMAN = 1
const CHILD = 2
const TINTS = [
  ['#FFE9BE', '#DDB062', '#8E6530'],
  ['#FFF6E4', '#D3BC94', '#857152'],
  ['#F3C880', '#BB8540', '#6F4B21'],
]

function drawPerson(k, who, [light, middle, dark], swing) {
  if (who === CHILD) { k.translate(0, 3.8); k.scale(.62, .62) }
  const gold = k.createLinearGradient(-4.5, 0, 4.5, 0)
  gold.addColorStop(0, dark)
  gold.addColorStop(.55, middle)
  gold.addColorStop(1, light)
  const legs = () => {
    k.beginPath()
    for (const side of [1, -1]) { k.moveTo(side * .9, 3); k.lineTo(side * (1 + swing * 2.7), 9) }
  }
  const clothes = () => {
    k.beginPath()
    if (who === WOMAN) {
      k.moveTo(-2.5, -3); k.quadraticCurveTo(-2.2, -4.1, 0, -4.1); k.quadraticCurveTo(2.2, -4.1, 2.5, -3)
      k.lineTo(4.1, 5); k.quadraticCurveTo(0, 6.2, -4.1, 5)
    } else {
      k.moveTo(-3.4, -2.6); k.quadraticCurveTo(-3.2, -4.1, 0, -4.1); k.quadraticCurveTo(3.2, -4.1, 3.4, -2.6)
      k.lineTo(2.5, 4); k.lineTo(-2.5, 4)
    }
    k.closePath()
  }
  const head = () => {
    k.beginPath()
    k.arc(.3, -7.2, 2.6, 0, 7)
    if (who === WOMAN) { k.moveTo(-1.2, -8.6); k.arc(-2.3, -8.6, 1.2, 0, 7) }
  }

  // A dark edge first, so that people stay apart in a crowd.
  k.lineCap = 'round'
  k.lineJoin = 'round'
  k.strokeStyle = '#0E0B08'
  k.lineWidth = 4.2
  legs(); k.stroke()
  k.lineWidth = 2
  clothes(); k.stroke()
  head(); k.stroke()
  k.strokeStyle = gold
  k.lineWidth = 2.2
  legs(); k.stroke()
  k.fillStyle = gold
  clothes(); k.fill()
  head(); k.fill()
}

/* Drawn at twice the size it shows on this screen: sharp, and cheap to stamp. */
function drawSheet(scale) {
  const w = Math.round(CELL.w * scale)
  const h = Math.round(CELL.h * scale)
  const image = document.createElement('canvas')
  image.width = w * (POSES + 1)
  image.height = h * 3 * TINTS.length
  const k = image.getContext('2d')
  TINTS.forEach((tint, t) => {
    for (const who of [MAN, WOMAN, CHILD]) {
      for (let pose = 0; pose <= POSES; pose += 1) {
        k.setTransform(scale, 0, 0, scale, (pose + .5) * w, (t * 3 + who + .5) * h)
        drawPerson(k, who, tint, pose === STANDING ? 0 : Math.sin((pose / POSES) * Math.PI * 2))
      }
    }
  })
  return { image, scale, w, h }
}

const newPerson = () => ({
  x: -10, pace: 1, passed: 0, walked: Math.random() * POSES,
  speed: .86 + Math.random() * .28,
  dx: Math.random() * 5 - 2.5, dy: Math.random() * 6 - 3,
  who: Math.random() < .5 ? MAN : WOMAN, child: Math.random() < .14,
  tint: Math.floor(Math.random() * TINTS.length),
})

export function startFlow(canvas, labels, first) {
  const g = canvas.getContext('2d')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const phone = window.matchMedia('(max-width: 820px)')
  const gates = labels.map(() => ({ width: OPEN, to: OPEN, shut: false, wait: 0, x: 0 }))
  let W = 0
  let H = 0
  let end = 0
  let mid = 0
  let half0 = 0
  let small = false
  let size = 1
  let lanes = []
  let tower = null
  let sheet = null
  let paints = null
  let corridor = null
  let hurry = 1
  let picked = first
  let timers = []
  let frame = 0
  let before = 0
  let visible = false
  let begun = false

  function measure() {
    const box = canvas.getBoundingClientRect()
    if (!box.width) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = box.width
    H = box.height
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    small = phone.matches
    size = small ? .72 : 1
    if (sheet?.scale !== size * dpr * 2) sheet = drawSheet(size * dpr * 2)
    half0 = small ? 34 : 54
    mid = H - half0 - 14
    const width = small ? 58 : 142
    const cols = small ? 4 : 7
    const rows = small ? 12 : 14
    const top = 6
    const tall = mid + half0 + 6 - top
    const pad = small ? 6 : 13
    const cw = (width - pad * 2) / cols
    const ch = (tall - pad * 1.6) / rows
    end = W - width
    const windows = Array.from({ length: cols * rows }, (_, i) => (
      [end + pad + (i % cols) * cw + cw * .16, top + pad + Math.floor(i / cols) * ch + ch * .18, cw * .68, ch * .62]
    ))
    const dark = new Path2D()
    windows.forEach((pane) => dark.rect(...pane))
    const lit = tower?.lit.length === windows.length
      ? tower.lit
      : Float32Array.from(windows, () => (Math.random() < .5 ? Math.random() : 0))
    tower = { x: end, width, top, tall, windows, dark, lit }

    gates.forEach((gate, i) => { gate.x = labels[i].offsetLeft })
    const n = small ? 4 : 6
    if (lanes.length !== n) {
      const apart = small ? 32 : 55
      lanes = Array.from({ length: n }, (_, i) => {
        const lane = { at: (i / (n - 1)) * 2 - 1, next: Math.random(), people: [] }
        for (let x = end - Math.random() * apart; x > 0; x -= apart * (.6 + Math.random() * .8)) lane.people.push({ ...newPerson(), x })
        return lane
      })
    }

    const across = (from, to, stops) => {
      const paint = g.createLinearGradient(from, 0, to, 0)
      stops.forEach(([at, colour]) => paint.addColorStop(at, colour))
      return paint
    }
    corridor = null
    paints = {
      // The floor is lit by the building at its end.
      floor: across(0, end, [[0, 'rgba(195,155,83,0)'], [.25, 'rgba(195,155,83,.07)'], [.8, 'rgba(195,155,83,.12)'], [1, 'rgba(255,205,130,.42)']]),
      line: across(0, end, [[0, 'rgba(195,155,83,0)'], [.12, 'rgba(195,155,83,.6)'], [1, 'rgba(232,201,122,.8)']]),
      wall: across(end, W, [[0, '#2B2118'], [1, '#17120E']]),
    }
  }

  const half = (x) => half0 * gates.reduce((least, gate) => {
    const d = (x - gate.x) / (small ? 17 : 46)
    return Math.min(least, 1 - (1 - gate.width) * Math.exp(-1.5 * d * d))
  }, 1)
  const queue = (gate, at) => gate.x - (small ? 10 : 18) - Math.abs(at) * (small ? 8 : 22)

  /* The outline and its width at every 4px. Worked out again only while a gate moves. */
  function shapeCorridor() {
    const widths = Array.from({ length: Math.ceil(end / 4) + 4 }, (_, i) => half(i * 4))
    const last = Math.floor(end / 4)
    const floor = new Path2D()
    const walls = new Path2D()
    for (let i = 0; i <= last; i += 1) { floor.lineTo(i * 4, mid - widths[i]); walls.lineTo(i * 4, mid - widths[i]) }
    floor.lineTo(end, mid - half0)
    floor.lineTo(end, mid + half0)
    for (let i = last; i >= 0; i -= 1) floor.lineTo(i * 4, mid + widths[i])
    floor.closePath()
    walls.moveTo(0, mid + widths[0])
    for (let i = 1; i <= last; i += 1) walls.lineTo(i * 4, mid + widths[i])
    corridor = { widths, floor, walls }
  }

  function move(dt) {
    const speed = (small ? 27 : 46) * hurry
    const room = small ? 9.5 : 13
    for (const gate of gates) gate.width += (gate.to - gate.width) * (1 - Math.exp(-dt * 7))

    // A shut gate still lets one person through now and then.
    gates.forEach((gate, i) => {
      if (!gate.shut) return
      gate.wait -= dt
      if (gate.wait > 0) return
      const waiting = lanes
        .map((lane) => lane.people.find((p) => !(p.passed >> i & 1) && Math.abs(p.x - queue(gate, lane.at)) < 2))
        .filter(Boolean)
      if (!waiting.length) return
      waiting[Math.floor(Math.random() * waiting.length)].passed |= 1 << i
      gate.wait = .8
    })

    for (const lane of lanes) {
      const last = lane.people[lane.people.length - 1]
      lane.next -= dt * hurry
      if (lane.next <= 0 && (!last || last.x > room)) {
        lane.people.push(newPerson())
        lane.next = .8 + Math.random() * .8
      }
      let ahead = Infinity
      for (const p of lane.people) {
        let to = Math.min(p.x + speed * p.speed * dt, ahead - room)
        gates.forEach((gate, i) => {
          const stop = queue(gate, lane.at)
          if (gate.shut && !(p.passed >> i & 1) && p.x <= stop + 1) to = Math.min(to, stop)
        })
        to = Math.max(p.x, to)
        p.pace += ((to - p.x) / (speed * dt + 1e-6) - p.pace) * Math.min(1, dt * 9)
        p.walked += (to - p.x) / (2 * size)
        p.x = to
        ahead = to
      }
      while (lane.people[0]?.x > end + 8) {
        lane.people.shift()
        const dark = [...tower.lit.keys()].filter((k) => tower.lit[k] < .35)
        if (dark.length) tower.lit[dark[Math.floor(Math.random() * dark.length)]] = 1
      }
    }
    for (let i = 0; i < tower.lit.length; i += 1) tower.lit[i] = Math.max(0, tower.lit[i] - dt * .1)
  }

  function stamp(who, tint, pose, x, y) {
    const { image, w, h } = sheet
    g.drawImage(image, pose * w, (tint * 3 + who) * h, w, h, x - (CELL.w * size) / 2, y - (CELL.h * size) / 2, CELL.w * size, CELL.h * size)
  }

  function paintCorridor() {
    if (!corridor || gates.some((gate) => Math.abs(gate.to - gate.width) > .002)) shapeCorridor()
    g.fillStyle = paints.floor
    g.fill(corridor.floor)
    g.strokeStyle = paints.line
    g.lineWidth = 1.3
    g.stroke(corridor.walls)

    // On wide screens the picked gate runs up to its quote.
    gates.forEach((gate, i) => {
      const mine = picked === EVERY || picked === i
      const reach = half0 + (small ? 7 : 12)
      const flag = !small && (picked === i || (picked === EVERY && i === 0))
      g.strokeStyle = mine ? '#E8C97A' : 'rgba(242,239,233,.2)'
      g.lineWidth = mine ? 2.2 : 1.2
      g.beginPath()
      g.moveTo(gate.x, flag ? 36 : mid - reach)
      g.lineTo(gate.x, mid - half(gate.x))
      g.moveTo(gate.x, mid + reach)
      g.lineTo(gate.x, mid + half(gate.x))
      g.stroke()
    })
  }

  function paintTower() {
    const { x, width, top, tall, windows, dark, lit } = tower
    g.fillStyle = paints.wall
    g.fillRect(x, top, width, tall)
    g.strokeStyle = 'rgba(232,201,122,.55)'
    g.lineWidth = 1.2
    g.strokeRect(x + .5, top + .5, width - 1, tall)
    // The way in glows where the corridor meets the wall.
    g.fillStyle = 'rgba(255,220,155,.95)'
    g.fillRect(x - 1, mid - half0 + 1, small ? 2 : 3, half0 * 2 - 2)
    g.fillStyle = 'rgba(120,92,60,.16)'
    g.fill(dark)
    g.fillStyle = '#FFCA84'
    windows.forEach((pane, i) => {
      if (lit[i] < .02) return
      g.globalAlpha = lit[i]
      g.fillRect(...pane)
    })
    g.globalAlpha = 1
    g.strokeStyle = 'rgba(242,239,233,.16)'
    g.lineWidth = 1
    g.beginPath()
    g.moveTo(end * .02, top + tall + .5)
    g.lineTo(W, top + tall + .5)
    g.stroke()
  }

  function paint() {
    if (!W) return
    g.clearRect(0, 0, W, H)
    paintCorridor()
    const body = 11 * size
    for (const lane of lanes) {
      for (const p of lane.people) {
        const free = Math.max(0, corridor.widths[Math.max(0, Math.round(p.x / 4))] - body)
        const x = p.x + p.dx * size
        const y = mid + lane.at * free + (p.dy * free) / half0
        const pose = p.pace < .2 ? STANDING : Math.floor(p.walked) % POSES
        g.globalAlpha = Math.max(0, Math.min(1, .2 + p.x / (end * .28)))
        if (p.child) stamp(CHILD, p.tint, pose, x - 8 * size, y)
        stamp(p.who, p.tint, pose, x, y)
      }
    }
    g.globalAlpha = 1
    paintTower()
  }

  function release() {
    gates.forEach((gate) => { gate.to = gate.shut ? 1 : OPEN; gate.shut = false })
    hurry = 2.2
  }

  function pick(i) {
    begun = true
    picked = i
    hurry = 1.6
    timers.forEach(clearTimeout)
    gates.forEach((gate, k) => {
      gate.shut = i === EVERY || k === i
      gate.to = gate.shut ? SHUT : OPEN
      gate.wait = .5
    })
    if (calm) {
      release()
      if (!tower) return
      for (let k = 0; k < 60; k += 1) move(.03)
      paint()
      return
    }
    timers = [setTimeout(release, HOLD_MS), setTimeout(() => { hurry = 1 }, HURRY_MS)]
  }

  function loop(now) {
    // On very fast screens every second frame is enough.
    if (now - before > 10) {
      move(Math.min(.05, (now - before) / 1000))
      before = now
      paint()
    }
    frame = visible ? requestAnimationFrame(loop) : 0
  }

  const sizes = new ResizeObserver(() => { measure(); paint() })
  // Runs only while it is on screen. The first pick waits until enough of it can be seen.
  const sight = new IntersectionObserver((entries) => {
    const now = entries[entries.length - 1]
    visible = now.isIntersecting
    if (!begun && now.intersectionRatio >= .3) pick(first)
    if (visible && !calm && !frame) { before = performance.now(); frame = requestAnimationFrame(loop) }
  }, { threshold: [0, .3] })
  // Nothing is prepared when the page opens, only once the reader comes near.
  const near = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    near.disconnect()
    sizes.observe(canvas)
    sight.observe(canvas)
  }, { rootMargin: '600px 0px' })
  near.observe(canvas)

  return {
    pick,
    stop() {
      visible = false
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      near.disconnect()
      sizes.disconnect()
      sight.disconnect()
    },
  }
}
