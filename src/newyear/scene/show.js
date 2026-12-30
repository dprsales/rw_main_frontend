/**
 * The light show: which window of the tower is on, and when.
 * Plain data, no WebGL. Rows count from the top in the drawings below and from the
 * bottom in the light map, because that is how the shader reads it.
 */
export const COLS = 18
export const ROWS = 40
/** A window bay is a little wider than a floor is high. */
export const CELL_W = 1.25

/** Beats in seconds. The clock on screen runs in real seconds up to `midnight`. */
export const BEAT = {
  firstLight: 0.55,
  pullBack: 1.35,
  pullBackFor: 3.25,
  oldYear: 2.95,
  midnight: 5,
}

const GLYPH = {
  0: ['.####.', '######', '##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'],
  2: ['.####.', '######', '##..##', '....##', '...##.', '..##..', '.##...', '######', '######'],
  6: ['.####.', '######', '##....', '#####.', '######', '##..##', '##..##', '######', '.####.'],
  7: ['######', '######', '....##', '....##', '...##.', '...##.', '..##..', '..##..', '..##..'],
}

/** Two digits per line, so the year fits a tall building: 20 above, 27 below. */
const LINES = [{ row: 3 }, { row: 14 }]
const DIGIT_COLS = [2, 10]

/** The first window to light up. It is part of both the 6 and the 7, so it never goes off. */
export const HERO = { col: 13, row: ROWS - 1 - 18 }

function yearMask(year) {
  const mask = new Uint8Array(COLS * ROWS)
  String(year).split('').forEach((digit, i) => {
    const top = LINES[i >> 1].row
    const left = DIGIT_COLS[i % 2]
    GLYPH[digit].forEach((line, r) => {
      for (let c = 0; c < line.length; c += 1) {
        if (line[c] === '#') mask[(ROWS - 1 - (top + r)) * COLS + left + c] = 1
      }
    })
  })
  return mask
}

/** Small seeded generator, so the building looks the same on every visit. */
export function seeded(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** A lamp being switched on: a quick catch, a dip, then steady. */
const switchOn = (x) => {
  if (x <= 0) return 0
  if (x < 0.05) return x / 0.05 * 0.7
  if (x < 0.1) return 0.7 - (x - 0.05) / 0.05 * 0.5
  return 0.2 + 0.8 * smooth(0.1, 0.26, x)
}

/** The very first lamp takes its time: two tries, then it holds. */
const firstLamp = (x) => {
  if (x <= 0) return 0
  if (x < 0.07) return 0.55
  if (x < 0.2) return 0.04
  if (x < 0.27) return 0.8
  if (x < 0.4) return 0.1
  return 0.1 + 0.9 * smooth(0.4, 0.72, x)
}

/**
 * Returns `write(time, out, touch)`: fills an RGBA byte map, one texel per window.
 * R room light, G fixed tint for that home, B part of the year (burns brighter), A touched.
 */
export function createShow(oldYear, newYear) {
  const rand = seeded(20272)
  const before = yearMask(oldYear)
  const after = yearMask(newYear)
  const total = COLS * ROWS
  const events = Array.from({ length: total }, () => [])
  const tint = new Float32Array(total)

  for (let i = 0; i < total; i += 1) {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    const fromTop = ROWS - 1 - row
    tint[i] = rand()
    const hero = col === HERO.col && row === HERO.row
    const away = Math.hypot((col - HERO.col) * CELL_W, row - HERO.row)
    const chance = rand()
    const jitter = rand()

    // An ordinary evening: lights come on outward from the first window.
    if (!hero && chance < 0.56) {
      events[i].push({ at: BEAT.pullBack - 0.1 + away * 0.058 + jitter * 0.35, level: 0.55 + rand() * 0.4, year: 0 })
    }

    // The old year appears, floor by floor.
    const settle = BEAT.oldYear + fromTop * 0.016 + jitter * 0.22
    if (hero) events[i].push({ at: settle, level: 1, year: 1, hold: true })
    else if (before[i]) events[i].push({ at: settle, level: 1, year: 1 })
    else events[i].push({ at: settle - 0.12, level: quiet(col, fromTop, chance, rand()), year: 0 })

    // Midnight: only the last digit changes.
    if (before[i] && !after[i]) {
      events[i].push({ at: BEAT.midnight - 0.42 + (fromTop - 14) * 0.022, level: 0, year: 0 })
    }
    if (!before[i] && after[i]) {
      events[i].push({ at: BEAT.midnight + (fromTop - 14) * 0.036, level: 1, year: 1 })
    }
  }

  return function write(time, out, touch) {
    const sinceMidnight = time - BEAT.midnight
    for (let i = 0; i < total; i += 1) {
      const row = Math.floor(i / COLS)
      let level = 0
      let year = 0
      if (i === HERO.row * COLS + HERO.col) level = firstLamp(time - BEAT.firstLight)
      for (const e of events[i]) {
        if (time < e.at) break
        const x = time - e.at
        const k = e.hold ? 1 : e.level > level ? switchOn(x) : smooth(0, 0.16, x)
        level += (e.level - level) * k
        year += (e.year - year) * smooth(0, 0.3, x)
      }

      if (sinceMidnight > 0) {
        // Twice, every home in the tower lights up from the ground to the roof.
        const first = Math.exp(-(((row - (sinceMidnight - 0.35) * 34) / 3.6) ** 2)) * 0.62
        const climb = sinceMidnight - row * 0.016
        const second = smooth(1.5, 2, climb) * (1 - smooth(2.5, 3.8, climb)) * (0.28 + 0.24 * tint[i])
        level = Math.max(level, first, second)
        // Then the year breathes very slightly, so it never looks like a still picture.
        year *= 0.95 + 0.05 * Math.sin(sinceMidnight * 1.5 + tint[i] * 6.28)
      }

      const o = i * 4
      const t = touch ? touch[i] : 0
      out[o] = Math.min(255, Math.max(level, t * 0.95) * 255)
      out[o + 1] = tint[i] * 255
      out[o + 2] = Math.min(255, year * 255)
      out[o + 3] = Math.min(255, t * 255)
    }
  }
}

/** Homes that stay softly lit around the year: many below it, very few beside it. */
function quiet(col, fromTop, chance, r) {
  const below = fromTop >= 24
  if (below) return chance < 0.4 ? 0.3 + r * 0.36 : 0
  return chance < 0.04 ? 0.24 + r * 0.1 : 0
}
