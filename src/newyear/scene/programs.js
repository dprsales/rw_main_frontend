import { Program } from 'ogl'
import {
  CROWN_FRAG, FINISH_FRAG, GLOW_DOWN_FRAG, GLOW_PICK_FRAG, GLOW_UP_FRAG, LAYER_FRAG, LOBBY_FRAG,
  SCREEN_VERT, SIGN_FRAG, SKY_FRAG, SOLID_VERT, SPARK_FRAG, SPARK_VERT, TOWER_FRAG,
} from './shaders'

/** Every program of the film, as often as it is used. */
const FILM = [
  [SOLID_VERT, TOWER_FRAG], [SCREEN_VERT, FINISH_FRAG], [SOLID_VERT, SKY_FRAG], [SOLID_VERT, LAYER_FRAG], [SOLID_VERT, LAYER_FRAG],
  [SOLID_VERT, LAYER_FRAG], [SOLID_VERT, LAYER_FRAG], [SOLID_VERT, CROWN_FRAG], [SOLID_VERT, LOBBY_FRAG], [SOLID_VERT, SIGN_FRAG],
  [SPARK_VERT, SPARK_FRAG], [SCREEN_VERT, GLOW_PICK_FRAG], [SCREEN_VERT, GLOW_DOWN_FRAG], [SCREEN_VERT, GLOW_UP_FRAG],
]

/** Finished programs waiting to be used, by their source. */
const finished = new Map()

/**
 * Has the graphics chip prepare everything at once, without holding up the page. OGL waits
 * for each program before it begins the next one, which takes far longer.
 */
export async function prepare(gl) {
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const shader = (type, source) => {
    const made = gl.createShader(type)
    gl.shaderSource(made, source)
    gl.compileShader(made)
    return made
  }
  finished.clear()
  const all = FILM.map(([vertex, fragment]) => {
    const program = gl.createProgram()
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex))
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment))
    gl.linkProgram(program)
    finished.set(vertex + fragment, [...(finished.get(vertex + fragment) || []), program])
    return program
  })
  if (!parallel) return
  const from = performance.now()
  while (!gl.isContextLost() && performance.now() - from < 4000 && all.some((program) => !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
    await new Promise((next) => { setTimeout(next, 6) })
  }
}

let early = null

/** Begins while the page behind is still being built, which is time the film would otherwise lose. */
export function getReady(canvas) {
  if (!canvas) return
  early = { canvas, done: prepare(canvas.getContext('webgl2')) }
  early.done.catch(() => { /* handled where it is used */ })
}

/** What getReady began. It can be taken once; after that the film makes its own. */
export function takeReady() {
  const taken = early
  early = null
  return taken
}

/** An OGL program that takes a finished one when there is one. */
export class Drawing extends Program {
  setShaders(source) {
    const { gl } = this
    const program = finished.get(source.vertex + source.fragment)?.pop()
    if (!program) { super.setShaders(source); return }
    gl.deleteProgram(this.program)
    this.program = program
    // OGL links once more before it reads the names of the uniforms; this one is linked already
    gl.linkProgram = () => {}
    super.setShaders({})
    delete gl.linkProgram
  }
}
