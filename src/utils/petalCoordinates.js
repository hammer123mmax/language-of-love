import * as THREE from 'three'

/* ------------------------------------------------------------------ *
 * Counts — must total exactly 22,186 instances
 * ------------------------------------------------------------------ */
export const LANGUAGE_COUNT = 117
/* A rose has a handful of broad petals per whorl, not dozens of slivers:
 * 19 narrow outer petals merge into one continuous ring and the bloom stops
 * reading as petals. 50 broad ones keep visible blade edges.
 * 50 petals x 26 x 15 = 19,500 keeps the instance budget exact. */
export const PETALS_PER_LAYER = [3, 5, 6, 7, 8, 10, 11] // 50 petals
export const PETAL_ALONG = 26
export const PETAL_ACROSS = 15
export const PETALS_TOTAL = PETALS_PER_LAYER.reduce((a, b) => a + b, 0)
export const PETAL_PARTICLES = PETALS_TOTAL * PETAL_ALONG * PETAL_ACROSS // 19,500

export const STEM_ALONG = 62
export const STEM_AROUND = 17
export const LEAF_ALONG = 34
export const LEAF_ACROSS = 24
export const STEM_PARTICLES = STEM_ALONG * STEM_AROUND // 1,054
export const LEAF_PARTICLES = LEAF_ALONG * LEAF_ACROSS // 816
export const GREEN_PARTICLES = STEM_PARTICLES + LEAF_PARTICLES * 2 // 2,686

export const TOTAL_PARTICLES = PETAL_PARTICLES + GREEN_PARTICLES // 22,186

/* ------------------------------------------------------------------ *
 * World layout — the receptacle sits just above the stem top, so the
 * bloom reads as one object growing out of the stalk.
 * ------------------------------------------------------------------ */
export const STEM_TOP = -0.45
export const STEM_LENGTH = 6.6
export const FLOWER_CENTER = new THREE.Vector3(0, 0.6, 0)
export const BLOOM_RADIUS = 2.14
export const BLOOM_TOP = 1.3

const WORD_HEIGHT = 0.082
const WORD_MIN_WIDTH = 0.1
const WORD_MAX_WIDTH = 0.28
const DEG = Math.PI / 180
const GOLDEN = 2.399963229728653

/* ------------------------------------------------------------------ *
 * Deterministic RNG — every reload produces the same flower
 * ------------------------------------------------------------------ */
function mulberry32(seed) {
  let a = seed >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ------------------------------------------------------------------ *
 * sRGB colour helpers. The shader writes display-referred values
 * straight to the framebuffer, so no colour-management round trip.
 * ------------------------------------------------------------------ */
function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
function mixRgb(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}
function rampRgb(stops, t) {
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1)
  const i = Math.min(stops.length - 2, Math.floor(x))
  return mixRgb(stops[i], stops[i + 1], x - i)
}
function scaleRgb(rgb, k, add = 0) {
  return [rgb[0] * k + add, rgb[1] * k + add, rgb[2] * k + add]
}

/* ------------------------------------------------------------------ *
 * Petal whorls (index 0 = innermost heart of the rose)
 *
 * tilt is measured from +Y, so a NEGATIVE tiltTip rolls the petal tip
 * back over the axis — that inward curl is what closes the rose heart
 * instead of leaving a spike.
 *
 * The whorls are tuned for a DOME, not a spire: inner petals are short
 * and near-vertical, middle petals are the tallest, outer petals lean
 * out and droop. Without that, w0 rises 1.4 above a flat w6 disc and
 * the bloom reads as a spike standing in a plate.
 * ------------------------------------------------------------------ */
const PETAL_LAYERS = [
  {
    attachR: 0.05, attachY: 0.1, len: 1.05, tilt0: 18, tiltTip: -25, width: 0.42, cup: 1.3,
    reflex: 0.0, ruffle: 0.0, bend: 2.2, spiral: 0.9, opacity: 0.62,
    ramp: ['#3E0413', '#7C0A2B', '#B81443'],
  },
  {
    attachR: 0.11, attachY: 0.02, len: 1.32, tilt0: 26, tiltTip: -12, width: 0.5, cup: 1.25,
    reflex: 0.0, ruffle: 0.02, bend: 1.8, spiral: 0.72, opacity: 0.6,
    ramp: ['#59071C', '#A11039', '#DE2A62'],
  },
  {
    attachR: 0.18, attachY: -0.05, len: 1.42, tilt0: 38, tiltTip: 2, width: 0.58, cup: 1.1,
    reflex: 0.06, ruffle: 0.04, bend: 1.5, spiral: 0.56, opacity: 0.58,
    ramp: ['#75092A', '#C4184B', '#F0487F'],
  },
  {
    attachR: 0.27, attachY: -0.12, len: 1.46, tilt0: 46, tiltTip: 12, width: 0.64, cup: 0.98,
    reflex: 0.18, ruffle: 0.07, bend: 1.35, spiral: 0.44, opacity: 0.56,
    ramp: ['#920F33', '#DC2360', '#FF6C9C'],
  },
  {
    attachR: 0.36, attachY: -0.19, len: 1.48, tilt0: 54, tiltTip: 26, width: 0.7, cup: 0.86,
    reflex: 0.34, ruffle: 0.11, bend: 1.3, spiral: 0.34, opacity: 0.54,
    ramp: ['#AC1746', '#E8507F', '#FF96BC'],
  },
  {
    attachR: 0.46, attachY: -0.26, len: 1.58, tilt0: 62, tiltTip: 40, width: 0.72, cup: 0.72,
    reflex: 0.6, ruffle: 0.16, bend: 1.28, spiral: 0.25, opacity: 0.52,
    ramp: ['#BE2A5C', '#E8699A', '#FFA9CB'],
  },
  {
    attachR: 0.56, attachY: -0.33, len: 1.55, tilt0: 71, tiltTip: 55, width: 0.76, cup: 0.6,
    reflex: 0.8, ruffle: 0.22, bend: 1.25, spiral: 0.17, opacity: 0.5,
    ramp: ['#C43562', '#EE85AC', '#FFB4D2'],
  },
].map((l) => ({
  ...l,
  tilt0: l.tilt0 * DEG,
  tiltTip: l.tiltTip * DEG,
  colors: l.ramp.map(hexToRgb),
  highlight: hexToRgb('#FFF1F7'),
}))

const STEM_RAMP = ['#0A3D20', '#126B36', '#1C9A4E'].map(hexToRgb)
const LEAF_RAMP = ['#0C5C36', '#17A968', '#7CF0BE'].map(hexToRgb)
const LEAF_EDGE = hexToRgb('#B6FFE0')

/* ------------------------------------------------------------------ *
 * Petal surface
 * ------------------------------------------------------------------ */
function petalProfile(u) {
  const claw = Math.pow(Math.min(1, u / 0.09), 0.55)
  const blade = 0.55 + 0.45 * Math.sin(Math.PI * (0.1 + 0.78 * Math.pow(u, 0.7)))
  const tip = 1 - 0.5 * Math.pow(u, 10)
  return claw * blade * tip
}

/** Closed-bud variant: every whorl folds inward so the tips converge on
 * one apex, which is what makes the bud a teardrop instead of a ball. */
/* A closed bud is an ovoid, not a spike: outer whorls attach lower and lean
 * out, then curl back in so every tip converges on one apex around y≈0.95.
 * len therefore grows with layerIndex to compensate for the dropping attachY. */
function budConfigFor(layer, layerIndex) {
  return {
    attachR: 0.05 + layerIndex * 0.026,
    attachY: 0.06 - layerIndex * 0.063,
    len: layer.len * (0.63 + layerIndex * 0.045),
    tilt0: (7 + layerIndex * 3) * DEG,
    tiltTip: -(10 + layerIndex * 1.5) * DEG,
    width: layer.width * 0.62,
    cup: layer.cup * 1.1,
    reflex: 0,
    ruffle: layer.ruffle * 0.15,
    bend: 1.05,
    spiral: layer.spiral * 0.45,
    colors: layer.colors,
    highlight: layer.highlight,
    opacity: layer.opacity,
  }
}

const LUT_STEPS = 96

/** Integrates dr/ds = sin(tilt), dy/ds = cos(tilt) along the petal midrib. */
function buildMidribLUT(cfg) {
  const rs = new Float64Array(LUT_STEPS + 1)
  const ys = new Float64Array(LUT_STEPS + 1)
  let r = cfg.attachR
  let y = cfg.attachY
  rs[0] = r
  ys[0] = y
  const du = 1 / LUT_STEPS
  const span = cfg.tiltTip - cfg.tilt0
  for (let i = 1; i <= LUT_STEPS; i++) {
    const t0 = cfg.tilt0 + span * Math.pow((i - 1) * du, cfg.bend)
    const t1 = cfg.tilt0 + span * Math.pow(i * du, cfg.bend)
    const tm = (t0 + t1) * 0.5
    r = Math.max(0.012, r + Math.sin(tm) * cfg.len * du)
    y += Math.cos(tm) * cfg.len * du
    rs[i] = r
    ys[i] = y
  }
  return { rs, ys }
}

function sampleMidrib(lut, u) {
  const f = Math.max(0, Math.min(1, u)) * LUT_STEPS
  const i = Math.min(LUT_STEPS - 1, Math.floor(f))
  const t = f - i
  return {
    r: lut.rs[i] + (lut.rs[i + 1] - lut.rs[i]) * t,
    y: lut.ys[i] + (lut.ys[i + 1] - lut.ys[i]) * t,
  }
}

const _T = new THREE.Vector3()
const _A = new THREE.Vector3()
const _Z = new THREE.Vector3()
const _M = new THREE.Matrix4()

/**
 * Point + right-handed basis on a petal surface.
 * Basis +Z points at the concave face, so words read from inside the bloom.
 */
function samplePetal(cfg, lut, u, v, theta, out) {
  const tilt = cfg.tilt0 + (cfg.tiltTip - cfg.tilt0) * Math.pow(u, cfg.bend)
  const { r, y } = sampleMidrib(lut, u)

  const ruffle = 1 + cfg.ruffle * Math.sin(v * 9.4 + u * 6.1) * u * u
  const w = cfg.width * petalProfile(u) * ruffle * (1 - 0.08 * v * v)
  /* outer petals roll their margins back at the tip; inner ones stay cupped */
  const curl = cfg.cup * w * (1 - cfg.reflex * u * u * 0.9)

  const ct = Math.cos(theta)
  const st = Math.sin(theta)
  const sinT = Math.sin(tilt)
  const cosT = Math.cos(tilt)

  _T.set(ct * sinT, cosT, st * sinT)
  _A.set(-st, 0, ct)
  _Z.crossVectors(_A, _T).normalize()

  out.position.set(ct * r, y, st * r)
  out.position.addScaledVector(_A, v * w)
  out.position.addScaledVector(_Z, curl * v * v)

  _M.makeBasis(_A, _T, _Z)
  out.quaternion.setFromRotationMatrix(_M)
  return out
}

/* ------------------------------------------------------------------ *
 * Stem
 * ------------------------------------------------------------------ */
const _c0 = new THREE.Vector3()
const _c1 = new THREE.Vector3()
const _c2 = new THREE.Vector3()
const _tan = new THREE.Vector3()
const _nrm = new THREE.Vector3()
const _bin = new THREE.Vector3()
const _azi = new THREE.Vector3()
const _AXIS_Z = new THREE.Vector3(0, 0, 1)

function stemCurve(t, target) {
  const y = STEM_TOP - t * STEM_LENGTH
  const x = Math.sin(t * 2.3) * 0.7 * Math.pow(t, 0.85) + Math.sin(t * 5.7) * 0.06
  const z = Math.cos(t * 1.8 + 0.7) * 0.5 * Math.pow(t, 0.95)
  return target.set(x, y, z)
}

function sampleStem(t, phi, out) {
  stemCurve(Math.max(0, t - 0.004), _c0)
  stemCurve(Math.min(1, t + 0.004), _c1)
  stemCurve(t, _c2)

  _tan.subVectors(_c1, _c0).normalize()
  _nrm.crossVectors(_tan, _AXIS_Z)
  if (_nrm.lengthSq() < 1e-6) _nrm.set(1, 0, 0)
  _nrm.normalize()
  _bin.crossVectors(_tan, _nrm).normalize()

  const radius = 0.13 + 0.09 * t + Math.sin(t * 21 + phi * 3) * 0.011
  const cp = Math.cos(phi)
  const sp = Math.sin(phi)

  out.position.copy(_c2).addScaledVector(_nrm, cp * radius).addScaledVector(_bin, sp * radius)

  _azi.copy(_nrm).multiplyScalar(-sp).addScaledVector(_bin, cp).normalize()
  _Z.crossVectors(_azi, _tan).normalize()
  _M.makeBasis(_azi, _tan, _Z)
  out.quaternion.setFromRotationMatrix(_M)
  return out
}

/* ------------------------------------------------------------------ *
 * Leaves
 * ------------------------------------------------------------------ */
function leafProfile(s) {
  return Math.pow(Math.sin(Math.PI * Math.pow(s, 0.62)), 0.85) * Math.min(1, s / 0.05)
}

const LEAVES = [
  { attach: 0.3, azimuth: 0.62, length: 2.6, halfWidth: 0.9, fold: 0.5, rise: 0.32, droop: 0.4, tilt: 0.2 },
  { attach: 0.56, azimuth: 3.62, length: 2.3, halfWidth: 0.8, fold: 0.55, rise: 0.26, droop: 0.48, tilt: -0.16 },
]

const _UP = new THREE.Vector3(0, 1, 0)

function leafControlPoints(leaf) {
  const p0 = stemCurve(leaf.attach, new THREE.Vector3())
  const dir = new THREE.Vector3(Math.cos(leaf.azimuth), leaf.tilt, Math.sin(leaf.azimuth)).normalize()
  const p1 = p0.clone().addScaledVector(dir, leaf.length * 0.48)
  p1.y += leaf.length * leaf.rise
  const p2 = p0.clone().addScaledVector(dir, leaf.length)
  p2.y -= leaf.length * leaf.droop
  return { p0, p1, p2 }
}

function sampleLeaf(pts, leaf, s, v, out) {
  const is = 1 - s

  out.position.copy(pts.p0).multiplyScalar(is * is)
  out.position.addScaledVector(pts.p1, 2 * is * s)
  out.position.addScaledVector(pts.p2, s * s)

  _tan.copy(pts.p1).sub(pts.p0).multiplyScalar(2 * is)
  _tan.addScaledVector(_c0.copy(pts.p2).sub(pts.p1), 2 * s)
  _tan.normalize()

  _nrm.crossVectors(_tan, _UP)
  if (_nrm.lengthSq() < 1e-6) _nrm.set(0, 0, 1)
  _nrm.normalize()
  _Z.crossVectors(_nrm, _tan).normalize()

  const hw = leaf.halfWidth * leafProfile(s) * (1 + 0.05 * Math.sin(s * 42))
  out.position.addScaledVector(_nrm, v * hw)
  out.position.addScaledVector(_Z, leaf.fold * hw * v * v)

  _M.makeBasis(_nrm, _tan, _Z)
  out.quaternion.setFromRotationMatrix(_M)
  return out
}

/* ------------------------------------------------------------------ *
 * Nebula spawn cloud + pre-stem cluster
 * ------------------------------------------------------------------ */
function nebulaPoint(rand, target) {
  const radius = 8 + Math.pow(rand(), 0.55) * 21
  const theta = rand() * Math.PI * 2 + radius * 0.085
  const flat = 0.42 + 0.58 * rand()
  const y = (rand() - 0.5) * 2 * radius * 0.42 * flat - 1.2
  return target.set(Math.cos(theta) * radius, y, Math.sin(theta) * radius)
}

function clusterPoint(rand, depth, angle) {
  const radius = 0.08 + rand() * 0.24
  return new THREE.Vector3(
    Math.cos(angle + depth * 3.1) * radius,
    -0.2 - depth * 0.5 + (rand() - 0.5) * 0.22,
    Math.sin(angle + depth * 3.1) * radius,
  )
}

function quadSizeFor(aspect) {
  const w = Math.min(WORD_MAX_WIDTH, Math.max(WORD_MIN_WIDTH, WORD_HEIGHT * aspect))
  return { x: w, y: w / aspect }
}

/* ------------------------------------------------------------------ *
 * Main generator
 * ------------------------------------------------------------------ */
export function generateFlowerData(cells) {
  if (!Array.isArray(cells) || cells.length === 0) {
    throw new Error('generateFlowerData needs the atlas cell list')
  }

  const rand = mulberry32(20261215)
  const count = TOTAL_PARTICLES

  /* Eight vec4 attributes per instance. WebGL only guarantees 16 vertex
   * attribute slots; the base quad claims position and uv, so 8 packed vec4s
   * leave comfortable headroom and no wasted instanceMatrix slots. */
  const aFrom = new Float32Array(count * 4) // nebula xyz | convergeStart
  const aBud = new Float32Array(count * 4) // bud xyz    | convergeDur
  const aTarget = new Float32Array(count * 4) // bloom xyz  | openStart
  const aParams = new Float32Array(count * 4) // size.x, size.y, openDur, opacity
  const aQuatBud = new Float32Array(count * 4)
  const aQuatBloom = new Float32Array(count * 4)
  const aColor = new Float32Array(count * 4) // rgb | per-instance random seed
  const aUvBox = new Float32Array(count * 4)

  const langFinish = Array.from({ length: LANGUAGE_COUNT }, () => [])

  let cursor = 0

  const push = (inst) => {
    const i4 = cursor * 4

    aFrom.set([inst.startPos.x, inst.startPos.y, inst.startPos.z, inst.timing[0]], i4)
    aBud.set([inst.budPos.x, inst.budPos.y, inst.budPos.z, inst.timing[1]], i4)
    aTarget.set([inst.targetPos.x, inst.targetPos.y, inst.targetPos.z, inst.timing[2]], i4)
    aParams.set([inst.size.x, inst.size.y, inst.timing[3], inst.opacity], i4)

    aQuatBud.set([inst.budQuat.x, inst.budQuat.y, inst.budQuat.z, inst.budQuat.w], i4)
    aQuatBloom.set([inst.targetQuat.x, inst.targetQuat.y, inst.targetQuat.z, inst.targetQuat.w], i4)

    aColor.set([inst.rgb[0], inst.rgb[1], inst.rgb[2], rand()], i4)
    aUvBox.set([inst.cell.uOffset, inst.cell.vOffset, inst.cell.uScale, inst.cell.vScale], i4)

    langFinish[inst.cell.index % LANGUAGE_COUNT].push(inst.timing[0] + inst.timing[1])
    cursor++
  }

  const cellAt = (n) => cells[Math.abs(n) % cells.length]
  const petalSample = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() }

  /* ---------------- petals: 19,500 ---------------- */
  const nebulaTmp = new THREE.Vector3()

  PETAL_LAYERS.forEach((layer, layerIndex) => {
    const petals = PETALS_PER_LAYER[layerIndex]
    const baseBud = budConfigFor(layer, layerIndex)
    const layerOffset = layerIndex * GOLDEN
    /* outer whorls unfurl first, the heart last — a rose opens from outside in */
    const openStart = 4.1 + (6 - layerIndex) * 0.24
    const openDur = 1.45 + layerIndex * 0.11
    const bloomLUTBase = buildMidribLUT(layer)
    const budLUTBase = buildMidribLUT(baseBud)

    for (let p = 0; p < petals; p++) {
      const thetaBase = (p / petals) * Math.PI * 2 + layerOffset
      const lenScale = 0.9 + rand() * 0.2
      const widthScale = 0.88 + rand() * 0.24
      const tiltBias = (rand() - 0.5) * 12 * DEG
      const petalShade = 0.84 + rand() * 0.3

      const bloomCfg = {
        ...layer,
        len: layer.len * lenScale,
        width: layer.width * widthScale,
        tilt0: layer.tilt0 + tiltBias,
        tiltTip: layer.tiltTip + tiltBias * 1.5,
        attachR: layer.attachR * (0.82 + rand() * 0.36),
        attachY: layer.attachY + (rand() - 0.5) * 0.12,
      }
      const budCfg = { ...baseBud, len: baseBud.len * lenScale, width: baseBud.width * widthScale }
      /* per-petal midribs would need a LUT each; the shared LUT plus the
       * per-petal scale factors below keeps the whorl coherent and cheap */
      const bloomLUT = lenScale === 1 ? bloomLUTBase : buildMidribLUT(bloomCfg)
      const budLUT = lenScale === 1 ? budLUTBase : buildMidribLUT(budCfg)

      for (let a = 0; a < PETAL_ALONG; a++) {
        const uRaw = (a + 0.5) / PETAL_ALONG
        const rowStagger = (a % 2 === 0 ? 0.25 : -0.25) / PETAL_ACROSS

        for (let c = 0; c < PETAL_ACROSS; c++) {
          const vRaw = ((c + 0.5) / PETAL_ACROSS) * 2 - 1 + rowStagger

          const u = Math.min(0.995, Math.max(0.012, uRaw + (rand() - 0.5) * 0.06))
          const v = Math.min(0.985, Math.max(-0.985, vRaw + (rand() - 0.5) * 0.12))
          const theta = thetaBase + bloomCfg.spiral * u + (rand() - 0.5) * 0.011

          samplePetal(bloomCfg, bloomLUT, u, v, theta, petalSample)
          const targetPos = petalSample.position.clone()
          const targetQuat = petalSample.quaternion.clone()

          samplePetal(budCfg, budLUT, u, v * 0.9, thetaBase + budCfg.spiral * u, petalSample)
          const budPos = petalSample.position.clone()
          const budQuat = petalSample.quaternion.clone()

          const cell = cellAt(cursor * 31 + layerIndex * 17 + p * 7)
          const size = quadSizeFor(cell.aspect)

          const tipMix = Math.pow(u, 1.5)
          const edge = Math.abs(v)
          const radius = targetPos.length()

          /* ramp along the petal, then bake in three depth cues so adjacent
           * petals separate instead of merging into one pink mass:
           * key light from above, cavity darkening toward the axis, and a
           * rim highlight on the petal margin */
          let rgb = rampRgb(layer.colors, 0.12 + tipMix * 0.88)
          const keyLight = 0.8 + 0.34 * THREE.MathUtils.clamp((targetPos.y + 0.5) / 2.0, 0, 1)
          const cavity = 0.66 + 0.34 * THREE.MathUtils.smoothstep(radius, 0.15, BLOOM_RADIUS)
          /* shadowed lateral margins are what separate neighbouring petals into
           * blades; only the tip centre catches the highlight */
          const margin = Math.pow(edge, 2.2)
          rgb = scaleRgb(rgb, keyLight * cavity * petalShade * (1 - 0.3 * margin))
          rgb = mixRgb(rgb, layer.highlight, Math.pow(tipMix, 3) * (1 - margin) * 0.3)

          const opacity =
            layer.opacity * (0.84 + 0.32 * rand()) * (1 - 0.22 * edge * edge) * (0.9 + 0.2 * cavity)

          const convergeStart = Math.pow(rand(), 1.6) * 1.6 + (rand() < 0.12 ? 2.2 + rand() * 3.5 : 0)
          const convergeDur = 0.8 + rand() * 0.45
          const oStart = openStart + (rand() - 0.5) * 0.7 + u * 0.3
          const oDur = openDur * (0.85 + rand() * 0.3)

          push({
            startPos: nebulaPoint(rand, nebulaTmp),
            budPos,
            budQuat,
            targetPos,
            targetQuat,
            cell,
            size,
            rgb,
            opacity,
            timing: [convergeStart, convergeDur, oStart, oDur],
          })
        }
      }
    }
  })

  /* ---------------- stem: 1,054 ---------------- */
  const stemSample = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() }

  for (let a = 0; a < STEM_ALONG; a++) {
    const t = (a + 0.5) / STEM_ALONG
    for (let r = 0; r < STEM_AROUND; r++) {
      const phi = (r / STEM_AROUND) * Math.PI * 2 + t * 1.6 + (rand() - 0.5) * 0.06
      sampleStem(Math.min(0.999, Math.max(0.001, t)), phi, stemSample)

      /* stem alternates English (cell 0) / Czech (cell 1) so the close-up beat is readable */
      const cell = cells[r % 2 === 0 ? 0 : 1]
      const size = quadSizeFor(cell.aspect)
      const light = 0.72 + 0.52 * Math.max(0, Math.cos(phi - 0.9))
      const rgb = scaleRgb(rampRgb(STEM_RAMP, 0.15 + t * 0.75), light)

      push({
        startPos: nebulaPoint(rand, new THREE.Vector3()),
        budPos: clusterPoint(rand, t, phi),
        budQuat: stemSample.quaternion.clone(),
        targetPos: stemSample.position.clone(),
        targetQuat: stemSample.quaternion.clone(),
        cell,
        size: { x: size.x * 1.85, y: size.y * 1.85 },
        rgb,
        opacity: 0.82,
        timing: [
          0.1 + Math.pow(rand(), 1.5) * 0.9,
          0.7 + rand() * 0.35,
          0.7 + t * 1.4 + (rand() - 0.5) * 0.25,
          1.0 + rand() * 0.4,
        ],
      })
    }
  }

  /* ---------------- two leaves: 816 each ---------------- */
  const leafSample = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() }

  LEAVES.forEach((leaf, leafIndex) => {
    const pts = leafControlPoints(leaf)

    for (let a = 0; a < LEAF_ALONG; a++) {
      const s = (a + 0.5) / LEAF_ALONG
      for (let c = 0; c < LEAF_ACROSS; c++) {
        const v = ((c + 0.5) / LEAF_ACROSS) * 2 - 1
        const ss = Math.min(0.997, Math.max(0.008, s + (rand() - 0.5) * 0.018))
        const vv = Math.min(0.97, Math.max(-0.97, v + (rand() - 0.5) * 0.06))

        sampleLeaf(pts, leaf, ss, vv, leafSample)

        /* leaves too: English / Czech, readable where green words face the camera */
        const cell = cells[c % 2 === 0 ? 0 : 1]
        const size = quadSizeFor(cell.aspect)
        const glow = 0.82 + rand() * 0.36
        let rgb = rampRgb(LEAF_RAMP, 0.1 + ss * 0.55 + Math.abs(vv) * 0.35)
        rgb = mixRgb(rgb, LEAF_EDGE, Math.pow(Math.abs(vv), 3) * 0.42 * (0.4 + ss))
        rgb = scaleRgb(rgb, glow)

        push({
          startPos: nebulaPoint(rand, new THREE.Vector3()),
          budPos: clusterPoint(rand, 0.25 + leafIndex * 0.2, ss * 3),
          budQuat: leafSample.quaternion.clone(),
          targetPos: leafSample.position.clone(),
          targetQuat: leafSample.quaternion.clone(),
          cell,
          size: { x: size.x * 1.6, y: size.y * 1.6 },
          rgb,
          opacity: 0.86,
          timing: [
            0.3 + Math.pow(rand(), 1.5) * 1.0,
            0.8 + rand() * 0.4,
            2.2 + leafIndex * 0.5 + ss * 1.1 + (rand() - 0.5) * 0.25,
            1.2 + rand() * 0.4,
          ],
        })
      }
    }
  })

  if (cursor !== count) {
    throw new Error(`Particle count mismatch: produced ${cursor}, expected ${count}`)
  }

  const sortedFinish = new Float32Array(count)
  for (let i = 0; i < count; i++) sortedFinish[i] = aFrom[i * 4 + 3] + aBud[i * 4 + 3]
  sortedFinish.sort()

  /* A language counts as "spoken" once half of its own instances have landed,
   * so the counter is derived from real data instead of a scripted ramp. */
  const sortedLangFinish = new Float32Array(LANGUAGE_COUNT)
  for (let i = 0; i < LANGUAGE_COUNT; i++) {
    const times = langFinish[i]
    if (times.length === 0) {
      sortedLangFinish[i] = Infinity
      continue
    }
    times.sort((a, b) => a - b)
    sortedLangFinish[i] = times[Math.floor(times.length * 0.5)]
  }
  sortedLangFinish.sort()

  return {
    count,
    petalCount: PETAL_PARTICLES,
    greenCount: GREEN_PARTICLES,
    arrays: { aFrom, aBud, aTarget, aParams, aQuatBud, aQuatBloom, aColor, aUvBox },
    sortedFinish,
    sortedLangFinish,
    langCoverage: langFinish.map((t) => t.length),
  }
}

/** How many sentences have landed by time `t` — binary search over sorted finish times. */
export function countFinished(sortedFinish, t) {
  let lo = 0
  let hi = sortedFinish.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (sortedFinish[mid] <= t) lo = mid + 1
    else hi = mid
  }
  return lo
}

/** How many of the 117 languages are half-spoken by time `t`. */
export function countLanguages(sortedLangFinish, t) {
  let lo = 0
  let hi = sortedLangFinish.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (sortedLangFinish[mid] <= t) lo = mid + 1
    else hi = mid
  }
  return lo
}
