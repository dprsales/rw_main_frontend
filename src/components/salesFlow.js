/**
 * The moving picture behind SalesMethods: people walk along a corridor of five gates into a
 * building, and every one who arrives lights a window. A picked gate closes, a crowd builds up
 * in front of it, then it opens wide. Gate positions are read from their labels, so the layout
 * lives in the stylesheet only.
 */
const OPEN = .72
const SHUT = .23
const HOLD_MS = 2600
const HURRY_MS = 5800
const EVERY = 5

/* People are drawn once on a sheet, one row per person and one column per walking pose, and
   stamped from there. The light falls from the right, where the building is. */
const CELL = { w: 16, h: 24, sharp: 3 }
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

function drawSheet() {
  const sheet = document.createElement('canvas')
  sheet.width = CELL.w * CELL.sharp * (POSES + 1)
  sheet.height = CELL.h * CELL.sharp * 3 * TINTS.length
  const k = sheet.getContext('2d')
  TINTS.forEach((tint, t) => {
    for (const who of [MAN, WOMAN, CHILD]) {
      for (let pose = 0; pose <= POSES; pose += 1) {
        k.setTransform(CELL.sharp, 0, 0, CELL.sharp, (pose + .5) * CELL.w * CELL.sharp, (t * 3 + who + .5) * CELL.h * CELL.sharp)
        drawPerson(k, who, tint, pose === STANDING ? 0 : Math.sin((pose / POSES) * Math.PI * 2))
      }
    }
  })
  return sheet
}

const newPerson = () => ({
  x: -10, pace: 1, passed: 0, walked: Math.random() * POSES,
  speed: .86 + Math.random() * .28,
  dx: Math.random() * 5 - 2.5, dy: Math.random() * 6 - 3,
  who: Math.random() < .5 ? MAN : WOMAN, child: Math.random() < .14,
  tint: Math.floor(Math.random() * TINTS.length),
})

export function startFlow(canvas, labels, { first, onOpen }) {
  const g = canvas.getContext('2d')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const phone = window.matchMedia('(max-width: 820px)')
  const sheet = drawSheet()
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
    g.imageSmoothingQuality = 'high'
    small = phone.matches
    size = small ? .72 : 1
    half0 = small ? 34 : 54
    mid = H - half0 - 14
    const width = small ? 58 : 142
    const cols = small ? 4 : 7
    const rows = small ? 12 : 14
    const lit = tower?.lit.length === cols * rows ? tower.lit : new Float32Array(cols * rows)
    tower = { x: W - width, width, cols, rows, lit }
    end = tower.x
    gates.forEach((gate, i) => { gate.x = labels[i].offsetLeft })
    const n = small ? 4 : 6
    if (lanes.length !== n) {
      lanes = Array.from({ length: n }, (_, i) => ({ at: (i / (n - 1)) * 2 - 1, next: Math.random(), people: [] }))
    }
  }

  const half = (x) => half0 * gates.reduce((least, gate) => {
    const d = (x - gate.x) / (small ? 17 : 46)
    return Math.min(least, 1 - (1 - gate.width) * Math.exp(-1.5 * d * d))
  }, 1)
  const queue = (gate, at) => gate.x - (small ? 10 : 18) - Math.abs(at) * (small ? 8 : 22)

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
    const w = CELL.w * CELL.sharp
    const h = CELL.h * CELL.sharp
    g.drawImage(sheet, pose * w, (tint * 3 + who) * h, w, h, x - (CELL.w * size) / 2, y - (CELL.h * size) / 2, CELL.w * size, CELL.h * size)
  }

  function paintCorridor() {
    const edge = (side) => { for (let x = 0; x <= end; x += 4) g.lineTo(x, mid + side * half(x)) }
    g.beginPath()
    edge(-1)
    g.lineTo(end, mid + half0)
    for (let x = end; x >= 0; x -= 4) g.lineTo(x, mid + half(x))
    g.closePath()
    // The floor is lit by the building at its end.
    const floor = g.createLinearGradient(0, 0, end, 0)
    floor.addColorStop(0, 'rgba(195,155,83,0)')
    floor.addColorStop(.25, 'rgba(195,155,83,.07)')
    floor.addColorStop(.8, 'rgba(195,155,83,.12)')
    floor.addColorStop(1, 'rgba(255,205,130,.42)')
    g.fillStyle = floor
    g.fill()
    const line = g.createLinearGradient(0, 0, end, 0)
    line.addColorStop(0, 'rgba(195,155,83,0)')
    line.addColorStop(.12, 'rgba(195,155,83,.6)')
    line.addColorStop(1, 'rgba(232,201,122,.8)')
    g.strokeStyle = line
    g.lineWidth = 1.3
    for (const side of [-1, 1]) { g.beginPath(); edge(side); g.stroke() }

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
    const { x, width, cols, rows, lit } = tower
    const top = 6
    const tall = mid + half0 + 6 - top
    const pad = small ? 6 : 13
    const wall = g.createLinearGradient(x, 0, x + width, 0)
    wall.addColorStop(0, '#2B2118')
    wall.addColorStop(1, '#17120E')
    g.fillStyle = wall
    g.fillRect(x, top, width, tall)
    g.strokeStyle = 'rgba(232,201,122,.55)'
    g.lineWidth = 1.2
    g.strokeRect(x + .5, top + .5, width - 1, tall)
    // The way in glows where the corridor meets the wall.
    g.fillStyle = 'rgba(255,220,155,.95)'
    g.fillRect(x - 1, mid - half0 + 1, small ? 2 : 3, half0 * 2 - 2)
    const cw = (width - pad * 2) / cols
    const ch = (tall - pad * 1.6) / rows
    lit.forEach((v, i) => {
      g.fillStyle = `rgba(${Math.round(120 + 135 * v)},${Math.round(92 + 110 * v)},${Math.round(60 + 72 * v)},${.16 + .84 * v})`
      g.fillRect(x + pad + (i % cols) * cw + cw * .16, top + pad + Math.floor(i / cols) * ch + ch * .18, cw * .68, ch * .62)
    })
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
        const free = Math.max(0, half(p.x) - body)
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
    onOpen()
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
      for (let k = 0; k < 60; k += 1) move(.03)
      paint()
      return
    }
    timers = [setTimeout(release, HOLD_MS), setTimeout(() => { hurry = 1 }, HURRY_MS)]
  }

  function loop(now) {
    move(Math.min(.05, (now - before) / 1000 || 0))
    before = now
    paint()
    frame = visible ? requestAnimationFrame(loop) : 0
  }

  measure()
  if (W) for (let k = 0; k < 560; k += 1) move(.06)
  paint()

  const sizes = new ResizeObserver(() => { measure(); paint() })
  sizes.observe(canvas)
  // Runs only while it is on screen. The first pick waits until enough of it can be seen.
  const sight = new IntersectionObserver((entries) => {
    const now = entries[entries.length - 1]
    visible = now.isIntersecting
    if (!begun && now.intersectionRatio >= .3) pick(first)
    if (visible && !calm && !frame) { before = performance.now(); frame = requestAnimationFrame(loop) }
  }, { threshold: [0, .3] })
  sight.observe(canvas)

  return {
    pick,
    stop() {
      visible = false
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      sizes.disconnect()
      sight.disconnect()
    },
  }
}
