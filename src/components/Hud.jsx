import { useCallback, useRef } from 'react'
import { LOOP_DURATION, PHASES, QUOTE_LINES, formatTime } from '../utils/timeline'

function clamp01(x) {
  return Math.max(0, Math.min(1, x))
}
function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

const PHASE_COLORS = ['#ff5f9e', '#3ddc8a', '#ff8fc4', '#ffe9f3']
const TOTAL_SENTENCES = 22186
const TOTAL_LABEL = TOTAL_SENTENCES.toLocaleString('en-US')

export default function Hud({ hud, orbit, onToggleOrbit, onSeek, onScrubChange }) {
  const trackRef = useRef(null)
  const draggingRef = useRef(false)

  const { elapsed = 0, sentences = 0, languages = 0, phaseIndex = 0 } = hud

  const ratioFromEvent = useCallback((clientX) => {
    const el = trackRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    return clamp01((clientX - rect.left) / Math.max(1, rect.width))
  }, [])

  const handlePointerDown = useCallback(
    (e) => {
      draggingRef.current = true
      e.currentTarget.setPointerCapture?.(e.pointerId)
      onScrubChange?.(true)
      onSeek(ratioFromEvent(e.clientX) * LOOP_DURATION)
    },
    [onSeek, onScrubChange, ratioFromEvent],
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
      onScrubChange?.(false)
    },
    [onScrubChange],
  )

  const quoteOpacity = smoothstep(23.8, 24.6, elapsed) * (1 - smoothstep(28.0, 28.8, elapsed))

  return (
    <div className="hud">
      <div className="hud__counters">
        <div className="counter">
          <span className="counter__label">sentences</span>
          <span className="counter__value">
            {sentences.toLocaleString('en-US')}
            <span className="counter__total"> / {TOTAL_LABEL}</span>
          </span>
        </div>
        <div className="counter">
          <span className="counter__label">languages</span>
          <span className="counter__value">
            {languages}
            <span className="counter__total"> / 117</span>
          </span>
        </div>
      </div>

      <div className="hud__title">
        <span className="hud__title-main">Language of Love</span>
        <span className="hud__title-sub">117 tongues · one flower</span>
      </div>

      <div className="hud__quote" style={{ opacity: quoteOpacity }} aria-hidden={quoteOpacity < 0.02}>
        {QUOTE_LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="hud__dock">
        <div className="dock__phases">
          {PHASES.map((phase, i) => {
            const active = i === phaseIndex
            const reached = elapsed >= phase.start
            return (
              <button
                key={phase.id}
                type="button"
                className={`phase-btn${active ? ' phase-btn--active' : ''}${reached ? ' phase-btn--reached' : ''}`}
                style={{ '--phase-color': PHASE_COLORS[i] }}
                onClick={() => onSeek(phase.start + 0.001)}
              >
                <span className="phase-btn__dot" />
                {phase.label}
              </button>
            )
          })}
        </div>

        <div
          className="scrubber"
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label="Timeline"
          aria-valuemin={0}
          aria-valuemax={LOOP_DURATION}
          aria-valuenow={Number(elapsed.toFixed(1))}
          tabIndex={0}
        >
          <div className="scrubber__segments">
            {PHASES.map((phase, i) => (
              <span
                key={phase.id}
                className={`scrubber__segment${i <= phaseIndex ? ' scrubber__segment--on' : ''}`}
                style={{
                  flexGrow: phase.end - phase.start,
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
