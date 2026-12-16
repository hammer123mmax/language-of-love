import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

import languageData from '../data/languageData.json'
import { buildTextAtlas } from '../utils/textAtlas'
import {
  LANGUAGE_COUNT,
  TOTAL_PARTICLES,
  countFinished,
  generateFlowerData,
} from '../utils/petalCoordinates'
import {
  starFragmentShader,
  starVertexShader,
  wordFragmentShader,
  wordVertexShader,
} from '../shaders/wordShaders'
import { LOOP_DURATION, phaseIndexAt } from '../utils/timeline'

/* ------------------------------------------------------------------ *
 * Camera choreography
 * ------------------------------------------------------------------ */
const CAMERA_KEYS = [
  { t: 0.0, pos: [0.0, 1.6, 21.0], tgt: [0.0, 0.2, 0.0], fov: 50 },
  { t: 2.5, pos: [0.6, 1.2, 19.0], tgt: [0.0, -0.6, 0.0], fov: 50 },
  { t: 4.5, pos: [2.2, 0.6, 15.5], tgt: [0.0, -0.8, 0.0], fov: 48 },
  { t: 6.5, pos: [4.4, 0.6, 10.8], tgt: [0.0, 0.2, 0.0], fov: 46 },
  { t: 8.5, pos: [2.6, -2.0, 6.2], tgt: [0.3, 0.0, 0.0], fov: 44 },
  { t: 10.5, pos: [0.8, -2.9, 3.2], tgt: [0.0, -1.7, 0.0], fov: 32 },
  { t: 12.5, pos: [-2.4, -3.4, 4.6], tgt: [0.0, -1.2, 0.0], fov: 44 },
  { t: 14.5, pos: [-1.6, -6.4, 3.4], tgt: [0.0, -3.4, 0.0], fov: 46 },
  { t: 17.0, pos: [-3.4, 4.6, 7.6], tgt: [0.0, 0.4, 0.0], fov: 46 },
  { t: 20.0, pos: [-1.2, 9.6, 6.2], tgt: [0.0, 0.6, 0.0], fov: 44 },
  { t: 22.5, pos: [2.8, 5.2, 12.6], tgt: [0.0, -1.4, 0.0], fov: 46 },
  { t: 25.0, pos: [0.4, -0.6, 16.5], tgt: [0.0, -2.2, 0.0], fov: 48 },
  { t: 29.0, pos: [0.4, -0.5, 17.0], tgt: [0.0, -2.2, 0.0], fov: 48 },
]

function catmullRom(p0, p1, p2, p3, u) {
  const u2 = u * u
  const u3 = u2 * u
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3)
}

function sampleKeys(t, out) {
  const keys = CAMERA_KEYS
  let i = 0
  while (i < keys.length - 2 && t >= keys[i + 1].t) i++
  const a = keys[i]
  const b = keys[i + 1]
  const prev = keys[Math.max(0, i - 1)]
  const next = keys[Math.min(keys.length - 1, i + 2)]
  const span = Math.max(1e-4, b.t - a.t)
  const u = Math.max(0, Math.min(1, (t - a.t) / span))

  for (let k = 0; k < 3; k++) {
    out.pos[k] = catmullRom(prev.pos[k], a.pos[k], b.pos[k], next.pos[k], u)
    out.tgt[k] = catmullRom(prev.tgt[k], a.tgt[k], b.tgt[k], next.tgt[k], u)
  }
  out.fov = catmullRom(prev.fov, a.fov, b.fov, next.fov, u)
  return out
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

/* ------------------------------------------------------------------ *
 * Starfield
 * ------------------------------------------------------------------ */
function createStarfield(pixelRatio) {
  const COUNT = 450
  const positions = new Float32Array(COUNT * 3)
  const sizes = new Float32Array(COUNT)
  const phases = new Float32Array(COUNT)
  const tints = new Float32Array(COUNT * 3)

  const palette = [
    [1.0, 1.0, 1.0],
    [0.78, 0.85, 1.0],
    [1.0, 0.84, 0.93],
    [0.92, 0.95, 1.0],
  ]

  for (let i = 0; i < COUNT; i++) {
    const radius = 58 + Math.pow(Math.random(), 0.6) * 135
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.75
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

    sizes[i] = 0.5 + Math.pow(Math.random(), 3) * 1.9
    phases[i] = Math.random()
    const tint = palette[(Math.random() * palette.length) | 0]
    tints[i * 3] = tint[0]
    tints[i * 3 + 1] = tint[1]
    tints[i * 3 + 2] = tint[2]
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  geometry.setAttribute('aTint', new THREE.BufferAttribute(tints, 3))

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 1 },
    },
    vertexShader: starVertexShader,
    fragmentShader: starFragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  })

  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  points.renderOrder = -1
  return points
}

/* ------------------------------------------------------------------ *
 * Component
 * ------------------------------------------------------------------ */
export default function FlowerScene({ orbit = false, paused = false, onHud, controllerRef }) {
  const hostRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)

  const orbitRef = useRef(orbit)
  const pausedRef = useRef(paused)
  const onHudRef = useRef(onHud)
  orbitRef.current = orbit
  pausedRef.current = paused
  onHudRef.current = onHud

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let disposed = false
    let raf = 0
    let atlas = null
    let data = null

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1)
    renderer.setClearColor(0x050505, 1)
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x050505)

    const camera = new THREE.PerspectiveCamera(46, 1, 0.06, 600)
    camera.position.set(0, 3.5, 34)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.065
    controls.rotateSpeed = 0.55
    controls.zoomSpeed = 0.8
    controls.panSpeed = 0.5
    controls.minDistance = 0.55
    controls.maxDistance = 110
    controls.target.set(0, -1, 0)
    controls.enabled = orbitRef.current

    const stars = createStarfield(renderer.getPixelRatio())
    scene.add(stars)

    const flowerGroup = new THREE.Group()
    scene.add(flowerGroup)

    const geometry = new THREE.PlaneGeometry(1, 1)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCamQuat: { value: new THREE.Vector4(0, 0, 0, 1) },
        uFade: { value: 0 },
        uRelease: { value: 0 },
        uFlutter: { value: 1 },
        uNear: { value: 18 },
        uFar: { value: 96 },
        uGlow: { value: 0.12 },
        uAtlas: { value: null },
      },
      vertexShader: wordVertexShader,
      fragmentShader: wordFragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      /* premultiplied alpha: colour-preserving compositing so the dense
       * petal core reads as saturated rose instead of a white blob */
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      side: THREE.DoubleSide,
      toneMapped: false,
    })

    let mesh = null

    /* ---------------- async build: atlas then geometry ---------------- */
    const buildPromise = (async () => {
      atlas = await buildTextAtlas(languageData)
      if (disposed) return
      data = generateFlowerData(atlas.cells)
      if (disposed) return

      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      atlas.texture.anisotropy = maxAniso
      atlas.texture.needsUpdate = true
      material.uniforms.uAtlas.value = atlas.texture

      const a = data.arrays
      for (const name of Object.keys(a)) {
        geometry.setAttribute(name, new THREE.InstancedBufferAttribute(a[name], 4))
      }

      mesh = new THREE.InstancedMesh(geometry, material, data.count)
      mesh.frustumCulled = false
      mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage)
      mesh.renderOrder = 1
      flowerGroup.add(mesh)

      setReady(true)
    })()

    buildPromise.catch((err) => {
      if (!disposed) setError(err instanceof Error ? err.message : String(err))
    })

    /* ---------------- sizing ---------------- */
    function resize() {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      stars.material.uniforms.uPixelRatio.value = renderer.getPixelRatio()
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    window.addEventListener('orientationchange', resize)

    /* ---------------- timeline state ---------------- */
    let elapsed = 0
    let catchUp = 1
    let last = performance.now()
    let hudAccum = 0
    let wasOrbit = orbitRef.current

    const camState = { pos: [0, 0, 0], tgt: [0, 0, 0], fov: 46 }
    const desiredPos = new THREE.Vector3()
    const desiredTgt = new THREE.Vector3()
    const worldQuat = new THREE.Quaternion()
    const localCamQuat = new THREE.Quaternion()

    if (controllerRef) {
      controllerRef.current = {
        seek(t) {
          elapsed = ((t % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION
          catchUp = 1
        },
        nudge(dt) {
          elapsed = ((elapsed + dt) % LOOP_DURATION + LOOP_DURATION) % LOOP_DURATION
        },
        restart() {
          elapsed = 0
          catchUp = 1
        },
        getElapsed() {
          return elapsed
        },
      }
    }

    if (import.meta.env.DEV) {
      window.__flower = {
        seek: (t) => controllerRef?.current?.seek(t),
        getElapsed: () => elapsed,
        renderer,
        scene,
        camera,
        get mesh() {
          return mesh
        },
        get data() {
          return data
        },
        get atlas() {
          return atlas
        },
      }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.06, Math.max(0, (now - last) / 1000))
      last = now

      // The clock only runs once the instance buffers exist, so phase 1
      // never starts before there is something on screen.
      if (data && !pausedRef.current) {
        elapsed = (elapsed + dt) % LOOP_DURATION
      }

      /* --- flower spin --- */
      const spinRate = 0.05 + smoothstep(6, 10, elapsed) * 0.05
      flowerGroup.rotation.y += dt * spinRate
      stars.rotation.y -= dt * 0.006

      /* --- shader uniforms --- */
      const release = smoothstep(26.8, 28.6, elapsed)
      const fade = smoothstep(0, 0.4, elapsed) * (1 - smoothstep(27.6, 28.9, elapsed))

      material.uniforms.uTime.value = elapsed
      material.uniforms.uRelease.value = release
      material.uniforms.uFade.value = fade
      material.uniforms.uFlutter.value = 1
      stars.material.uniforms.uTime.value = now * 0.001
      /* stars share the word fade so the loop wrap (camera teleport) is invisible */
      const starBase = 0.4 + 0.4 * (1 - smoothstep(16, 24, elapsed) * 0.3)
      stars.material.uniforms.uOpacity.value =
        starBase * smoothstep(0, 0.6, elapsed) * (1 - smoothstep(28.0, 28.9, elapsed))

      /* --- camera --- */
      const orbitNow = orbitRef.current
      if (orbitNow !== wasOrbit) {
        wasOrbit = orbitNow
        controls.enabled = orbitNow
        catchUp = orbitNow ? 1 : 0
        if (orbitNow) controls.update()
      }

      if (!orbitNow && mesh) {
        sampleKeys(elapsed, camState)
        desiredPos.set(camState.pos[0], camState.pos[1], camState.pos[2])
        desiredTgt.set(camState.tgt[0], camState.tgt[1], camState.tgt[2])

        catchUp = Math.min(1, catchUp + dt / 1.4)
        const k = catchUp >= 1 ? 1 : 1 - Math.pow(1 - catchUp, 3)

        camera.position.lerp(desiredPos, k)
        controls.target.lerp(desiredTgt, k)
        if (Math.abs(camera.fov - camState.fov) > 0.01) {
          camera.fov += (camState.fov - camera.fov) * (k === 1 ? 1 : 0.08)
          camera.updateProjectionMatrix()
        }
        camera.lookAt(controls.target)
      } else if (orbitNow) {
        controls.update()
      }

      flowerGroup.getWorldQuaternion(worldQuat)
      localCamQuat.copy(worldQuat).invert().multiply(camera.quaternion)
      const q = material.uniforms.uCamQuat.value
      q.set(localCamQuat.x, localCamQuat.y, localCamQuat.z, localCamQuat.w)

      renderer.render(scene, camera)

      /* --- HUD, throttled to ~20 Hz --- */
      hudAccum += dt
      if (hudAccum >= 0.05 && onHudRef.current && data) {
        hudAccum = 0
        const sentences = countFinished(data.sortedFinish, elapsed)
        const languages = Math.round(LANGUAGE_COUNT * smoothstep(0.2, 3.2, elapsed))
        onHudRef.current({
          elapsed,
          progress: elapsed / LOOP_DURATION,
          phaseIndex: phaseIndexAt(elapsed),
          sentences,
          languages: elapsed < 0.2 ? 0 : Math.max(1, languages),
        })
      }
    }

    raf = requestAnimationFrame(frame)

    /* ---------------- teardown ---------------- */
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('orientationchange', resize)
      controls.dispose()
      if (mesh) {
        flowerGroup.remove(mesh)
        mesh.dispose()
      }
      geometry.dispose()
      material.dispose()
      stars.geometry.dispose()
      stars.material.dispose()
      if (atlas) atlas.texture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
      if (controllerRef) controllerRef.current = null
    }
  }, [controllerRef])

  return (
    <div className="scene-root" ref={hostRef}>
      {!ready && !error && (
        <div className="scene-loader">
          <span className="scene-loader__dot" />
          setting 22,186 sentences in motion…
        </div>
      )}
      {error && <div className="scene-loader scene-loader--error">WebGL failed: {error}</div>}
      <div className="scene-meta">
        {TOTAL_PARTICLES.toLocaleString('en-US')} instances · one draw call
      </div>
    </div>
  )
}
