import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

import languageData from '../data/languageData.json'
import { buildTextAtlas, openAtlasInspector } from '../utils/textAtlas'
import {
  LANGUAGE_COUNT,
  TOTAL_PARTICLES,
  countFinished,
  countLanguages,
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
 *
 * Keys are placed outside the bloom envelope (radius 2.14, y -0.38..1.58)
 * and outside the leaf sweep, so the camera never flies through geometry.
 * The hero frame at t=25 holds the whole rose inside a 44° cone.
 * ------------------------------------------------------------------ */
/* The unfurl window (5.5-14 s) stays on the bloom from three different
 * heights; the green detail beat at 16.5 keeps the flower head in frame so
 * the rose is never lost. No key comes closer than ~4 units to the axis,
 * which keeps the camera outside the 2.1-radius petal envelope. */
const CAMERA_KEYS = [
  { t: 0.0, pos: [0.0, 1.6, 17.0], tgt: [0.0, 0.3, 0.0], fov: 50 },
  { t: 2.5, pos: [0.4, 1.0, 11.5], tgt: [0.0, 0.35, 0.0], fov: 46 },
  { t: 4.5, pos: [1.2, -1.6, 8.6], tgt: [0.0, -1.4, 0.0], fov: 44 },
  { t: 6.5, pos: [3.0, 2.6, 6.2], tgt: [0.0, 0.4, 0.0], fov: 42 },
  { t: 9.0, pos: [2.0, 3.2, 4.8], tgt: [0.0, 0.45, 0.0], fov: 40 },
  { t: 11.5, pos: [0.5, 3.8, 4.0], tgt: [0.0, 0.5, 0.0], fov: 40 },
  { t: 14.0, pos: [-2.4, 0.6, 5.4], tgt: [0.0, 0.2, 0.0], fov: 42 },
  { t: 16.5, pos: [-2.2, -2.2, 6.4], tgt: [0.0, -1.6, 0.0], fov: 46 },
  /* keep elevation low here: from steep angles the near-side leaves stack
   * on top of the bloom on screen and the rose reads as a green blob */
  { t: 19.0, pos: [-3.2, 1.7, 6.0], tgt: [0.0, 0.5, 0.0], fov: 42 },
  { t: 21.5, pos: [-1.4, 2.4, 6.8], tgt: [0.0, 0.45, 0.0], fov: 44 },
  { t: 24.0, pos: [1.8, 1.6, 7.4], tgt: [0.0, 0.4, 0.0], fov: 45 },
  { t: 26.5, pos: [0.3, 0.9, 7.6], tgt: [0.0, 0.45, 0.0], fov: 44 },
  { t: 29.0, pos: [0.15, 0.75, 7.1], tgt: [0.0, 0.45, 0.0], fov: 44 },
]

/** Frame the reduced-motion viewer on the finished rose instead of the bud. */
const STILL_FRAME = 25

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

/* Portrait viewports crop the horizontal field of view hard: at 390x844 the
 * bloom (radius ~2.1) overflows the sides. Widen the lens and dolly back as
 * the aspect narrows so the whole flower stays framed on phones. */
const REF_ASPECT = 1.6
const _framing = { fov: 46, dolly: 1 }
const _dollied = [0, 0, 0]
function portraitFraming(fov, aspect) {
  if (aspect >= REF_ASPECT) {
    _framing.fov = fov
    _framing.dolly = 1
    return _framing
  }
  const k = Math.min(REF_ASPECT / aspect, 2.4)
  const vHalf = Math.atan(Math.tan((fov * Math.PI) / 360) * Math.sqrt(k))
  _framing.fov = Math.min((vHalf * 360) / Math.PI, 78)
  _framing.dolly = Math.min(Math.sqrt(k), 1.6)
  return _framing
}
function dollied(pos, tgt, dolly, out) {
  out[0] = tgt[0] + (pos[0] - tgt[0]) * dolly
  out[1] = tgt[1] + (pos[1] - tgt[1]) * dolly
  out[2] = tgt[2] + (pos[2] - tgt[2]) * dolly
  return out
}

/**
 * One quad, 22,186 instances, two attribute slots for the base geometry.
 * InstancedBufferGeometry + Mesh (rather than InstancedMesh) skips the
 * unused 4-slot instanceMatrix and its 1.4 MB of VRAM, because every
 * transform is computed in the vertex shader from packed vec4 attributes.
 */
function createWordGeometry(arrays, count) {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3),
  )
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2))
  geometry.setIndex([0, 1, 2, 0, 2, 3])

  for (const name of Object.keys(arrays)) {
    const attribute = new THREE.InstancedBufferAttribute(arrays[name], 4)
    attribute.setUsage(THREE.StaticDrawUsage)
    geometry.setAttribute(name, attribute)
  }
  geometry.instanceCount = count
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 60)
  return geometry
}

/* ------------------------------------------------------------------ *
 * Component
 * ------------------------------------------------------------------ */
export default function FlowerScene({ orbit = false, paused = false, onHud, controllerRef }) {
  const hostRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)

  const orbitRef = useRef(orbit)
  const pausedRef = useRef(paused)
  const onHudRef = useRef(onHud)
  orbitRef.current = orbit
  pausedRef.current = paused
  onHudRef.current = onHud

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch (err) {
      setError(
        `this piece needs WebGL 2 — ${err instanceof Error ? err.message : String(err)}`,
      )
      return undefined
    }

    let disposed = false
    let raf = 0
    let running = false
    let contextLost = false
    let qualityDropped = false
    let atlas = null
    let data = null

    const maxRatio = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(maxRatio)
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1, false)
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
    controls.target.set(0, 0.45, 0)
    controls.enabled = orbitRef.current

    const stars = createStarfield(renderer.getPixelRatio())
    scene.add(stars)

    const flowerGroup = new THREE.Group()
    scene.add(flowerGroup)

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

    let geometry = null
    let mesh = null
    let glValidated = false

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

      geometry = createWordGeometry(data.arrays, data.count)
      mesh = new THREE.Mesh(geometry, material)
      mesh.frustumCulled = false
      mesh.renderOrder = 1
      flowerGroup.add(mesh)

      if (import.meta.env.DEV && atlas.fonts.failed.length) {
        console.warn('[atlas] fonts unavailable:', atlas.fonts.failed.join(', '))
      }
      setReady(true)
    })()

    buildPromise.catch((err) => {
      if (!disposed) setError(err instanceof Error ? err.message : String(err))
    })

    /* ---------------- sizing ---------------- */
    function applySize() {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    function resize() {
      renderer.setPixelRatio(qualityDropped ? 1 : maxRatio)
      stars.material.uniforms.uPixelRatio.value = renderer.getPixelRatio()
      applySize()
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    window.addEventListener('orientationchange', resize)

    /* ---------------- timeline state ---------------- */
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const prefersReduced = !!motionQuery?.matches
    let elapsed = prefersReduced ? STILL_FRAME : 0
    /* reduced motion holds the finished rose still; any scrub or phase
     * click is an explicit request for movement, so it releases the hold */
    let holdStill = prefersReduced
    let catchUp = 1
    let last = performance.now()
    let hudAccum = 0
    let wasOrbit = orbitRef.current
    let frameAccum = 0
    let frameSamples = 0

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
          holdStill = false
        },
        nudge(dt) {
          elapsed = ((elapsed + dt) % LOOP_DURATION + LOOP_DURATION) % LOOP_DURATION
          holdStill = false
        },
        restart() {
          elapsed = 0
          catchUp = 1
          holdStill = false
        },
        getElapsed() {
          return elapsed
        },
        isStill() {
          return holdStill
        },
      }
    }

    const onMotionChange = () => {
      const reduce = !!motionQuery?.matches
      if (reduce && !holdStill) {
        holdStill = true
        elapsed = STILL_FRAME
      } else if (!reduce) {
        holdStill = false
      }
    }
    motionQuery?.addEventListener?.('change', onMotionChange)

    /* Exposed in every build so the deployed page can be verified too. */
    window.__flower = {
      seek: (t) => controllerRef?.current?.seek(t),
      nudge: (dt) => controllerRef?.current?.nudge(dt),
      restart: () => controllerRef?.current?.restart(),
      getElapsed: () => elapsed,
      isStill: () => holdStill,
      renderer,
      scene,
      camera,
      inspectAtlas: () => (atlas ? openAtlasInspector(atlas) : null),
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

    function start() {
      if (running || contextLost) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    function stop() {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    }

    function frame(now) {
      if (!running) return
      raf = requestAnimationFrame(frame)

      const rawDt = (now - last) / 1000
      last = now
      const dt = Math.min(0.06, Math.max(0, rawDt))

      // The clock only runs once the instance buffers exist, so phase 1
      // never starts before there is something on screen.
      if (data && !pausedRef.current && !holdStill) {
        elapsed = (elapsed + dt) % LOOP_DURATION
      }

      /* --- flower spin --- */
      if (!holdStill) {
        const spinRate = 0.05 + smoothstep(6, 10, elapsed) * 0.05
        flowerGroup.rotation.y += dt * spinRate
        stars.rotation.y -= dt * 0.006
      }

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
        if (orbitNow) {
          /* controls.target already tracks the keyframed pose, so OrbitControls
           * inherits the live camera instead of snapping to a stale one */
          controls.update()
        } else {
          catchUp = 0
        }
      }

      if (!orbitNow && mesh) {
        sampleKeys(elapsed, camState)
        const framing = portraitFraming(camState.fov, camera.aspect)
        desiredPos.set(...dollied(camState.pos, camState.tgt, framing.dolly, _dollied))
        desiredTgt.set(camState.tgt[0], camState.tgt[1], camState.tgt[2])

        catchUp = Math.min(1, catchUp + dt / 1.4)
        const k = catchUp >= 1 ? 1 : 1 - Math.pow(1 - catchUp, 3)

        camera.position.lerp(desiredPos, k)
        controls.target.lerp(desiredTgt, k)
        if (Math.abs(camera.fov - framing.fov) > 0.01) {
          camera.fov += (framing.fov - camera.fov) * (k === 1 ? 1 : 0.08)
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

      if (!glValidated && mesh) {
        glValidated = true
        const gl = renderer.getContext()
        const code = gl.getError()
        if (code !== gl.NO_ERROR && !disposed) {
          setError(`WebGL reported error 0x${code.toString(16)} while drawing the rose`)
        }
      }

      /* --- adaptive resolution: one step down, never back up --- */
      if (!qualityDropped && mesh) {
        frameAccum += rawDt
        frameSamples++
        if (frameSamples >= 90) {
          if (frameAccum / frameSamples > 0.024 && renderer.getPixelRatio() > 1) {
            qualityDropped = true
            resize()
          }
          frameAccum = 0
          frameSamples = 0
        }
      }

      /* --- HUD, throttled to ~20 Hz --- */
      hudAccum += dt
      if (hudAccum >= 0.05 && onHudRef.current && data) {
        hudAccum = 0
        onHudRef.current({
          elapsed,
          progress: elapsed / LOOP_DURATION,
          phaseIndex: phaseIndexAt(elapsed),
          sentences: countFinished(data.sortedFinish, elapsed),
          languages: countLanguages(data.sortedLangFinish, elapsed),
        })
      }
    }

    /* ---------------- WebGL context loss ---------------- */
    const canvas = renderer.domElement
    const onContextLost = (event) => {
      event.preventDefault()
      contextLost = true
      stop()
      if (!disposed) setNotice('graphics context lost — restoring…')
    }
    const onContextRestored = () => {
      contextLost = false
      if (disposed) return
      setNotice(null)
      if (atlas) atlas.texture.needsUpdate = true
      resize()
      start()
    }
    canvas.addEventListener('webglcontextlost', onContextLost, false)
    canvas.addEventListener('webglcontextrestored', onContextRestored, false)

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    /* frame the first painted frame correctly, before the mesh exists */
    sampleKeys(elapsed, camState)
    const framing = portraitFraming(camState.fov, camera.aspect)
    camera.position.set(...dollied(camState.pos, camState.tgt, framing.dolly, _dollied))
    camera.fov = framing.fov
    camera.updateProjectionMatrix()
    controls.target.set(camState.tgt[0], camState.tgt[1], camState.tgt[2])
    desiredTgt.copy(controls.target)
    camera.lookAt(controls.target)
    catchUp = 1

    start()

    /* ---------------- teardown ---------------- */
    return () => {
      disposed = true
      stop()
      ro.disconnect()
      window.removeEventListener('orientationchange', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery?.removeEventListener?.('change', onMotionChange)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      controls.dispose()
      if (mesh) flowerGroup.remove(mesh)
      scene.remove(stars)
      geometry?.dispose()
      material.dispose()
      stars.geometry.dispose()
      stars.material.dispose()
      atlas?.texture.dispose()
      renderer.dispose()
      if (canvas.parentNode === host) host.removeChild(canvas)
      if (controllerRef) controllerRef.current = null
      if (window.__flower?.renderer === renderer) delete window.__flower
    }
  }, [controllerRef])

  return (
    <div className="scene-root" ref={hostRef}>
      {!ready && !error && !notice && (
        <div className="scene-loader">
          <span className="scene-loader__dot" />
          setting 22,186 sentences in motion…
        </div>
      )}
      {notice && !error && (
        <div className="scene-loader">
          <span className="scene-loader__dot" />
          {notice}
        </div>
      )}
      {error && <div className="scene-loader scene-loader--error">{error}</div>}
      <div className="scene-meta">
        {TOTAL_PARTICLES.toLocaleString('en-US')} instances · one draw call · {LANGUAGE_COUNT} languages
      </div>
    </div>
  )
}
