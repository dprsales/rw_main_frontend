/**
 * Shaders for the New Year tower. Colours are linear light and may go above 1;
 * FINISH_FRAG turns them into screen colour at the end.
 */
import { COLS, HERO, ROWS } from './show'

const HEAD = `#version 300 es
precision highp float;
precision highp int;
`

const HASH = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
`

export const SOLID_VERT = `${HEAD}
in vec3 position;
in vec3 normal;
in vec2 uv;
uniform mat4 modelViewMatrix, projectionMatrix;
out vec3 vP;
out vec3 vN;
out vec2 vUv;
void main() {
  vP = position;
  vN = normal;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`

export const SCREEN_VERT = `${HEAD}
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0., 1.);
}
`

/**
 * The tower. Each window is a small box the eye can look into: the ray that hits the
 * glass is followed into the room, so walls, lamp and furniture shift as you move.
 */
export const TOWER_FRAG = `${HEAD}
in vec3 vP;
in vec3 vN;
uniform vec3 uEye;
uniform vec3 uSize;
uniform sampler2D uLights;
uniform sampler2D uRooms;
uniform float uRoomPx;
uniform vec4 uFlash[3];
uniform vec3 uFlashTint[3];
uniform vec3 uPortal;
uniform float uTime;
out vec4 fragColor;
${HASH}
const float BAY = 1.25;
const vec2 LO = vec2(.05, .13);
const vec2 HI = vec2(.95, .94);
const float RECESS = .17;
const float ROOM = 1.8;
const float SETS = ROOM * .6;
const float BAR = .305;
const vec3 S = vec3(BAY, 1., 1.);
const vec2 HERO = vec2(${HERO.col}., ${HERO.row}.);

// where the lamp stands in each of the eight room drawings
const vec2 LAMPS[8] = vec2[8](vec2(.16, .635), vec2(.88, .65), vec2(.5, .64), vec2(.45, .84), vec2(.576, .57), vec2(.42, .84), vec2(.24, .68), vec2(.5, .84));

vec4 lampOf(vec2 id) {
  vec2 inside = step(vec2(0.), id) * step(id, vec2(${COLS - 1}., ${ROWS - 1}.));
  return texelFetch(uLights, ivec2(clamp(id, vec2(0.), vec2(${COLS - 1}., ${ROWS - 1}.))), 0) * inside.x * inside.y;
}
vec3 warmth(float k) { return mix(vec3(1., .60, .27), vec3(1., .74, .45), k); }

vec4 drawing(int kind, vec2 at, float lod) {
  vec2 cell = vec2(kind % 4, kind / 4);
  return textureLod(uRooms, (cell + clamp(at, .004, .996)) / vec2(4., 2.), lod);
}

vec3 roomLight(vec2 g, vec3 d, vec2 id, float footprint, bool close) {
  vec3 inv = 1. / d;
  float a = hash(id + 11.3), b = hash(id * 1.7 + 4.1), c = hash(id * 2.3 + 8.9);
  bool hero = id == HERO;
  int kind = hero ? 0 : 1 + int(a * 6.99);

  vec2 lo = vec2(0., .035), hi = vec2(1., .97);
  vec2 tw = (mix(lo, hi, step(0., d.xy)) - g) * inv.xy;
  float tb = ROOM * inv.z;
  float t = min(tb, min(tw.x, tw.y));
  vec3 h = vec3(g, 0.) + d * t;

  vec3 lampAt = vec3(LAMPS[kind], SETS - .06);
  vec3 toLamp = (lampAt - h) * S;
  float light = .15 + 1.25 / (1. + 6.5 * dot(toLamp, toLamp));

  vec3 paint = mix(vec3(.74, .55, .39), vec3(.60, .49, .41), b);
  paint = mix(paint, vec3(.34, .37, .32), step(.80, c));
  paint = mix(paint, vec3(.58, .32, .21), step(c, .14));
  // from far away all homes share one warm tone
  paint = mix(paint, vec3(.70, .54, .38), hero ? 1. : smoothstep(5., 40., footprint));
  vec3 col;
  if (t == tb) {
    col = paint * (1. - .45 * smoothstep(.075, .06, h.y));
  } else if (t == tw.y) {
    if (d.y > 0.) {
      col = vec3(.80, .71, .58);
      light += .16 * smoothstep(.18, 0., min(h.x, 1. - h.x)); // cove light along the edges
    } else {
      float plank = smoothstep(.0, .06, abs(fract(h.x * 7.) - .5) * 2. - .02);
      col = mix(vec3(.13, .070, .036), vec3(.27, .155, .082), plank) * (.8 + .4 * hash(vec2(floor(h.x * 7.), id.x)));
      float rug = smoothstep(1., .92, length((h.xz - vec2(.5, SETS)) * vec2(2.5, 1.9)));
      col = mix(col, vec3(.44, .30, .18), rug * .75);
      // what stands on the floor darkens it
      if (close) col *= 1. - .62 * drawing(kind, vec2(h.x, .02), 4.).a * exp(-abs(h.z - SETS) * 7.);
    }
  } else {
    col = paint * .80;
  }
  if (t == tw.y && t != tb) {
    // seen edge-on a floor or ceiling would flash as a thin bright line
    light = min(light, d.y > 0. ? .70 : 1.1);
    col = mix(paint * .5, col, smoothstep(.0, .07, abs(d.y)));
  }
  col *= light;

  // furniture and people stand on a plane inside the room
  vec2 q = g + d.xy * (SETS * inv.z);
  if (SETS < t * d.z && q.x > 0. && q.x < 1. && q.y > .035 && q.y < .97) {
    vec4 set = drawing(kind, vec2(q.x, (q.y - .035) / .935), log2(max(footprint, 1.)));
    vec3 dl = (lampAt - vec3(q, SETS)) * S;
    float sl = .22 + 1.1 / (1. + 7. * dot(dl, dl));
    float shade = smoothstep(.62, .95, set.g) * smoothstep(.02, 0., dot(dl.xy, dl.xy) - .012);
    col = col * (1. - set.a) + set.rgb * set.rgb * (sl + shade * 2.2);
  }

  // the lamp itself, glowing in the air of the room
  vec3 ro = vec3(g, 0.) * S, rd = normalize(d * S), rl = lampAt * S - ro;
  float along = max(dot(rl, rd), 0.);
  float miss = dot(rl, rl) - along * along;
  col += vec3(1., .76, .48) * (.008 / (miss + .008)) * .36;

  // curtains, and blinds that are half down
  if (!hero) {
    float width = .07 + .15 * b;
    float drawn = step(.45, fract(c * 5.3));
    float cloth = (1. - smoothstep(width - .014, width + .014, min(g.x, 1. - g.x))) * drawn;
    float folds = .62 + .38 * sin(g.x * 96. + a * 20.);
    col = mix(col, vec3(.62, .45, .29) * folds * (.2 + .5 * light), cloth);
    float drop = .42 + .4 * c;
    float blind = step(.80, fract(a * 7.7)) * (1. - drawn) * smoothstep(drop - .01, drop + .01, g.y);
    col = mix(col, vec3(.70, .51, .33) * (.40 + .1 * step(.5, fract(g.y * 26.))), blind);
  }
  return col;
}

// the night outside, as the glass sees it
vec3 outside(vec3 b, float size) {
  vec3 c = mix(vec3(.007, .009, .015), vec3(.075, .042, .020), exp(-abs(b.y) * 9.));
  float close = smoothstep(.012, .004, size);
  if (close > 0.) {
    vec2 g = vec2(atan(b.x, b.z) * 46., b.y * 60.);
    vec2 cell = floor(g);
    float on = step(.80, hash(cell)) * smoothstep(.20, .03, abs(b.y - .03));
    c += vec3(1., .60, .30) * on * smoothstep(.42, .0, length(fract(g) - .5)) * .16 * close * hash(cell + 3.);
  }
  return c;
}

void main() {
  vec3 ray = normalize(vP - uEye);
  bool front = vN.z > .5;
  vec2 p = front ? vec2(vP.x + uSize.x * .5, vP.y) : vec2(-vP.z, vP.y);
  vec3 d = front ? vec3(ray.x, ray.y, -ray.z) : vec3(-ray.z, ray.y, -ray.x * sign(vN.x));
  p.x /= BAY;
  d.x /= BAY;
  d.xy += 1e-5;
  d.z = max(d.z, 1e-3);

  vec2 foot = max(fwidth(p) * .75, vec2(1e-5));
  if (abs(vN.y) > .5) { fragColor = vec4(.010, .008, .006, 1.); return; }
  vec2 id = floor(p), f = p - id;
  float size = max(foot.x, foot.y);

  vec4 lamp;
  if (front) {
    lamp = lampOf(id);
  } else {
    float h = hash(id + 3.7);
    lamp = vec4(step(.70, h) * step(1.7 + h * 2.4 - 1.2, uTime) * (.42 + .42 * hash(id + 9.1)), hash(id + 1.3), 0., 0.);
  }
  float level = lamp.r * lamp.r;
  float year = lamp.b * smoothstep(.004, .022, size);
  vec3 warm = warmth(lamp.g);

  vec2 inLo = smoothstep(LO - foot, LO + foot, f), inHi = 1. - smoothstep(HI - foot, HI + foot, f);
  float open = inLo.x * inLo.y * inHi.x * inHi.y;

  // the frame of the building: dark bronze panels with a fine joint, a taller fin every third bay
  float soft = max(foot.x * BAY, foot.y);
  float near = smoothstep(.03, .006, size);
  float grain = noise(vP.xy * vec2(46., 5.)) * .6 + noise(vP.xy * 150.) * .4;
  vec2 rim = min(f, 1. - f) * vec2(BAY, 1.);
  float joint = smoothstep(.003, .003 + soft * 1.5, min(rim.x, rim.y));
  float fin = mod(id.x, 3.) == 0. ? 1. - smoothstep(.022, .022 + foot.x * 2., f.x) : 0.;
  vec3 metal = vec3(.62, .46, .32) * (.82 + .30 * grain * near);
  metal *= mix(1., .45 + .55 * joint, near);
  metal = mix(metal, vec3(1.2, .84, .50), fin * .75);
  vec3 onWall = vec3(.020, .017, .015) + vec3(.080, .044, .018) * exp(-vP.y * .24);
  if (front && open < .999) {
    // light spills out of every window onto the frame around it, across panels
    vec2 side = floor(f + .5) - 1.;
    for (int i = 0; i < 4; i++) {
      vec2 o = side + vec2(i % 2, i / 2);
      vec4 l = lampOf(id + o);
      vec2 r = f - o;
      float past = length(max(max(LO - r, r - HI), 0.) * vec2(BAY, 1.));
      onWall += warmth(l.g) * l.r * l.r * (.95 * exp(-past * 48.) + .20 * exp(-past * 11.));
    }
    // the sill catches a little more
    float sill = smoothstep(LO.y - .034 - foot.y, LO.y - .034 + foot.y, f.y) * step(f.y, .5) * inLo.x * inHi.x;
    onWall += warm * level * sill * .55 * near;
  }
  vec3 wall = metal * onWall * (front ? 1. : .55);

  // glass
  vec3 n = normalize(vN + (vec3(hash(id + 2.2), hash(id + 5.5), hash(id + 7.7)) - .5) * .034);
  vec3 bounce = reflect(ray, n);
  float mirror = .05 + .75 * pow(1. - clamp(-dot(ray, n), 0., 1.), 4.);
  vec3 burst = vec3(0.);
  for (int i = 0; i < 3; i++) {
    float hit = max(dot(bounce, uFlash[i].xyz), 0.);
    burst += uFlashTint[i] * uFlash[i].w * (pow(hit, 26.) * 1.5 + hit * .03);
  }

  vec3 pane = vec3(0.);
  float through = 0.;
  if (open > .001) {
    vec3 inv = 1. / d;
    vec2 tj = (mix(LO, HI, step(0., d.xy)) - f) * inv.xy;
    float tg = RECESS * inv.z;
    float side = min(tj.x, tj.y);
    if (side < tg) {
      // the thickness of the wall around the glass
      bool ledge = tj.y < tj.x;
      float deep = side * d.z / RECESS;
      // at eye level it is thinner than a pixel, so use its average there
      float wide = tg * (ledge ? abs(d.y) / foot.y : abs(d.x) / foot.x);
      deep = mix(.30, deep * deep, smoothstep(.6, 2.6, wide));
      pane = vec3(.010, .008, .006) + warm * level * (.10 + .80 * deep) * (ledge ? 1. : .72);
      pane += burst * .05;
    } else {
      through = 1.;
      vec2 g = f + d.xy * tg;
      vec3 room = roomLight(g, d, id, size * uRoomPx, size < .012);
      pane = room * warm * level * 2.3 + min(room, .5) * vec3(.0022, .0026, .0042);
      // the year: the same warm gold in every window that belongs to it
      vec3 gold = vec3(1., .54, .16) * (1.7 + 1.0 * g.y) * (.86 + .28 * hash(id + 3.3));
      pane = mix(pane, gold * level, year * .74);
      pane += outside(bounce, size) * mirror * 2. + burst * (mirror * 1.4 + .015);
      // one slim bar in the glass
      float bar = (1. - smoothstep(.0065, .0065 + foot.x, abs(g.x - BAR))) * .013 / (.013 + foot.x);
      pane = mix(pane, vec3(.012, .009, .007) + warm * level * .06, bar);
      // soft shadow where glass meets frame
      vec2 lip = smoothstep(vec2(0.), vec2(.05), min(g - LO, HI - g));
      pane *= .70 + .30 * lip.x * lip.y;
    }
    // a window you touch
    pane += vec3(1., .64, .30) * lamp.a * lamp.a * .35;
  }

  vec3 col = mix(wall + burst * metal * .05, pane, open);
  float gone = front && id == uPortal.xy ? uPortal.z * open * through : 0.;
  fragColor = vec4(col * (1. - gone), 1. - gone);
}
`

/** The lantern on the roof: fins that carry on from the floors below, darker behind the sign. */
export const CROWN_FRAG = `${HEAD}
in vec3 vP;
in vec3 vN;
uniform vec3 uSize;
uniform float uOn;
uniform vec3 uSignAt;
out vec4 fragColor;
void main() {
  bool front = vN.z > .5;
  float x = front ? vP.x + uSize.x * .5 : -vP.z;
  float px = max(fwidth(x), 1e-4);
  float tall = uSize.y + uSize.z * vP.x;
  float up = vP.y / tall;
  if (abs(vN.y) > .5) { fragColor = vec4(.010, .008, .006, 1.); return; }
  float fin = smoothstep(.17 + px, .17 - px, abs(fract(x / .625) - .5) * .625 * 1.6);
  float hush = front ? 1. - exp(-dot(vP.xy - uSignAt.xy, vP.xy - uSignAt.xy) / uSignAt.z) : 1.;
  vec3 col = vec3(.010, .008, .0065);
  col += vec3(1., .52, .18) * fin * uOn * hush * (1.05 * exp(-vP.y * .66) + .02);
  col += vec3(.024, .017, .010) * fin * (1. - .5 * uOn);
  float cap = smoothstep(tall - .16 - px, tall - .16 + px, vP.y);
  col += vec3(1., .60, .25) * cap * (.05 + 1.1 * uOn);
  fragColor = vec4(col * (front ? 1. : .55), 1.);
}
`

/** Glass lobby at street level: columns, a lit ceiling, people and plants inside. */
export const LOBBY_FRAG = `${HEAD}
in vec3 vP;
in vec3 vN;
uniform vec3 uSize;
uniform float uOn;
out vec4 fragColor;
${HASH}
void main() {
  bool front = vN.z > .5;
  float x = front ? vP.x : vP.z;
  float px = max(fwidth(x), 1e-4);
  if (abs(vN.y) > .5) { fragColor = vec4(vec3(.020, .013, .008) * (.4 + uOn), 1.); return; }
  float y = vP.y;
  float glass = smoothstep(.10, .14, y) * (1. - smoothstep(1.62, 1.68, y));
  float column = 1. - smoothstep(.11 - px, .11 + px, abs(fract(x / 2.5) - .5) * 2.5);
  float mullion = 1. - smoothstep(.015, .015 + px * 1.5, abs(fract(x / .625) - .5) * .625);
  float slot = floor(x / .42);
  float h = hash(vec2(slot, 4.));
  float thing = step(.52, h) * smoothstep(.17, .13, abs(fract(x / .42) - .5) * .42) * (1. - smoothstep(.5 + h * .3, .55 + h * .3, y));
  vec3 inside = vec3(1., .56, .24) * mix(.10, .50, smoothstep(.1, 1.7, y)) * (.65 + .5 * noise(vec2(x * .8, 2.)));
  inside *= 1. - .72 * thing;
  vec3 col = vec3(.014, .011, .008) + vec3(.05, .028, .012) * exp(-(uSize.y - y) * 3.);
  col = mix(col, inside * uOn * (1. - .55 * mullion), glass * (1. - column));
  col += vec3(1., .60, .26) * smoothstep(uSize.y - .16, uSize.y - .12, y) * (1. - smoothstep(uSize.y - .07, uSize.y - .04, y)) * uOn * .8;
  fragColor = vec4(col * (front ? 1. : .7), 1.);
}
`

export const SIGN_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D uTex;
uniform float uOn;
out vec4 fragColor;
void main() {
  float a = texture(uTex, vUv).a;
  vec3 col = mix(vec3(.060, .042, .022), vec3(1., .66, .30) * 2.4, uOn);
  fragColor = vec4(col * a, a);
}
`

/** City layers, bridge and shore: a drawing whose bright parts really give light. */
export const LAYER_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D uTex;
uniform float uGain;
uniform float uOn;
uniform vec3 uHaze;
uniform vec3 uBurst;
out vec4 fragColor;
void main() {
  vec4 t = texture(uTex, vUv);
  vec3 c = t.rgb * t.rgb;
  float lit = smoothstep(.06, .30, max(c.r, c.g));
  vec3 col = c * (1. - lit) + c * lit * uGain * uOn;
  col += (uHaze * exp(-vUv.y * 4.) + uBurst * .035 * vUv.y) * t.a;
  fragColor = vec4(col, t.a);
}
`

export const SKY_FRAG = `${HEAD}
in vec3 vP;
uniform float uTime;
uniform float uEyeY;
uniform vec3 uGlowAt[3];
uniform vec3 uFlashTint[3];
uniform float uOn;
out vec4 fragColor;
${HASH}
void main() {
  vec2 p = vP.xy;
  float y = p.y - uEyeY;
  if (y < 0.) {
    // flat ground on the far bank, with a few lights in it
    float k = exp(y * .12);
    vec2 cell = floor(p * vec2(.5, 1.6));
    float lamp = step(.93, hash(cell)) * smoothstep(.45, .1, length(fract(p * vec2(.5, 1.6)) - .5));
    fragColor = vec4(vec3(.006, .0048, .004) + (vec3(.030, .017, .008) * k + vec3(1., .58, .26) * lamp * .35 * k) * uOn, 1.);
    return;
  }
  vec3 col = mix(vec3(.0062, .0070, .0112), vec3(.0014, .0021, .0050), smoothstep(6., 130., y));
  col += vec3(.105, .050, .019) * exp(-y / 17.) * uOn;
  // thin smoke that only shows where something lights it
  float cloud = noise(p * .021 + vec2(uTime * .02, 0.)) * .6 + noise(p * .052 - uTime * .012) * .4;
  col += vec3(.018, .010, .0055) * cloud * exp(-y / 55.) * uOn;
  vec2 cell = floor(p / 5.), at = fract(p / 5.) - .5;
  float star = hash(cell);
  vec2 off = vec2(hash(cell + 7.), hash(cell + 13.)) - .5;
  float tw = .65 + .35 * sin(uTime * (1. + star * 3.) + star * 40.);
  float glint = hash(cell + 21.);
  col += vec3(.86, .9, 1.) * smoothstep(.10, .0, length(at - off * .8)) * step(.90, star) * tw * (.05 + .30 * glint * glint * glint) * smoothstep(20., 90., y);
  for (int i = 0; i < 3; i++) {
    vec2 q = p - uGlowAt[i].xy;
    float r = dot(q, q);
    col += uFlashTint[i] * uGlowAt[i].z * (exp(-r / 1600.) * .040 + exp(-r / 460.) * .13 * cloud);
  }
  fragColor = vec4(col, 1.);
}
`

/** Fireworks. Every spark is a ribbon that follows its own flight back in time. */
export const SPARK_VERT = `${HEAD}
in vec3 position;
in vec4 aInfo; // burst, place along the ribbon 0..1, seed, side of the ribbon
uniform mat4 viewMatrix, projectionMatrix;
uniform vec4 uAt[8];   // centre, seconds since it opened (negative while rising)
uniform vec4 uTint[8]; // colour, radius
uniform vec4 uKind[8]; // fall, trail length, ring, life
uniform vec2 uRes;
uniform float uTime;
out vec3 vTint;
out float vSide;
float hash(float n) { return fract(sin(n * 78.233) * 43758.5453); }
void main() {
  int s = int(aInfo.x + .5);
  vec4 at = uAt[s], tint = uTint[s], kind = uKind[s];
  float age = at.w, k = aInfo.y, seed = aInfo.z;
  vec3 p = at.xyz, v = vec3(0., 1., 0.), colour = tint.rgb;
  float bright = 0., wide = .1;
  bool alive = false;
  if (dot(position, position) > .01) {
    alive = age > 0. && age < kind.w;
    if (alive) {
      float core = step(.80, seed);
      vec3 dir = mix(position, normalize(vec3(position.x, position.y * .16, position.z)), kind.z);
      dir *= tint.w * mix(.88 + .24 * hash(seed * 7.), .40, core);
      float t = max(age - k * kind.y * min(1., .25 + age * 1.6), 0.);
      float slow = exp(-2.3 * t);
      p += dir * (1. - slow);
      p.y -= kind.x * t * t;
      v = dir * 2.3 * slow - vec3(0., 2. * kind.x * t, 0.);
      float left = 1. - age / kind.w;
      bright = pow(left, 1.15) * pow(1. - k, 1.6);
      bright *= mix(1., .25 + 1.2 * step(.5, hash(seed * 91. + floor(uTime * 14.))), smoothstep(.6, .2, left));
      bright *= 1. + 4.5 * exp(-age * 8.);
      colour = mix(colour, vec3(2.9, 2.3, 1.7), core * .7);
      wide = mix(.17, .045, k);
    }
  } else if (age < 0. && age > -.95) {
    alive = true;
    float q = clamp(1. + age / .95 - k * .2, 0., 1.);
    p = vec3(at.x + sin(q * 8. + seed * 6.) * .25, mix(2., at.y, 1. - (1. - q) * (1. - q)), at.z);
    bright = (1. - k) * .55 * smoothstep(1., .7, q) * step(.001, q);
    wide = mix(.13, .03, k);
  }
  vSide = aInfo.w;
  if (!alive) { gl_Position = vec4(2., 2., 2., 1.); vTint = vec3(0.); return; }
  vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.);
  vec4 b = projectionMatrix * viewMatrix * vec4(p - normalize(v + vec3(0., 1e-4, 0.)) * .05, 1.);
  vec2 along = (a.xy / a.w - b.xy / b.w) * uRes;
  along /= max(length(along), 1e-4);
  float half_ = wide * uRes.y * projectionMatrix[1][1] * .5 / a.w;
  float w = max(half_, .85);
  bright *= mix(1., half_ / w, .7);
  vec2 push = vec2(-along.y, along.x) * aInfo.w + along * step(k, .001);
  a.xy += push * w * 2. / uRes * a.w;
  gl_Position = a;
  vTint = colour * bright;
}
`

export const SPARK_FRAG = `${HEAD}
in vec3 vTint;
in float vSide;
out vec4 fragColor;
void main() {
  float a = 1. - vSide * vSide;
  fragColor = vec4(vTint * a * a, 0.);
}
`

/* ------------------------------------------------------- light spreading */

export const GLOW_PICK_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D tMap;
uniform vec2 uStep;
out vec4 fragColor;
vec3 at(vec2 o) { return min(texture(tMap, vUv + o * uStep).rgb, vec3(9.)); }
void main() {
  vec3 c = (at(vec2(-.5, -.5)) + at(vec2(.5, -.5)) + at(vec2(-.5, .5)) + at(vec2(.5, .5))) * .25;
  float l = max(c.r, max(c.g, c.b));
  fragColor = vec4(c * smoothstep(.16, 1.1, l), 1.);
}
`

export const GLOW_DOWN_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D tMap;
uniform vec2 uStep;
out vec4 fragColor;
void main() {
  vec3 c = texture(tMap, vUv).rgb * 4.;
  c += texture(tMap, vUv - uStep).rgb + texture(tMap, vUv + uStep).rgb;
  c += texture(tMap, vUv + vec2(uStep.x, -uStep.y)).rgb + texture(tMap, vUv + vec2(-uStep.x, uStep.y)).rgb;
  fragColor = vec4(c / 8., 1.);
}
`

export const GLOW_UP_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D tMap;
uniform sampler2D tSharp;
uniform vec2 uStep;
uniform float uMix;
out vec4 fragColor;
void main() {
  vec2 h = uStep;
  vec3 c = texture(tMap, vUv + vec2(-h.x * 2., 0.)).rgb + texture(tMap, vUv + vec2(h.x * 2., 0.)).rgb;
  c += texture(tMap, vUv + vec2(0., h.y * 2.)).rgb + texture(tMap, vUv + vec2(0., -h.y * 2.)).rgb;
  c += (texture(tMap, vUv + vec2(-h.x, h.y)).rgb + texture(tMap, vUv + h).rgb) * 2.;
  c += (texture(tMap, vUv + vec2(h.x, -h.y)).rgb + texture(tMap, vUv - h).rgb) * 2.;
  fragColor = vec4(mix(texture(tSharp, vUv).rgb, c / 12., uMix), 1.);
}
`

/** Lake, glow, film curve, vignette and a little grain. Leaves a hole where the window opens. */
export const FINISH_FRAG = `${HEAD}
in vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tGlow;
uniform vec2 uRes;
uniform float uShore;
uniform float uReach;
uniform float uTime;
uniform float uFade;
uniform float uFlood;
uniform float uCalm;
uniform float uSmooth;
out vec4 fragColor;
${HASH}
// Half of the film curve works on brightness only, so gold stays gold instead of turning yellow.
vec3 curve(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
vec3 film(vec3 x) {
  float peak = max(max(x.r, x.g), max(x.b, 1e-5));
  vec3 kept = x / peak * curve(vec3(peak));
  return mix(kept, curve(x), .5);
}
float grey(vec3 c) { float l = dot(c, vec3(.3, .59, .11)); return l / (1. + l); }

// smooth stair-steps on slanted edges
vec4 sceneAt(vec2 uv) {
  vec4 m = texture(tScene, uv);
  if (uSmooth < .5) return m;
  vec2 p = 1. / uRes;
  float nw = grey(texture(tScene, uv + vec2(-p.x, p.y)).rgb), ne = grey(texture(tScene, uv + p).rgb);
  float sw = grey(texture(tScene, uv - p).rgb), se = grey(texture(tScene, uv + vec2(p.x, -p.y)).rgb);
  float c = grey(m.rgb);
  float lo = min(c, min(min(nw, ne), min(sw, se))), hi = max(c, max(max(nw, ne), max(sw, se)));
  float least = max(.012, hi * .12);
  if (hi - lo < least) return m;
  // leave single points alone: stars and far windows are not edges
  float other = dot(step(vec4(least), abs(vec4(nw, ne, sw, se) - c)), vec4(1.));
  if (other < 1.5 || other > 3.5) return m;
  vec2 dir = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
  float cut = 1. / (min(abs(dir.x), abs(dir.y)) + max((nw + ne + sw + se) * .03, .004));
  dir = clamp(dir * cut, vec2(-6.), vec2(6.)) * p;
  vec4 a = .5 * (texture(tScene, uv + dir * (1. / 3. - .5)) + texture(tScene, uv + dir * (2. / 3. - .5)));
  vec4 b = a * .5 + .25 * (texture(tScene, uv - dir * .5) + texture(tScene, uv + dir * .5));
  float l = grey(b.rgb);
  return l < lo || l > hi ? a : b;
}

void main() {
  vec2 uv = vUv;
  float asp = uRes.x / uRes.y;
  float below = uShore - uv.y;
  float a = 1.;
  vec3 col;
  if (below > 0.) {
    float far = 1. / (below + .010);
    vec2 w = vec2((uv.x - .5) * asp * far, far);
    float deep = smoothstep(0., .30, below);
    float n = noise(vec2(w.x * .62, w.y * 4.6 - uTime * .7)) - .5;
    n += .6 * (noise(vec2(w.x * 1.7 + 4., w.y * 11.7 + uTime * 1.1)) - .5);
    n += .35 * (noise(vec2(w.x * 4.1 + 9., w.y * 27. - uTime * 1.6)) - .5) * smoothstep(.02, .12, below);
    float tilt = noise(vec2(w.x * 1.3 + 7., w.y * 6.1 + uTime * .5)) - .5;
    float amp = mix(.004, .052, deep);
    float back = below * (1. + uReach * below);
    vec2 r = vec2(uv.x + tilt * amp * .16 / asp, uShore + back + n * amp * (1. + uReach * .16));
    r.y = max(r.y, uShore);
    vec3 s = texture(tScene, r).rgb;
    vec3 g = texture(tGlow, r).rgb;
    col = mix(s, g * 1.5, .45 + .30 * deep);
    col *= mix(.55, .20, deep);
    col *= clamp(1. + n * 1.1, .15, 1.8);
    col += g * .07 * (1. - deep * .7);
    col += vec3(.0011, .0012, .0017);
    col *= smoothstep(0., .003, below) * .7 + .3;
  } else {
    vec4 s = sceneAt(uv);
    col = s.rgb + texture(tGlow, uv).rgb * .56;
    a = s.a;
  }
  col += vec3(1., .66, .34) * uFlood * (.35 + texture(tGlow, uv).rgb) * mix(.16, 1., a);
  col = pow(film(col * 1.15), vec3(1. / 2.2));
  vec2 v = (uv - .5) * vec2(min(asp, 1.25), 1.);
  col *= 1. - .42 * smoothstep(.34, .95, length(v)) * uCalm;
  col += (hash(uv * uRes + fract(uTime) * 91.7) - .5) * .016;
  fragColor = vec4(max(col, 0.) * uFade, uFade * a);
}
`
