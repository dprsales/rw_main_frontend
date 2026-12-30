/**
 * Everything in the scene that is drawn rather than calculated: the furniture and people
 * inside the rooms, the city behind, the cable bridge, and the lake shore. Drawn on 2D
 * canvases once, then used as textures, so there is nothing extra to download.
 */
import { CELL_W, seeded } from './show'

const TAU = Math.PI * 2

function canvas(width, height) {
  const el = document.createElement('canvas')
  el.width = width
  el.height = height
  return el
}

function box(c, x, y, w, h, r, fill) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = fill
  c.fill()
}

function poly(c, pts, fill) {
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fillStyle = fill
  c.fill()
}

function dot(c, x, y, rx, ry, fill, turn = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, turn, 0, TAU)
  c.fillStyle = fill
  c.fill()
}

/** A soft closed outline through the given points. */
function outline(c, pts) {
  const n = pts.length
  c.beginPath()
  c.moveTo(pts[0][0], pts[0][1])
  for (let i = 0; i < n; i += 1) {
    const a = pts[(i - 1 + n) % n]
    const b = pts[i]
    const d = pts[(i + 1) % n]
    const e = pts[(i + 2) % n]
    c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1])
  }
  c.closePath()
  c.fill()
}

function up(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1)
  stops.forEach(([at, color]) => g.addColorStop(at, color))
  return g
}

/* ----------------------------------------------------------------- people */

const FIGURE = '#120b06'

// Outlines in hundredths of the person's height, feet at 0.
const MAN = [
  [2.6, 87], [3, 84], [8, 82], [12.8, 79.6], [15.2, 75], [16.1, 67.5], [17.3, 60], [16.8, 55], [13.6, 50.8], [10.8, 47.8],
  [10.5, 43], [9.7, 34], [8.9, 26.5], [8.8, 19], [7.2, 6.5], [9.4, 2.4], [9, 0.2], [3.9, 0.2], [3.5, 5], [3.1, 16], [2.3, 27], [0.6, 44],
  [-1.5, 27], [-2.3, 17], [-3.5, 5.4], [-3.7, 0.2], [-9.2, 0.2], [-10, 2.2], [-7.8, 6.5], [-9.1, 19], [-9.3, 28], [-10.1, 37], [-10.7, 45.4],
  [-11.6, 41], [-13.7, 39.4], [-15.3, 42.4], [-15.2, 49], [-15.8, 58], [-15.8, 67], [-15.1, 75], [-12.6, 79.6], [-8, 82], [-3, 84], [-2.6, 87],
]
// A saree, with the end of it falling from one shoulder.
const WOMAN = [
  [2.1, 84], [2.6, 81.4], [6.8, 79.4], [10, 77], [11.6, 72], [12.1, 65], [12.4, 57.5], [12, 50], [11.2, 45], [10.9, 38],
  [10.5, 27], [11.2, 13], [12.6, 1.4], [8.4, 0.2], [0, 0.6], [-8, 0.2], [-12, 1.2], [-11.3, 13], [-11, 25], [-12.2, 29.6], [-15.8, 30.6],
  [-15.8, 39], [-14.4, 50], [-13.2, 61], [-12.4, 70], [-10.6, 77], [-6.8, 79.4], [-2.6, 81.4], [-2.1, 84],
]
const CHILD = [
  [3, 79], [4, 76.4], [10.5, 74.2], [15, 69.4], [16.8, 60], [18, 50], [17.2, 44], [14.4, 44.4], [13.2, 53], [12.2, 58], [12.6, 45], [13.2, 35.6],
  [11, 34.6], [9.8, 20], [8.8, 6.4], [11.6, 2.6], [11, 0.2], [4.2, 0.2], [4, 6], [3.2, 22], [0.4, 35], [-3.2, 22], [-4, 6], [-4.2, 0.2],
  [-11, 0.2], [-11.6, 2.6], [-8.8, 6.4], [-9.8, 20], [-11, 34.6], [-13.2, 35.6], [-12.4, 47], [-12.2, 59], [-16.4, 64], [-22.4, 68.4], [-24, 72.6],
  [-21, 74.8], [-14.4, 73.4], [-9.6, 75], [-4, 76.4], [-3, 79],
]

/** `raise`: arm up with a glass, on side 1 or -1. */
function person(c, kind, x, h, { flip = 1, raise = 0 } = {}) {
  c.save()
  c.translate(x, 0.02)
  c.scale((h / 100) * flip, h / 100)
  c.fillStyle = FIGURE
  if (kind === 'man') {
    outline(c, MAN)
    c.fillRect(-2.7, 83, 5.4, 6)
    dot(c, 0.2, 92.7, 4.9, 6.6, FIGURE)
    dot(c, 0, 94.6, 5.3, 5.2, FIGURE)
    // a sliver of the room shows between arm and body
    c.globalCompositeOperation = 'destination-out'
    poly(c, [[11.6, 71], [10.6, 61], [11.2, 53.6], [13.8, 56.6], [13.3, 64]], '#000')
    c.globalCompositeOperation = 'source-over'
  } else if (kind === 'woman') {
    outline(c, WOMAN)
    c.fillRect(-2.1, 80.6, 4.2, 6)
    dot(c, 0.3, 90.2, 4.4, 5.9, FIGURE)
    dot(c, -0.4, 91.8, 4.8, 4.9, FIGURE)
    dot(c, -4, 86.6, 2.7, 2.9, FIGURE)
    c.globalCompositeOperation = 'destination-out'
    poly(c, [[9.2, 71], [7.4, 62.4], [8.4, 54], [10.2, 60]], '#000')
    c.globalCompositeOperation = 'source-over'
  } else {
    outline(c, CHILD)
    c.fillRect(-3, 74, 6, 8)
    dot(c, 0, 88.4, 8, 9.4, FIGURE)
    dot(c, 0, 91, 8.7, 7.6, FIGURE)
  }
  if (raise) {
    c.lineWidth = 4.4
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.strokeStyle = FIGURE
    c.beginPath()
    c.moveTo(11.5 * raise, 78)
    c.lineTo(21 * raise, 79.5)
    c.lineTo(20 * raise, 94)
    c.stroke()
    poly(c, [[17.6 * raise, 104], [23 * raise, 104], [21.2 * raise, 96.5], [19.4 * raise, 96.5]], '#ffdfa6')
  }
  c.restore()
}

/* ------------------------------------------------------------------ rooms */

/** Rooms are drawn in floor heights: x runs 0 to 1.25, y runs 0 (floor) to 1 (ceiling). */
export const ROOM_GRID = { cols: 4, rows: 2 }

const WOOD = '#3a2412'

function frame(c, x, y, w, h, art) {
  box(c, x, y, w, h, 0.004, '#20140a')
  box(c, x + 0.012, y + 0.012, w - 0.024, h - 0.024, 0.002, '#e9dcc3')
  art?.(x + 0.032, y + 0.032, w - 0.064, h - 0.064)
}

function floorLamp(c, x, h = 0.6) {
  dot(c, x, 0.022, 0.05, 0.011, '#1c120a')
  box(c, x - 0.005, 0.02, 0.01, h - 0.1, 0.004, '#5e4322')
  poly(c, [[x - 0.082, h - 0.1], [x + 0.082, h - 0.1], [x + 0.052, h + 0.05], [x - 0.052, h + 0.05]],
    up(c, h - 0.1, h + 0.05, [[0, '#fffaf0'], [1, '#ffe2ae']]))
}

function pendant(c, x, y, w = 0.12) {
  box(c, x - 0.0025, y, 0.005, 1 - y, 0, '#20140a')
  c.beginPath()
  c.moveTo(x - w / 2, y - 0.02)
  c.quadraticCurveTo(x - w * 0.42, y + 0.07, x, y + 0.075)
  c.quadraticCurveTo(x + w * 0.42, y + 0.07, x + w / 2, y - 0.02)
  c.closePath()
  c.fillStyle = up(c, y - 0.02, y + 0.08, [[0, '#fff6e2'], [0.28, '#b98a45'], [1, '#54391a']])
  c.fill()
}

function plant(c, x, h = 0.5, lean = 1) {
  poly(c, [[x - 0.05, 0.02], [x + 0.05, 0.02], [x + 0.066, 0.16], [x - 0.066, 0.16]], up(c, 0.02, 0.16, [[0, '#42301f'], [1, '#8d6f4e']]))
  for (let i = 0; i < 11; i += 1) {
    const a = -1.2 + (i / 10) * 2.4
    const len = (h - 0.16) * (0.7 + 0.3 * Math.cos(a * 1.3)) * (i % 3 === 1 ? 0.86 : 1)
    const tipX = x + Math.sin(a) * len * 0.78 * lean
    const tipY = 0.15 + Math.cos(a * 0.95) * len
    const midX = x + Math.sin(a) * len * 0.24
    const midY = 0.15 + len * 0.6
    c.beginPath()
    c.moveTo(x, 0.14)
    c.quadraticCurveTo(midX - 0.024, midY, tipX, tipY)
    c.quadraticCurveTo(midX + 0.03, midY - 0.03, x, 0.14)
    c.fillStyle = ['#1f3524', '#2f4b32', '#456444'][i % 3]
    c.fill()
  }
}

function sofa(c, x, w, dark, light) {
  const cloth = up(c, 0.08, 0.42, [[0, dark], [1, light]])
  box(c, x + 0.03, 0.09, w - 0.06, 0.32, 0.05, cloth)
  box(c, x + 0.075, 0.06, w - 0.15, 0.14, 0.028, up(c, 0.06, 0.2, [[0, dark], [1, light]]))
  c.fillStyle = 'rgba(0,0,0,.22)'
  c.fillRect(x + w / 2 - 0.003, 0.08, 0.006, 0.11)
  box(c, x, 0.055, 0.09, 0.25, 0.04, cloth)
  box(c, x + w - 0.09, 0.055, 0.09, 0.25, 0.04, cloth)
  box(c, x + 0.04, 0.02, 0.016, 0.045, 0, WOOD)
  box(c, x + w - 0.056, 0.02, 0.016, 0.045, 0, WOOD)
}

function cushion(c, x, y, s, fill, turn = 0.2) {
  c.save()
  c.translate(x, y)
  c.rotate(turn)
  box(c, -s / 2, -s / 2, s, s, s * 0.22, fill)
  c.restore()
}

function carton(c, x, y, w, h) {
  box(c, x, y, w, h, 0.004, up(c, y, y + h, [[0, '#7a5433'], [1, '#b98c5e']]))
  c.fillStyle = 'rgba(240,220,184,.75)'
  c.fillRect(x + w / 2 - 0.012, y, 0.024, h)
  c.fillStyle = 'rgba(30,18,8,.4)'
  c.fillRect(x, y + h - 0.01, w, 0.004)
}

const ROOMS = [
  // 0: moving-in day. The first window of the film, so it carries the most detail.
  (c) => {
    frame(c, 0.98, 0.56, 0.15, 0.22, (x, y, w, h) => {
      box(c, x, y, w, h, 0, '#c9a066')
      dot(c, x + w * 0.62, y + h * 0.68, w * 0.2, w * 0.2, '#f3e3c3')
      poly(c, [[x, y], [x, y + h * 0.36], [x + w * 0.3, y + h * 0.36], [x + w * 0.3, y + h * 0.62], [x + w * 0.56, y + h * 0.62], [x + w * 0.56, y + h * 0.24], [x + w, y + h * 0.24], [x + w, y]], '#4b331b')
    })
    floorLamp(c, 0.2, 0.66)
    plant(c, 0.425, 0.46, 0.62)
    person(c, 'man', 0.625, 0.6)
    person(c, 'woman', 0.745, 0.555, { flip: -1 })
    carton(c, 0.86, 0.02, 0.25, 0.17)
    carton(c, 0.9, 0.19, 0.17, 0.12)
  },
  // 1: living room
  (c) => {
    frame(c, 0.36, 0.56, 0.5, 0.25, (x, y, w, h) => {
      box(c, x, y, w, h, 0, '#5d4023')
      poly(c, [[x, y], [x + w * 0.3, y + h * 0.7], [x + w * 0.52, y + h * 0.3], [x + w * 0.74, y + h * 0.85], [x + w, y]], '#b98a4f')
    })
    sofa(c, 0.24, 0.74, '#3a2018', '#7d4a34')
    cushion(c, 0.42, 0.27, 0.12, '#c59a5f', 0.2)
    cushion(c, 0.8, 0.27, 0.12, '#dccbb0', -0.25)
    floorLamp(c, 1.1, 0.68)
  },
  // 2: dinner
  (c) => {
    pendant(c, 0.45, 0.66, 0.16)
    pendant(c, 0.8, 0.66, 0.16)
    for (const x of [0.12, 0.4, 0.74, 1.02]) {
      box(c, x, 0.16, 0.11, 0.022, 0.006, WOOD)
      box(c, x + (x < 0.6 ? 0 : 0.096), 0.16, 0.014, 0.28, 0.006, WOOD)
      box(c, x, 0.02, 0.012, 0.15, 0, WOOD)
      box(c, x + 0.098, 0.02, 0.012, 0.15, 0, WOOD)
    }
    box(c, 0.22, 0.27, 0.82, 0.026, 0.008, '#6f4826')
    box(c, 0.31, 0.02, 0.02, 0.26, 0, '#3f2814')
    box(c, 0.93, 0.02, 0.02, 0.26, 0, '#3f2814')
    for (const x of [0.38, 0.5, 0.75, 0.88]) box(c, x, 0.296, 0.016, 0.045, 0.006, '#f7e3c0')
    box(c, 0.62, 0.296, 0.026, 0.1, 0.01, '#24382a')
  },
  // 3: books
  (c) => {
    const rand = seeded(7)
    box(c, 0.1, 0.02, 0.78, 0.84, 0.008, '#3a2512')
    const spines = ['#8d6433', '#c4a87a', '#57261c', '#2c3f31', '#d6c8ab', '#66492a', '#221e1a', '#a4763e']
    for (let s = 0; s < 5; s += 1) {
      const y = 0.05 + s * 0.163
      box(c, 0.12, y, 0.74, 0.142, 0, '#1a1008')
      let x = 0.128
      while (x < 0.83) {
        const w = 0.012 + rand() * 0.016
        if (rand() < 0.12) { x += 0.05; continue }
        c.fillStyle = spines[Math.floor(rand() * spines.length)]
        c.fillRect(x, y, w, 0.08 + rand() * 0.045)
        x += w + 0.002
      }
    }
    plant(c, 1.04, 0.66, 0.8)
  },
  // 4: someone at the window
  (c) => {
    sofa(c, 0.1, 0.52, '#1c2f2a', '#3f6157')
    cushion(c, 0.25, 0.26, 0.11, '#c59a5f', 0.2)
    floorLamp(c, 0.72, 0.6)
    person(c, 'man', 0.98, 0.58)
  },
  // 5: a couple
  (c) => {
    frame(c, 0.16, 0.56, 0.2, 0.26, (x, y, w, h) => box(c, x, y, w, h, 0, '#8a6032'))
    plant(c, 0.24, 0.44)
    person(c, 'man', 0.7, 0.59)
    person(c, 'woman', 0.835, 0.545)
  },
  // 6: a family of three
  (c) => {
    pendant(c, 0.3, 0.7, 0.18)
    box(c, 1.02, 0.02, 0.16, 0.36, 0.008, '#472d17')
    box(c, 1.045, 0.38, 0.045, 0.085, 0.02, '#dccbb0')
    person(c, 'man', 0.5, 0.59)
    person(c, 'child', 0.685, 0.36)
    person(c, 'woman', 0.83, 0.545)
  },
  // 7: a New Year get-together
  (c) => {
    c.lineWidth = 0.005
    c.strokeStyle = '#6b4c28'
    c.beginPath()
    c.moveTo(0, 0.9)
    c.quadraticCurveTo(0.32, 0.76, 0.62, 0.88)
    c.quadraticCurveTo(0.95, 0.76, 1.25, 0.9)
    c.stroke()
    for (let i = 0; i < 13; i += 1) {
      const x = 0.05 + i * 0.096
      const y = 0.88 - Math.abs(Math.sin((x / 1.25) * TAU)) * 0.07
      poly(c, [[x, y], [x + 0.046, y], [x + 0.023, y - 0.062]], i % 2 ? '#d3a457' : '#f4e2c0')
    }
    person(c, 'man', 0.32, 0.58, { raise: 1 })
    person(c, 'woman', 0.64, 0.545)
    person(c, 'man', 0.93, 0.59, { flip: -1, raise: 1 })
  },
]

export function drawRooms(size) {
  const el = canvas(size * ROOM_GRID.cols, size * ROOM_GRID.rows)
  const c = el.getContext('2d')
  const cell = canvas(size, size)
  const d = cell.getContext('2d')
  ROOMS.forEach((draw, i) => {
    const col = i % ROOM_GRID.cols
    const row = Math.floor(i / ROOM_GRID.cols)
    // y up, in floor heights; first row of the sheet at the bottom
    d.setTransform(1, 0, 0, 1, 0, 0)
    d.clearRect(0, 0, size, size)
    d.setTransform(size / CELL_W, 0, 0, -size, 0, size)
    draw(d)
    c.drawImage(cell, col * size, el.height - (row + 1) * size)
  })
  return el
}

/* ------------------------------------------------------------------- city */

const warmLight = (rand, a) => (rand() < 0.1
  ? `rgba(206,220,255,${a * 0.75})`
  : `rgba(255,${186 + Math.floor(rand() * 32)},${104 + Math.floor(rand() * 44)},${a})`)

/** One layer of the city. The far one is smaller, paler and closer together. */
export function drawCity(far) {
  const W = far ? 2048 : 3072
  const H = 384
  const el = canvas(W, H)
  const c = el.getContext('2d')
  const rand = seeded(far ? 41 : 97)
  const body = far ? ['#141216', '#211a17'] : ['#0b0a0b', '#120e0c']

  const tower = (x, w, h) => {
    const y = H - h
    const g = c.createLinearGradient(0, y, 0, H)
    g.addColorStop(0, body[0])
    g.addColorStop(1, body[1])
    c.fillStyle = g
    c.fillRect(x, y, w, h)
    const crown = rand()
    if (crown < 0.34) c.fillRect(x + w * 0.18, y - 8, w * 0.64, 9)
    else if (crown < 0.5) c.fillRect(x + w * 0.46, y - 24, 1.6, 25)
    else if (crown < 0.62) poly(c, [[x, y + 1], [x + w, y + 1], [x + w, y - w * 0.32]], body[0])
    // some of the nearer buildings carry a line of light along the roof or up one corner
    const strip = rand()
    c.fillStyle = `rgba(255,${190 + Math.floor(rand() * 24)},122,.85)`
    if (!far && strip < 0.16) c.fillRect(x, y, w, 1.8)
    else if (!far && strip < 0.24) c.fillRect(x + w - 2, y, 1.6, h)
    // homes with the lights on
    const sx = far ? 4.6 : 6.4
    const sy = far ? 5.4 : 7.6
    const ww = far ? 1.8 : 2.8
    const wh = far ? 2 : 3
    const busy = 0.08 + rand() * 0.26
    for (let yy = y + 7; yy < H - 8; yy += sy) {
      for (let xx = x + 3.5; xx < x + w - ww - 2; xx += sx) {
        if (rand() > busy) continue
        c.fillStyle = warmLight(rand, 0.25 + rand() * (far ? 0.4 : 0.6))
        c.fillRect(xx, yy, ww, wh)
      }
    }
  }

  let x = -20
  while (x < W) {
    const w = far ? 18 + rand() * 38 : 40 + rand() * 62
    const wave = 0.5 + 0.5 * Math.sin((x / W) * 12.5 + (far ? 1.2 : 4.1)) * Math.sin((x / W) * 4.7 + 2)
    const h = far ? 62 + rand() * 150 * wave + 50 * wave : 40 + rand() * 128 * wave + 18 * wave
    tower(x, w, h)
    x += w * (far ? 0.84 : 0.96) + rand() * (far ? 5 : 34)
  }
  if (!far) charminar(c, W * 0.322, H, 118)
  return el
}

/** Charminar, small and lit, so the skyline can only be Hyderabad. */
function charminar(c, x, base, h) {
  const u = h / 100
  const X = (v) => x + v * u
  const Y = (v) => base - v * u
  const stone = c.createLinearGradient(0, Y(100), 0, Y(0))
  stone.addColorStop(0, '#d9a45c')
  stone.addColorStop(0.45, '#b9813f')
  stone.addColorStop(1, '#6b4420')
  const block = (a, b, w, t, fill = stone) => { c.fillStyle = fill; c.fillRect(X(a), Y(b + t), w * u, t * u) }
  // clear the sky behind it
  block(-25, 0, 50, 46)
  block(-21, 46, 42, 7)
  block(-25, 44.5, 50, 1.8, '#f0c27a')
  block(-21, 53, 42, 1.4, '#f0c27a')
  for (const m of [-24, 24]) {
    block(m - 3.2, 0, 6.4, 78)
    for (const ring of [45, 60, 73]) block(m - 4.8, ring, 9.6, 2.2, '#f3ca86')
    c.fillStyle = stone
    c.beginPath()
    c.ellipse(X(m), Y(80), 3.9 * u, 5.4 * u, 0, 0, TAU)
    c.fill()
    block(m - 0.4, 84, 0.8, 9, '#f3ca86')
  }
  // the two minarets on the far side
  for (const m of [-15, 15]) {
    block(m - 2, 52, 4, 22)
    block(m - 3, 66, 6, 1.6, '#e3b670')
    c.fillStyle = stone
    c.beginPath()
    c.ellipse(X(m), Y(75), 2.5 * u, 3.8 * u, 0, 0, TAU)
    c.fill()
    block(m - 0.3, 78, 0.6, 6, '#e3b670')
  }
  const arch = (a, w, b, t, fill) => {
    c.fillStyle = fill
    c.beginPath()
    c.moveTo(X(a - w / 2), Y(b))
    c.lineTo(X(a - w / 2), Y(b + t * 0.55))
    c.quadraticCurveTo(X(a - w / 2), Y(b + t * 0.86), X(a), Y(b + t))
    c.quadraticCurveTo(X(a + w / 2), Y(b + t * 0.86), X(a + w / 2), Y(b + t * 0.55))
    c.lineTo(X(a + w / 2), Y(b))
    c.closePath()
    c.fill()
  }
  arch(0, 25, 0, 38, '#2a180a')
  arch(0, 19, 0, 31, '#ffcf83')
  arch(0, 14, 0, 25, '#3a210d')
  for (let i = -2; i <= 2; i += 1) arch(i * 7.6, 4.4, 47, 5.4, '#ffdc9e')
}

/** Durgam Cheruvu cable bridge: two towers, fans of lit cables, a lit road. */
export function drawBridge() {
  const W = 3072
  const H = 320
  const el = canvas(W, H)
  const c = el.getContext('2d')
  const deck = H - 62
  const pylons = [W * 0.27, W * 0.73]

  c.lineCap = 'round'
  for (const px of pylons) {
    const top = 14
    for (const side of [-1, 1]) {
      for (let i = 0; i < 15; i += 1) {
        const from = top + 8 + i * 7.5
        const reach = (15 - i) * 42
        const g = c.createLinearGradient(px, from, px + side * reach, deck)
        g.addColorStop(0, 'rgba(255,206,128,.9)')
        g.addColorStop(1, 'rgba(255,170,84,.2)')
        c.strokeStyle = g
        c.lineWidth = 1.7
        c.beginPath()
        c.moveTo(px, from)
        c.lineTo(px + side * reach, deck)
        c.stroke()
      }
    }
    const body = c.createLinearGradient(0, top, 0, H)
    body.addColorStop(0, '#ffd894')
    body.addColorStop(0.5, '#9c6a2e')
    body.addColorStop(1, '#24160a')
    poly(c, [[px - 3, top], [px + 3, top], [px + 9, H], [px - 9, H]], body)
  }

  c.fillStyle = '#120c08'
  c.fillRect(0, deck, W, 9)
  c.fillStyle = 'rgba(255,196,112,.9)'
  c.fillRect(0, deck - 1, W, 2)
  for (let x = 14; x < W; x += 31) {
    c.fillStyle = '#ffe0ac'
    c.fillRect(x, deck - 8, 2.4, 2.4)
  }
  c.fillStyle = '#0d0906'
  for (let x = 40; x < W; x += 170) c.fillRect(x, deck + 8, 8, H - deck)
  return el
}

/** The near shore, in front of the tower: trees, palms and path lamps. 32 px to one floor. */
export function drawShore() {
  const W = 4096
  const H = 224
  const el = canvas(W, H)
  const c = el.getContext('2d')
  const rand = seeded(311)
  const lamps = []
  for (let x = 40; x < W; x += 118 + rand() * 60) lamps.push(x)
  const nearLamp = (x) => Math.max(...lamps.map((l) => Math.exp(-((x - l) ** 2) / 1400)))

  const leaf = (x, y, r, light) => {
    const v = Math.round(9 + light * 46)
    c.fillStyle = `rgb(${v + 3},${v},${Math.round(v * 0.62)})`
    c.beginPath()
    c.arc(x, y, r, 0, TAU)
    c.fill()
  }
  const tree = (x, s) => {
    c.fillStyle = '#0a0705'
    poly(c, [[x - s * 0.028, H], [x + s * 0.028, H], [x + s * 0.014, H - s * 0.6], [x - s * 0.014, H - s * 0.6]], '#0a0705')
    const lit = nearLamp(x)
    for (let i = 0; i < 130; i += 1) {
      const a = rand() * TAU
      const d = Math.sqrt(rand()) * s * 0.36
      const lx = x + Math.cos(a) * d * 1.08
      const ly = H - s * 0.66 + Math.sin(a) * d * 0.8
      const lower = (ly - (H - s * 0.98)) / (s * 0.62)
      leaf(lx, ly, s * (0.018 + rand() * 0.04), lit * Math.max(0, lower) * (0.2 + rand() * 0.8) * 0.8)
    }
  }
  const palm = (x, s) => {
    c.strokeStyle = '#0b0806'
    c.lineWidth = s * 0.03
    c.beginPath()
    c.moveTo(x, H)
    c.quadraticCurveTo(x + s * 0.05, H - s * 0.5, x + s * 0.02, H - s * 0.8)
    c.stroke()
    for (let i = 0; i < 13; i += 1) {
      const a = -Math.PI * (0.02 + (i / 12) * 0.96)
      const L = s * (0.3 + rand() * 0.08)
      const ex = x + s * 0.02 + Math.cos(a) * L
      const ey = H - s * 0.8 + Math.sin(a) * L * 0.62 + L * 0.34
      c.lineWidth = s * 0.02
      c.strokeStyle = i % 2 ? '#14100a' : '#0c0906'
      c.beginPath()
      c.moveTo(x + s * 0.02, H - s * 0.8)
      c.quadraticCurveTo(x + s * 0.02 + Math.cos(a) * L * 0.6, H - s * 0.8 + Math.sin(a) * L * 0.8, ex, ey)
      c.stroke()
    }
  }

  for (let x = 10; x < W; x += 52 + rand() * 96) {
    if (rand() < 0.2) palm(x, 118 + rand() * 34)
    else tree(x, 62 + rand() * 46)
  }
  // hedge along the water
  for (let x = 0; x < W; x += 3) leaf(x + rand() * 3, H - 8 - rand() * 9, 3 + rand() * 5, nearLamp(x) * rand() * 0.55)
  c.fillStyle = '#080605'
  c.fillRect(0, H - 9, W, 9)

  for (const x of lamps) {
    c.fillStyle = '#1b130b'
    c.fillRect(x - 0.8, H - 62, 1.6, 56)
    const g = c.createRadialGradient(x, H - 64, 0, x, H - 64, 15)
    g.addColorStop(0, 'rgba(255,236,200,1)')
    g.addColorStop(0.16, 'rgba(255,200,122,.7)')
    g.addColorStop(1, 'rgba(255,164,76,0)')
    c.fillStyle = g
    c.fillRect(x - 15, H - 79, 30, 30)
    const pool = c.createRadialGradient(x, H - 6, 0, x, H - 6, 60)
    pool.addColorStop(0, 'rgba(255,186,104,.34)')
    pool.addColorStop(1, 'rgba(255,164,76,0)')
    c.save()
    c.translate(0, (H - 6) * 0.86)
    c.scale(1, 0.14)
    c.fillStyle = pool
    c.fillRect(x - 60, H - 66, 120, 120)
    c.restore()
  }
  return el
}

/** The RW mark, white on clear, for the sign on the roof. */
export async function drawSign(markUrl) {
  const img = new Image()
  img.decoding = 'async'
  img.src = markUrl
  await img.decode()
  const el = canvas(632, 480)
  const c = el.getContext('2d')
  c.drawImage(img, 0, 0, el.width, el.height)
  c.globalCompositeOperation = 'source-in'
  c.fillStyle = '#fff'
  c.fillRect(0, 0, el.width, el.height)
  return el
}
