import * as THREE from 'three'

/* ------------------------------------------------------------------ *
 * Counts — must total exactly 22,186 instances
 * ------------------------------------------------------------------ */
export const LANGUAGE_COUNT = 117
export const PETALS_PER_LAYER = [3, 5, 8, 13, 13, 17, 19] // 78 petals
export const PETAL_ALONG = 25
export const PETAL_ACROSS = 10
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
 * World layout
 * ------------------------------------------------------------------ */
export const STEM_TOP = -0.55
export const STEM_LENGTH = 10.6
export const FLOWER_CENTER = new THREE.Vector3(0, 0.9, 0)

const WORD_HEIGHT = 0.095
const WORD_MIN_WIDTH = 0.12
const WORD_MAX_WIDTH = 0.3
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
 * Petal layer definitions (index 0 = innermost)
 * ------------------------------------------------------------------ */
const PETAL_LAYERS = [
  { r0: 0.14, len: 1.8, tilt0: 2, tiltTip: 16, width: 0.62, cup: 1.0, yBase: 1.25, bend: 1.25, spiral: 0.62, ramp: ['#4A0518', '#8E0C31', '#C4184B'], opacity: 0.5 },
  { r0: 0.28, len: 2.1, tilt0: 8, tiltTip: 26, width: 0.76, cup: 0.9, yBase: 0.9, bend: 1.28, spiral: 0.5, ramp: ['#6E0A24', '#B3123F', '#E02A63'], opacity: 0.55 },
  { r0: 0.48, len: 2.6, tilt0: 14, tiltTip: 38, width: 0.95, cup: 0.78, yBase: 0.62, bend: 1.3, spiral: 0.4, ramp: ['#8E0F30', '#D61F58', '#F5548C'], opacity: 0.6 },
  { r0: 0.76, len: 3.0, tilt0: 22, tiltTip: 52, width: 1.16, cup: 0.68, yBase: 0.3, bend: 1.32, spiral: 0.3, ramp: ['#B31444', '#EE3A7C', '#FF87B4'], opacity: 0.65 },
  { r0: 1.1, len: 3.4, tilt0: 34, tiltTip: 70, width: 1.36, cup: 0.6, yBase: 0.0, bend: 1.34, spiral: 0.22, ramp: ['#C22A5E', '#E86F9C', '#FFB3D2'], opacity: 0.7 },
  { r0: 1.5, len: 3.8, tilt0: 48, tiltTip: 84, width: 1.48, cup: 0.55, yBase: -0.28, bend: 1.36, spiral: 0.16, ramp: ['#D13A78', '#EE85AE', '#FFC9DE'], opacity: 0.74 },
  { r0: 1.9, len: 3.9, tilt0: 62, tiltTip: 96, width: 1.55, cup: 0.52, yBase: -0.5, bend: 1.38, spiral: 0.11, ramp: ['#DE5590', '#F49BBE', '#FFE3EC'], opacity: 0.78 },
].map((l) => ({ ...l, tilt0: l.tilt0 * DEG, tiltTip: l.tiltTip * DEG, colors: l.ramp.map(hexToRgb) }))

const STEM_RAMP = ['#0A3D20', '#126B36', '#1C9A4E'].map(hexToRgb)
const LEAF_RAMP = ['#0C5C36', '#17A968', '#7CF0BE'].map(hexToRgb)
const LEAF_EDGE = hexToRgb('#B6FFE0')

/* ------------------------------------------------------------------ *
 * Petal surface
 * ------------------------------------------------------------------ */
function petalProfile(u) {
  const base = Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * Math.pow(u, 0.85))), 0.85)
  return base * (1 - 0.24 * Math.pow(u, 3))
}

function budConfigFor(layer, layerIndex) {
  return {
    r0: 0.05 + layerIndex * 0.02,
    len: layer.len * 0.46,
    tilt0: 2 * DEG,
    tiltTip: (9 + layerIndex * 3.2) * DEG,
    width: layer.width * 0.88,
    cup: layer.cup * 1.25,
    yBase: 0.05 + layerIndex * 0.02,
    bend: 1.1,
    spiral: layer.spiral * 0.4,
  }
}

const LUT_STEPS = 96

/** Integrates dr/ds = sin(tilt), dy/ds = cos(tilt) along the petal midrib. */
function buildMidribLUT(cfg) {
  const rs = new Float64Array(LUT_STEPS + 1)
  const ys = new Float64Array(LUT_STEPS + 1)
  let r = cfg.r0
  let y = cfg.yBase
  rs[0] = r
  ys[0] = y
  const du = 1 / LUT_STEPS
  const span = cfg.tiltTip - cfg.tilt0
  for (let i = 1; i <= LUT_STEPS; i++) {
    const t0 = cfg.tilt0 + span * Math.pow((i - 1) * du, cfg.bend)
    const t1 = cfg.tilt0 + span * Math.pow(i * du, cfg.bend)
    const tm = (t0 + t1) * 0.5
    r += Math.sin(tm) * cfg.len * du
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
  const w = cfg.width * petalProfile(u) * (1 - 0.1 * v * v)

  const ct = Math.cos(theta)
  const st = Math.sin(theta)
  const sinT = Math.sin(tilt)
  const cosT = Math.cos(tilt)

  _T.set(ct * sinT, cosT, st * sinT)
  _A.set(-st, 0, ct)
  _Z.crossVectors(_A, _T).normalize()

  out.position.set(ct * r, y, st * r)
  out.position.addScaledVector(_A, v * w)
  out.position.addScaledVector(_Z, cfg.cup * w * v * v)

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
  const x = Math.sin(t * 2.3) * 0.75 * Math.pow(t, 0.85) + Math.sin(t * 5.7) * 0.07
  const z = Math.cos(t * 1.8 + 0.7) * 0.55 * Math.pow(t, 0.95)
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

  const radius = 0.14 + 0.1 * t + Math.sin(t * 21 + phi * 3) * 0.012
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
  { attach: 0.34, azimuth: 0.55, length: 3.4, halfWidth: 1.15, fold: 0.5, rise: 0.34, droop: 0.42, tilt: 0.2 },
  { attach: 0.6, azimuth: 3.55, length: 2.95, halfWidth: 1.0, fold: 0.55, rise: 0.28, droop: 0.5, tilt: -0.16 },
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

  const hw = leaf.halfWidth * leafProfile(s) * (1 + 0.055 * Math.sin(s * 42))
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
  const radius = 9 + Math.pow(rand(), 0.55) * 23
  const theta = rand() * Math.PI * 2 + radius * 0.085
  const flat = 0.42 + 0.58 * rand()
  const y = (rand() - 0.5) * 2 * radius * 0.42 * flat - 1.5
  return target.set(Math.cos(theta) * radius, y, Math.sin(theta) * radius)
}

function clusterPoint(rand, depth, angle) {
  const radius = 0.1 + rand() * 0.3
  return new THREE.Vector3(
    Math.cos(angle + depth * 3.1) * radius,
    -0.25 - depth * 0.55 + (rand() - 0.5) * 0.25,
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
   * attribute slots and three.js already claims position/normal/uv plus the
   * mat4 instanceMatrix (4 slots), so everything is packed into 8. */
  const aFrom = new Float32Array(count * 4) // nebula xyz | convergeStart
  const aBud = new Float32Array(count * 4) // bud xyz    | convergeDur
  const aTarget = new Float32Array(count * 4) // bloom xyz  | openStart
  const aParams = new Float32Array(count * 4) // size.x, size.y, openDur, opacity
  const aQuatBud = new Float32Array(count * 4)
  const aQuatBloom = new Float32Array(count * 4)
  const aColor = new Float32Array(count * 4) // rgb | per-instance random seed
  const aUvBox = new Float32Array(count * 4)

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
    const openStart = 4.0 + (6 - layerIndex) * 0.22 // outer whorls unfurl first
    const openDur = 1.5 + layerIndex * 0.1

    for (let p = 0; p < petals; p++) {
      const thetaBase = (p / petals) * Math.PI * 2 + layerOffset
      const lenScale = 0.94 + rand() * 0.12
      const widthScale = 0.92 + rand() * 0.16
      const tiltBias = (rand() - 0.5) * 6 * DEG

      const bloomCfg = {
        ...layer,
        len: layer.len * lenScale,
        width: layer.width * widthScale,
        tilt0: layer.tilt0 + tiltBias,
        tiltTip: layer.tiltTip + tiltBias * 1.4,
        yBase: layer.yBase + (rand() - 0.5) * 0.12,
      }
      const budCfg = { ...baseBud, len: baseBud.len * lenScale, width: baseBud.width * widthScale }
      const bloomLUT = buildMidribLUT(bloomCfg)
      const budLUT = buildMidribLUT(budCfg)

      for (let a = 0; a < PETAL_ALONG; a++) {
        const uRaw = (a + 0.5) / PETAL_ALONG
        const rowStagger = (a % 2 === 0 ? 0.25 : -0.25) / PETAL_ACROSS

        for (let c = 0; c < PETAL_ACROSS; c++) {
          const vRaw = ((c + 0.5) / PETAL_ACROSS) * 2 - 1 + rowStagger

          const u = Math.min(0.995, Math.max(0.012, uRaw + (rand() - 0.5) * 0.032))
          const v = Math.min(0.985, Math.max(-0.985, vRaw + (rand() - 0.5) * 0.075))
          const theta = thetaBase + bloomCfg.spiral * u + (rand() - 0.5) * 0.012

          samplePetal(bloomCfg, bloomLUT, u, v, theta, petalSample)
          const targetPos = petalSample.position.clone()
          const targetQuat = petalSample.quaternion.clone()

          samplePetal(budCfg, budLUT, u, v * 0.92, thetaBase + budCfg.spiral * u, petalSample)
          const budPos = petalSample.position.clone()
          const budQuat = petalSample.quaternion.clone()

          const cell = cellAt(cursor * 31 + layerIndex * 17 + p * 7)
          const size = quadSizeFor(cell.aspect)

          const tipMix = Math.pow(u, 1.6)
          const edge = Math.abs(v)
          let rgb = rampRgb(layer.colors, 0.15 + tipMix * 0.85)
          rgb = mixRgb(rgb, layer.colors[2], edge * edge * 0.28)
          rgb = scaleRgb(rgb, 0.9 + rand() * 0.2, 0.012)

          const opacity = layer.opacity * (0.82 + 0.36 * rand()) * (1 - 0.18 * edge * edge)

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
      const light = 0.75 + 0.5 * Math.max(0, Math.cos(phi - 0.9))
      const rgb = scaleRgb(rampRgb(STEM_RAMP, 0.15 + t * 0.75), light)

      push({
        startPos: nebulaPoint(rand, new THREE.Vector3()),
        budPos: clusterPoint(rand, t, phi),
        budQuat: stemSample.quaternion.clone(),
        targetPos: stemSample.position.clone(),
        targetQuat: stemSample.quaternion.clone(),
        cell,
        size: { x: size.x * 1.7, y: size.y * 1.7 },
        rgb,
        opacity: 0.8,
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
        const glow = 0.85 + rand() * 0.35
        let rgb = rampRgb(LEAF_RAMP, 0.1 + ss * 0.55 + Math.abs(vv) * 0.35)
        rgb = mixRgb(rgb, LEAF_EDGE, Math.pow(Math.abs(vv), 3) * 0.45 * (0.4 + ss))
        rgb = scaleRgb(rgb, glow)

        push({
          startPos: nebulaPoint(rand, new THREE.Vector3()),
          budPos: clusterPoint(rand, 0.25 + leafIndex * 0.2, ss * 3),
          budQuat: leafSample.quaternion.clone(),
          targetPos: leafSample.position.clone(),
          targetQuat: leafSample.quaternion.clone(),
          cell,
          size: { x: size.x * 1.5, y: size.y * 1.5 },
          rgb,
          opacity: 0.85,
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

  return {
    count,
    petalCount: PETAL_PARTICLES,
    greenCount: GREEN_PARTICLES,
    arrays: { aFrom, aBud, aTarget, aParams, aQuatBud, aQuatBloom, aColor, aUvBox },
    sortedFinish,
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
