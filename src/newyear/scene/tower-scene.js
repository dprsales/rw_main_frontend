/**
 * The New Year tower in WebGL (OGL). One window lights up, the view pulls back, the
 * building writes the year, fireworks open behind it, and any window can be entered.
 *
 * Time is given from outside (`state`, driven by GSAP), so any moment can be shown again.
 */
import { Box, Camera, Geometry, Mesh, Plane, Renderer, RenderTarget, Texture, Transform, Triangle } from 'ogl'
import { BEAT, CELL_W, COLS, HERO, ROWS, createShow, seeded } from './show'
import { drawBridge, drawCity, drawRooms, drawShore, drawSign } from './drawings'
import { Drawing, prepare, takeReady } from './programs'
import {
  CROWN_FRAG, FINISH_FRAG, GLOW_DOWN_FRAG, GLOW_PICK_FRAG, GLOW_UP_FRAG, LAYER_FRAG, LOBBY_FRAG,
  SCREEN_VERT, SIGN_FRAG, SKY_FRAG, SOLID_VERT, SPARK_FRAG, SPARK_VERT, TOWER_FRAG,
} from './shaders'

const FOV = 32
const TAN = Math.tan((FOV * Math.PI) / 360)
const WIDTH = COLS * CELL_W
const DEPTH = 15
const CROWN = 4.6 // height in the middle; the roof line climbs towards the corner
const SLOPE = 0.105
const NEAR_FIRST = 2.65

const SLOTS = 8
const SPARKS = 96
const BENDS = 8
const RISE = 0.95

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (x) => { const t = clamp(x); return t * t * (3 - 2 * t) }

/** Where the tower stands on screen, for any screen shape. */
function layoutFor(width, height) {
  const aspect = width / height
  const upright = aspect < 0.85
  const yaw = upright ? -0.33 : -0.46
  const seen = WIDTH * Math.cos(yaw) + DEPTH * Math.sin(-yaw)
  const shore = upright ? 0.36 : 0.13
  const full = ROWS + CROWN + 1.6
  const tall = upright
    ? Math.max(seen / 0.78 / aspect, full / (0.915 - shore))
    : Math.max(full / (0.885 - shore), seen / 0.44 / aspect)
  return {
    aspect, upright, yaw, shore, tall,
    centre: upright ? 0 : aspect < 1.25 ? 0.5 : 0.44,
    eye: 7,
    distance: tall / (2 * TAN),
  }
}

/** A frame may take this long and still leave room for the page itself. */
const COMFORT_MS = 13

export async function createTowerScene(host, { markUrl, oldYear, newYear, pixels: budget = 3e6, onLost }) {
  const early = takeReady()
  const renderer = new Renderer({ canvas: early?.canvas, alpha: true, premultipliedAlpha: true, antialias: false, depth: false, webgl: 2, powerPreference: 'high-performance', dpr: 1 })
  const { gl } = renderer
  if (gl.isContextLost()) throw new Error('The graphics chip is gone')
  // The screen itself needs no depth buffer, but our own drawing target does, and must be cleared.
  renderer.depth = true
  gl.getExtension('EXT_color_buffer_half_float')
  const view = gl.canvas
  view.setAttribute('aria-hidden', 'true')
  host.appendChild(view)
  const lost = (event) => { event.preventDefault(); onLost?.() }
  view.addEventListener('webglcontextlost', lost)

  // the graphics chip prepares its programs while the pictures are being drawn and sent
  const ready = early?.done || prepare(gl)
  const roomPx = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192 && window.innerWidth > 800 ? 640 : 512
  const picture = (image) => {
    const texture = new Texture(gl, {
      image, premultiplyAlpha: true, minFilter: gl.LINEAR_MIPMAP_LINEAR, magFilter: gl.LINEAR, anisotropy: 4,
    })
    texture.update() // sent now, while there is time, and not with the first picture
    return texture
  }
  const mark = drawSign(markUrl)
  const art = {
    rooms: picture(drawRooms(roomPx)), skyline: picture(drawCity(true)), town: picture(drawCity(false)),
    bridge: picture(drawBridge()), shore: picture(drawShore()), sign: picture(await mark),
  }
  await ready

  const state = { time: 0, back: 0, dive: 0, sign: 0, city: 0, fade: 1, flood: 0 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const show = createShow(oldYear, newYear)
  const lights = new Uint8Array(COLS * ROWS * 4)
  const touch = new Float32Array(COLS * ROWS)
  const lightMap = new Texture(gl, {
    image: lights, width: COLS, height: ROWS, generateMipmaps: false, flipY: false,
    minFilter: gl.NEAREST, magFilter: gl.NEAREST,
  })

  const flash = [[0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0]]
  const flashTint = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
  const glowAt = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
  const burstSum = [0, 0, 0]
  const portal = [-1, -1, 0]
  const clock = { value: 0 }
  const cityOn = { value: 0 }
  const eyeLine = { value: 7 }
  const signOn = { value: 0 }

  const scene = new Transform()
  const camera = new Camera(gl, { fov: FOV, near: 0.05, far: 700 })
  let layout = layoutFor(1, 1)

  const add = (geometry, program, parent = scene) => {
    const mesh = new Mesh(gl, { geometry, program, frustumCulled: false })
    mesh.setParent(parent)
    return mesh
  }

  /* sky and city */
  const sky = add(new Plane(gl, { width: 1100, height: 460 }), new Drawing(gl, {
    vertex: SOLID_VERT, fragment: SKY_FRAG, depthTest: false, depthWrite: false,
    uniforms: { uTime: clock, uGlowAt: { value: glowAt }, uFlashTint: { value: flashTint }, uOn: cityOn, uEyeY: eyeLine },
  }))
  sky.position.set(0, 0, -260)
  sky.renderOrder = 0

  const layer = (texture, w, h, z, { gain, haze, x = 0, order, y = 0 }) => {
    const program = new Drawing(gl, {
      vertex: SOLID_VERT, fragment: LAYER_FRAG, transparent: true, depthWrite: false,
      uniforms: { uTex: { value: texture }, uGain: { value: gain }, uHaze: { value: haze }, uOn: cityOn, uBurst: { value: burstSum } },
    })
    program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    const mesh = add(new Plane(gl, { width: w, height: h }), program)
    mesh.position.set(x, h / 2 + y, z)
    mesh.renderOrder = order
    return mesh
  }
  layer(art.skyline, 430, 80.6, -190, { gain: 1.5, haze: [0.032, 0.017, 0.008], order: 1 })
  const town = layer(art.town, 330, 41.25, -110, { gain: 1.7, haze: [0.016, 0.009, 0.005], order: 3 })
  const bridge = layer(art.bridge, 176, 18.3, -46, { gain: 2, haze: [0.008, 0.005, 0.002], order: 4, y: -0.6 })

  /* tower */
  const tower = new Transform()
  tower.setParent(scene)
  const eye = [0, 0, 0]
  const block = (w, h, d, fragment, uniforms, y, order, slope = 0) => {
    const geometry = new Box(gl, { width: w, height: h, depth: d })
    // stand it on the ground with its front face at z = 0
    const { data } = geometry.attributes.position
    for (let i = 0; i < data.length; i += 3) {
      data[i + 1] = data[i + 1] > 0 ? h + slope * data[i] : 0
      data[i + 2] -= d / 2
    }
    geometry.attributes.position.needsUpdate = true
    const mesh = add(geometry, new Drawing(gl, { vertex: SOLID_VERT, fragment, uniforms: { uSize: { value: [w, h, slope || d] }, ...uniforms } }), tower)
    mesh.position.y = y
    mesh.renderOrder = order
    return mesh
  }
  block(WIDTH, ROWS, DEPTH, TOWER_FRAG, {
    uEye: { value: eye }, uLights: { value: lightMap }, uRooms: { value: art.rooms }, uRoomPx: { value: roomPx }, uTime: clock,
    uFlash: { value: flash }, uFlashTint: { value: flashTint }, uPortal: { value: portal },
  }, 0, 6)
  const crown = block(WIDTH - 1.25, CROWN, DEPTH - 1.25, CROWN_FRAG, { uOn: signOn, uSignAt: { value: [0, 2.35, 9] } }, ROWS, 6, SLOPE)
  crown.position.z = -0.6
  const lobby = block(WIDTH + 7.5, 2.1, DEPTH + 2, LOBBY_FRAG, { uOn: cityOn }, 0, 7)
  lobby.position.z = 1.1

  const signProgram = new Drawing(gl, {
    vertex: SOLID_VERT, fragment: SIGN_FRAG, transparent: true, depthWrite: false,
    uniforms: { uTex: { value: art.sign }, uOn: signOn },
  })
  signProgram.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const board = add(new Plane(gl, { width: 4.9, height: 3.73 }), signProgram, tower)
  board.position.set(0, ROWS + 2.35, -0.35)
  board.renderOrder = 8

  layer(art.shore, 128, 7, 5.5, { gain: 1.9, haze: [0.006, 0.0035, 0.0015], order: 9, y: -0.15 })

  /* fireworks */
  const sparks = makeSparks(gl)
  const at = Array.from({ length: SLOTS }, () => [0, -50, 0, 99])
  const tint = Array.from({ length: SLOTS }, () => [0, 0, 0, 1])
  const kind = Array.from({ length: SLOTS }, () => [0, 0, 0, 1])
  const pixels = { value: [1, 1] }
  const sparkProgram = new Drawing(gl, {
    vertex: SPARK_VERT, fragment: SPARK_FRAG, transparent: true, depthWrite: false,
    uniforms: { uAt: { value: at }, uTint: { value: tint }, uKind: { value: kind }, uRes: pixels, uTime: clock },
  })
  sparkProgram.setBlendFunc(gl.ONE, gl.ONE, gl.ZERO, gl.ONE)
  sparkProgram.cullFace = false
  const fireworks = add(sparks, sparkProgram)
  fireworks.renderOrder = 7.5
  let bursts = []

  /* finishing passes */
  const triangle = new Triangle(gl)
  const target = (w, h, depth = false) => new RenderTarget(gl, {
    width: w, height: h, depth, type: gl.HALF_FLOAT, internalFormat: gl.RGBA16F, minFilter: gl.LINEAR, magFilter: gl.LINEAR,
  })
  const pass = (fragment, uniforms) => new Mesh(gl, {
    geometry: triangle, frustumCulled: false,
    program: new Drawing(gl, { vertex: SCREEN_VERT, fragment, uniforms, depthTest: false, depthWrite: false }),
  })
  const pick = pass(GLOW_PICK_FRAG, { tMap: { value: null }, uStep: { value: [0, 0] } })
  const down = pass(GLOW_DOWN_FRAG, { tMap: { value: null }, uStep: { value: [0, 0] } })
  const upward = pass(GLOW_UP_FRAG, { tMap: { value: null }, tSharp: { value: null }, uStep: { value: [0, 0] }, uMix: { value: 0.6 } })
  const finish = pass(FINISH_FRAG, {
    tScene: { value: null }, tGlow: { value: null }, uRes: pixels, uShore: { value: 0 }, uReach: { value: 0 }, uSmooth: { value: 1 },
    uTime: clock, uFade: { value: 1 }, uFlood: { value: 0 }, uCalm: { value: 1 },
  })

  let main
  let steps = []
  let rises = []
  let scale = 0
  let eased = 1
  let size = { w: 1, h: 1 }

  function free(rt) {
    if (!rt) return
    rt.textures.forEach((t) => gl.deleteTexture(t.texture))
    if (rt.depthBuffer) gl.deleteRenderbuffer(rt.depthBuffer)
    gl.deleteFramebuffer(rt.buffer)
  }

  function resize() {
    size = { w: Math.max(1, host.clientWidth), h: Math.max(1, host.clientHeight) }
    layout = layoutFor(size.w, size.h)
    tower.rotation.y = layout.yaw
    bridge.position.x = layout.upright ? 4 : -34
    town.position.x = layout.upright ? 30.3 : 6
    // as sharp as the screen, within a fixed number of pixels
    scale = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(budget / (size.w * size.h))) * eased
    renderer.dpr = scale
    renderer.setSize(size.w, size.h)
    const w = gl.canvas.width
    const h = gl.canvas.height
    ;[main, ...steps, ...rises].forEach(free)
    main = target(w, h, true)
    steps = []
    rises = []
    let sw = w
    let sh = h
    for (let i = 0; i < 6 && Math.min(sw, sh) > 16; i += 1) {
      sw = Math.max(2, Math.round(sw / 2))
      sh = Math.max(2, Math.round(sh / 2))
      steps.push(target(sw, sh))
      rises.push(target(sw, sh))
    }
    pixels.value = [w, h]
    finish.program.uniforms.uReach.value = layout.upright ? 0.7 : 17
    finish.program.uniforms.uSmooth.value = scale < 1.9 ? 1 : 0
    bursts = planBursts(layout)
  }

  /* ------------------------------------------------------------- camera */

  /**
   * `u` 0: right in front of the window, 1: the whole tower. Distance changes by ratio,
   * so the move feels even all the way. The window slides from the middle of the screen
   * to its place in the final picture by shifting the lens, which keeps the walls upright.
   */
  function place(win, near, u) {
    const { yaw, aspect, distance, centre, shore: s, eye: eyeY } = layout
    const lx = (win.col + 0.5) * CELL_W - WIDTH / 2
    const hx = lx * Math.cos(yaw)
    const hy = win.row + 0.535
    const hz = -lx * Math.sin(yaw)

    const d = Math.exp(lerp(Math.log(near), Math.log(distance), u))
    const k = (d - near) / (distance - near)
    const drift = Math.sin(state.time * 0.21) * 1.6
    const px = lerp(hx + Math.sin(yaw) * near, 0, k) + (pointer.x * 5 + drift) * k
    const py = lerp(hy, eyeY, k) + pointer.y * 1.6 * k
    const pz = lerp(hz + Math.cos(yaw) * near, distance, k)

    const toward = Math.atan2(px - hx, pz - hz)
    const turn = lerp(toward, 0, smooth(u) ** 1.4)
    camera.perspective({ aspect, near: Math.max(0.05, d * 0.2) })
    camera.position.set(px, py, pz)
    camera.rotation.set(0, turn, 0)

    const rx = hx - px
    const rz = hz - pz
    const vx = rx * Math.cos(turn) - rz * Math.sin(turn)
    const vz = -(rx * Math.sin(turn) + rz * Math.cos(turn))
    const nx = vx / (vz * TAN * aspect)
    const ny = (hy - py) / (vz * TAN)
    const fz = distance - hz
    const ax = hx / (fz * TAN * aspect) + centre
    const ay = (hy - eyeY) / (fz * TAN) + (2 * s - 1) + eyeY / (distance * TAN)
    const settle = smooth(u)
    const sx = ax * settle - nx
    const sy = ay * settle - ny
    camera.projectionMatrix[8] = -sx
    camera.projectionMatrix[9] = -sy
    view.shift = [sx, sy, turn]

    // the camera as the tower sees it
    const c = Math.cos(yaw)
    const q = Math.sin(yaw)
    eye[0] = px * c - pz * q
    eye[1] = py
    eye[2] = px * q + pz * c
    return d
  }

  /** Which window is under this point of the screen, or null. */
  function windowAt(clientX, clientY) {
    const box = view.getBoundingClientRect()
    const nx = ((clientX - box.left) / box.width) * 2 - 1
    const ny = 1 - ((clientY - box.top) / box.height) * 2
    const [sx, sy, turn] = view.shift || [0, 0, 0]
    const vx = (nx - sx) * TAN * layout.aspect
    const vy = (ny - sy) * TAN
    const a = turn - layout.yaw
    const dx = vx * Math.cos(a) - Math.sin(a)
    const dz = -vx * Math.sin(a) - Math.cos(a)
    if (dz >= 0) return null
    const t = -eye[2] / dz
    const col = Math.floor((eye[0] + dx * t + WIDTH / 2) / CELL_W)
    const row = Math.floor(eye[1] + vy * t)
    return col >= 0 && col < COLS && row >= 0 && row < ROWS ? { col, row } : null
  }

  /* ---------------------------------------------------------- fireworks */

  function updateBursts(time) {
    for (let i = 0; i < SLOTS; i += 1) at[i][3] = 99
    const loud = []
    for (let i = 0; i < bursts.length; i += 1) {
      const b = bursts[i]
      const age = time - b.at
      if (age < -RISE) break
      if (age > b.life) continue
      const s = i % SLOTS
      at[s] = [b.x, b.y, b.z, age]
      tint[s] = [...b.tint, b.radius]
      kind[s] = [b.fall, b.trail, b.ring, b.life]
      if (age > 0) loud.push({ b, power: Math.exp(-age * 1.9) * (b.radius / 13) })
    }
    loud.sort((p, q) => q.power - p.power)
    burstSum.fill(0)
    const c = Math.cos(-layout.yaw)
    const q = Math.sin(-layout.yaw)
    for (let i = 0; i < 3; i += 1) {
      const hit = loud[i]
      if (!hit) { flash[i][3] = 0; glowAt[i][2] = 0; continue }
      const { b, power } = hit
      const dx = b.x
      const dy = b.y - 20
      const dz = Math.abs(b.z) * 0.6 + 10
      const len = Math.hypot(dx, dy, dz)
      flash[i] = [(dx * c + dz * q) / len, dy / len, (-dx * q + dz * c) / len, power]
      flashTint[i] = b.tint.map((v) => v * 0.42)
      // the sky is much further away, so slide the glow to stay behind its burst
      const far = (260 + camera.position.z) / (camera.position.z - b.z)
      glowAt[i] = [camera.position.x + (b.x - camera.position.x) * far, camera.position.y + (b.y - camera.position.y) * far, power]
      b.tint.forEach((v, j) => { burstSum[j] += v * power * 0.4 })
    }
  }

  /* -------------------------------------------------------------- frame */

  let entering = null

  function draw(mesh, input, out, extra) {
    const { uniforms } = mesh.program
    if (input) {
      uniforms.tMap.value = input.texture
      uniforms.uStep.value = [1 / input.width, 1 / input.height]
    }
    if (extra) uniforms.tSharp.value = extra.texture
    renderer.render({ scene: mesh, target: out, clear: false, frustumCull: false, sort: false })
  }

  function render(dt = 0.016) {
    if (!main) return
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.2)
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.2)
    for (let i = 0; i < touch.length; i += 1) if (touch[i] > 0) touch[i] = Math.max(0, touch[i] - dt / 1.5)

    clock.value = state.time
    cityOn.value = state.city
    eyeLine.value = camera.position.y
    signOn.value = state.sign
    const win = entering || HERO
    const d = entering ? place(entering, nearest(), 1 - state.dive) : place(HERO, NEAR_FIRST * nearScale(), state.back)
    if (entering) touch[entering.row * COLS + entering.col] = Math.max(touch[entering.row * COLS + entering.col], 0.9 * smooth(state.dive * 3) * (1 - smooth((state.dive - 0.45) * 3)))
    show(state.time, lights, touch)
    if (entering) lights[(entering.row * COLS + entering.col) * 4] = Math.max(lights[(entering.row * COLS + entering.col) * 4], 255 * smooth(state.dive * 4))
    lightMap.needsUpdate = true
    portal[0] = win.col
    portal[1] = win.row
    portal[2] = entering ? smooth((6 - d) / 3.4) : 0
    updateBursts(state.time)

    renderer.render({ scene, camera, target: main, clear: true, sort: true, frustumCull: false })

    draw(pick, main, steps[0])
    for (let i = 1; i < steps.length; i += 1) draw(down, steps[i - 1], steps[i])
    let glow = steps[steps.length - 1]
    for (let i = steps.length - 2; i >= 0; i -= 1) {
      upward.program.uniforms.uMix.value = i === 0 ? 0.72 : 0.62
      draw(upward, glow, rises[i], steps[i])
      glow = rises[i]
    }
    const f = finish.program.uniforms
    f.tScene.value = main.texture
    f.tGlow.value = glow.texture
    f.uFade.value = state.fade
    f.uFlood.value = state.flood
    f.uShore.value = shoreLine()
    f.uCalm.value = entering ? 1 - smooth((state.dive - 0.5) * 2.4) : 1
    renderer.render({ scene: finish, clear: true, frustumCull: false, sort: false })
  }

  /** The water line follows the foot of the tower while the camera moves. */
  function shoreLine() {
    const { position } = camera
    const dz = position.z
    if (dz < 1) return -1
    return clamp(((0 - position.y) / (dz * TAN) - camera.projectionMatrix[9] * 1) * 0.5 + 0.5, -1, 1)
  }

  const nearScale = () => Math.max(1, 0.98 / layout.aspect)
  const nearest = () => Math.min(1.05, (0.45 * CELL_W) / (TAN * layout.aspect) - 0.17) * 0.9

  /** Waits until the graphics chip has finished everything it was given. */
  async function settled() {
    const drawn = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    gl.flush()
    const from = performance.now()
    while (gl.clientWaitSync(drawn, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - from < 1500) {
      await new Promise((next) => { setTimeout(next, 1) })
    }
    gl.deleteSync(drawn)
  }

  /**
   * Draws three full moments unseen: once so everything is prepared before the film
   * starts, then again to see how fast this device is and pick a size it can keep smooth.
   */
  async function warmUp() {
    const start = { ...state }
    const moments = () => {
      for (const back of [1, 0.4, 0]) {
        Object.assign(state, { time: BEAT.midnight + 1, back, city: 1, sign: 1 })
        render(0)
      }
      return settled()
    }
    view.style.visibility = 'hidden'
    await moments()
    // the page is still loading around us, so only the quickest of a few tries is honest
    let frame = Infinity
    for (let i = 0; i < 2 && frame > COMFORT_MS; i += 1) {
      const from = performance.now()
      await moments()
      frame = Math.min(frame, (performance.now() - from) / 3)
    }
    if (frame > COMFORT_MS && scale > 1) {
      eased = Math.max(0.8, 1 / scale, Math.sqrt(COMFORT_MS / frame))
      resize()
    }
    Object.assign(state, start)
    view.style.visibility = ''
  }

  gl.clearColor(0, 0, 0, 1)
  resize()
  await warmUp()

  return {
    state,
    canvas: view,
    render,
    resize,
    windowAt,
    get upright() { return layout.upright },
    look(x, y) { pointer.tx = clamp(x, -1, 1); pointer.ty = clamp(y, -1, 1) },
    /** Light a window by hand, and a little of its neighbours. */
    light(win, power = 1) {
      for (let x = -1; x <= 1; x += 1) {
        for (let y = -1; y <= 1; y += 1) {
          const col = win.col + x
          const row = win.row + y
          if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue
          const i = row * COLS + col
          touch[i] = Math.max(touch[i], x || y ? power * 0.5 : power)
        }
      }
    },
    enter(win) { entering = win || HERO },
    /** Lower the drawing size when the device cannot keep up. Returns false at the floor. */
    ease() {
      if (eased < 0.5 || scale < 0.75) return false
      eased *= 0.8
      resize()
      return true
    },
    get scale() { return scale },
    destroy() {
      view.removeEventListener('webglcontextlost', lost)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      view.remove()
    },
  }
}

/** A sphere of directions, each a bending ribbon, plus one rising rocket for every burst. */
function makeSparks(gl) {
  const each = (BENDS + 1) * 2
  const ribbons = SLOTS * (SPARKS + 1)
  const position = new Float32Array(ribbons * each * 3)
  const info = new Float32Array(ribbons * each * 4)
  const index = new Uint16Array(ribbons * BENDS * 6)
  const rand = seeded(5)
  let n = 0
  let k = 0
  const ribbon = (dir, slot, seed) => {
    for (let j = 0; j <= BENDS; j += 1) {
      for (const side of [-1, 1]) {
        position.set(dir, n * 3)
        info.set([slot, j / BENDS, seed, side], n * 4)
        n += 1
      }
      if (j < BENDS) {
        const v = n - 2
        index.set([v, v + 1, v + 2, v + 2, v + 1, v + 3], k)
        k += 6
      }
    }
  }
  for (let s = 0; s < SLOTS; s += 1) {
    for (let i = 0; i < SPARKS; i += 1) {
      const y = 1 - ((i + 0.5) / SPARKS) * 2
      const r = Math.sqrt(1 - y * y)
      const a = i * 2.39996 + rand() * 0.25
      const wobble = 0.94 + rand() * 0.12
      ribbon([Math.cos(a) * r * wobble, y * wobble, Math.sin(a) * r * wobble], s, rand())
    }
    ribbon([0, 0, 0], s, rand())
  }
  return new Geometry(gl, {
    position: { size: 3, data: position },
    aInfo: { size: 4, data: info },
    index: { data: index },
  })
}

const TINTS = {
  gold: [3.4, 1.95, 0.62],
  champagne: [3.2, 2.35, 1.35],
  ember: [3.5, 1.35, 0.55],
  white: [2.9, 2.6, 2.3],
}

/** A minute and a half of fireworks: a full opening at midnight, then slower and calmer. */
function planBursts(layout) {
  const rand = seeded(2027)
  const list = []
  const spread = layout.upright ? 30 : 74
  const middle = layout.upright ? 0 : -14
  const low = layout.upright ? 36 : 30
  const high = layout.upright ? 58 : 50
  const names = ['gold', 'champagne', 'gold', 'ember', 'gold', 'white']
  const push = (time, x, y, extra = {}) => {
    const willow = extra.willow ?? rand() < 0.4
    list.push({
      at: time,
      x: middle + x * spread * 0.5,
      y: lerp(low, high, y),
      z: -34 - rand() * 26,
      radius: (layout.upright ? 10.5 : 13) * (0.8 + rand() * 0.45) * (extra.size || 1),
      tint: TINTS[extra.tint || names[Math.floor(rand() * names.length)]],
      fall: willow ? 1.9 : 1.15,
      trail: willow ? 0.42 : 0.24,
      ring: extra.ring ? 1 : 0,
      life: willow ? 3.1 : 2.3,
    })
  }
  const m = BEAT.midnight
  push(m + 0.12, layout.upright ? -0.55 : -0.12, 0.62, { tint: 'gold', size: 1.2, willow: true })
  push(m + 0.42, layout.upright ? 0.66 : 0.92, 0.5, { tint: 'champagne', size: 1.05, willow: false })
  push(m + 0.74, layout.upright ? 0.05 : -0.42, 0.95, { tint: 'gold', size: 1.1, willow: false })
  push(m + 1.12, layout.upright ? -0.8 : 0.5, 0.86, { tint: 'ember', size: 0.9 })
  push(m + 1.5, layout.upright ? 0.8 : 0.02, 0.4, { tint: 'gold', size: 1, willow: true })
  let time = m + 2.3
  while (time < m + 90) {
    // on wide screens keep most of them clear of the greeting on the left
    push(time, layout.upright || rand() < 0.2 ? rand() * 2 - 1 : rand() * 1.5 - 0.5, rand())
    time += 0.75 + rand() * 0.9
  }
  return list
}
