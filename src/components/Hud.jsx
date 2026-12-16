import { useCallback, useEffect, useRef, useState } from 'react'
import { LOOP_DURATION, PHASES, QUOTE_LINES, formatTime } from '../utils/timeline'

function clamp01(x) {
  return Math.max(0, Math.min(1, x))
}
function clampTime(t) {
  return Math.max(0, Math.min(LOOP_DURATION, t))
}
function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const PHASE_COLORS = ['#ff5f9e', '#3ddc8a', '#ff8fc4', '#ffe9f3']
const TOTAL_SENTENCES = 22186
const TOTAL_LABEL = TOTAL_SENTENCES.toLocaleString('en-US')
const STEP = 0.5
const STEP_FINE = 0.1
const STEP_PAGE = 2
/* a held key repeats through onKeyDown, so the clock has to stay paused for the
 * whole burst and only resume once the repeats stop */
const KEY_TAIL = 350

export default function Hud({ hud, orbit, onToggleOrbit, onSeek, onScrubChange }) {
  const trackRef = useRef(null)
  const draggingRef = useRef(false)
  const scrubbingRef = useRef(false)
  const keyTailRef = useRef(0)
  const keyTimeRef = useRef(null)
  const elapsedRef = useRef(0)
  const [scrubbing, setScrubbing] = useState(false)

  const { elapsed = 0, sentences = 0, languages = 0, phaseIndex = 0 } = hud
  elapsedRef.current = elapsed

  const ratioFromEvent = useCallback((clientX) => {
    const el = trackRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    return clamp01((clientX - rect.left) / Math.max(1, rect.width))
  }, [])

  const beginScrub = useCallback(() => {
    window.clearTimeout(keyTailRef.current)
    if (scrubbingRef.current) return
    scrubbingRef.current = true
    setScrubbing(true)
    onScrubChange?.(true)
  }, [onScrubChange])

  const endScrub = useCallback(() => {
    window.clearTimeout(keyTailRef.current)
    keyTailRef.current = 0
    keyTimeRef.current = null
    if (!scrubbingRef.current) return
    scrubbingRef.current = false
    setScrubbing(false)
    onScrubChange?.(false)
  }, [onScrubChange])

  useEffect(() => () => window.clearTimeout(keyTailRef.current), [])

  const handlePointerDown = useCallback(
    (e) => {
      draggingRef.current = true
      e.currentTarget.setPointerCapture?.(e.pointerId)
      beginScrub()
      onSeek(ratioFromEvent(e.clientX) * LOOP_DURATION)
    },
    [beginScrub, onSeek, ratioFromEvent],
  )

  const handlePointerMove = useCallback(
    (e) => {
      if (!draggingRef.current) return
      onSeek(ratioFromEvent(e.clientX) * LOOP_DURATION)
    },
    [onSeek, ratioFromEvent],
  )

  const handlePointerUp = useCallback(
    (e) => {
      if (!draggingRef.current) return
      draggingRef.current = false
      e.currentTarget.releasePointerCapture?.(e.pointerId)
      endScrub()
    },
    [endScrub],
  )

  const handleLostPointerCapture = useCallback(() => {
    if (!draggingRef.current) return
    draggingRef.current = false
    endScrub()
  }, [endScrub])

  const handleKeyDown = useCallback(
    (e) => {
      const base = keyTimeRef.current ?? elapsedRef.current
      const step = e.shiftKey ? STEP_FINE : STEP
      let next
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowUp':
          next = base + step
          break
        case 'ArrowLeft':
        case 'ArrowDown':
          next = base - step
          break
        case 'PageUp':
          next = base + STEP_PAGE
          break
        case 'PageDown':
          next = base - STEP_PAGE
          break
        case 'Home':
          next = 0
          break
        case 'End':
          next = LOOP_DURATION
          break
        default:
          return
      }
      e.preventDefault()
      const t = clampTime(next)
      keyTimeRef.current = t
      beginScrub()
      onSeek(t)
      window.clearTimeout(keyTailRef.current)
      keyTailRef.current = window.setTimeout(endScrub, KEY_TAIL)
    },
    [beginScrub, endScrub, onSeek],
  )

  const phase = PHASES[phaseIndex] ?? PHASES[0]
  const quoteOpacity = smoothstep(23.8, 24.6, elapsed) * (1 - smoothstep(28.0, 28.8, elapsed))
  /* the signature appears only after the quote has settled, then leaves with it */
  const signOpacity = smoothstep(25.6, 27.2, elapsed)

  return (
    <div className="hud">
      {/* counters tick ~20x per second: hidden from AT rather than announced */}
      <div className="hud__counters" aria-hidden="true">
        <div className="counter counter--sentences">
          <span className="counter__label">sentences</span>
          <span className="counter__value">
            <span className="counter__digits">{sentences.toLocaleString('en-US')}</span>
            <span className="counter__total"> / {TOTAL_LABEL}</span>
          </span>
        </div>
        <div className="counter">
          <span className="counter__label">languages</span>
          <span className="counter__value">
            <span className="counter__digits">{languages}</span>
            <span className="counter__total"> / 117</span>
          </span>
        </div>
      </div>

      <div className="hud__title">
        <span className="hud__title-main">Language of Love</span>
        <span className="hud__title-sub">117 tongues · one flower</span>
      </div>

      <div
        className="hud__quote"
        style={{ opacity: quoteOpacity, '--quote-o': quoteOpacity }}
        aria-hidden={quoteOpacity < 0.5}
      >
        {QUOTE_LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <span
          className="hud__signature"
          style={{ opacity: signOpacity }}
          aria-hidden={signOpacity < 0.5}
        >
          Helenka
        </span>
      </div>

      <div className="hud__dock">
        <div className="dock__phases">
          {PHASES.map((p, i) => {
            const active = i === phaseIndex
            const reached = elapsed >= p.start
            const span = Math.max(0.001, p.end - p.start)
            const fill = active ? clamp01((elapsed - p.start) / span) : reached ? 1 : 0
            return (
              <button
                key={p.id}
                type="button"
                className={`phase-btn${active ? ' phase-btn--active' : ''}${reached ? ' phase-btn--reached' : ''}`}
                style={{ '--phase-color': PHASE_COLORS[i], '--phase-fill': fill }}
                onClick={() => onSeek(p.start + 0.001)}
                aria-label={`Jump to ${p.label} phase`}
                aria-current={active ? 'step' : undefined}
                title={`Jump to ${p.label}`}
              >
                <span className="phase-btn__dot" />
                <span className="phase-btn__label">{p.label}</span>
              </button>
            )
          })}
        </div>

        <div
          className={`scrubber${scrubbing ? ' scrubber--scrubbing' : ''}`}
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handleLostPointerCapture}
          onKeyDown={handleKeyDown}
          role="slider"
          aria-label="Timeline"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={LOOP_DURATION}
          aria-valuenow={Number(elapsed.toFixed(1))}
          aria-valuetext={`${elapsed.toFixed(1)} seconds of ${LOOP_DURATION} — ${phase.label}`}
          tabIndex={0}
        >
          <div className="scrubber__segments">
            {PHASES.map((p, i) => (
              <span
                key={p.id}
                className={`scrubber__segment${i <= phaseIndex ? ' scrubber__segment--on' : ''}`}
                style={{
                  flexGrow: p.end - p.start,
                  '--phase-color': PHASE_COLORS[i],
                }}
              />
            ))}
          </div>
          <div className="scrubber__fill" style={{ width: `${(elapsed / LOOP_DURATION) * 100}%` }} />
          <div className="scrubber__head" style={{ left: `${(elapsed / LOOP_DURATION) * 100}%` }} />
        </div>

        <div className="dock__right">
          <span className="timer">{formatTime(elapsed)}</span>
          <button
            type="button"
            className={`orbit-toggle${orbit ? ' orbit-toggle--on' : ''}`}
            onClick={onToggleOrbit}
            aria-pressed={orbit}
            aria-label="Free orbit camera"
            title="Free orbit / zoom with the mouse"
          >
            <span className="orbit-toggle__glyph" />
            orbit
          </button>
        </div>
      </div>
    </div>
  )
}
