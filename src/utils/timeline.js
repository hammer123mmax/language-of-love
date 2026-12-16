export const LOOP_DURATION = 29

export const PHASES = [
  { id: 'bud', label: 'bud', start: 0, end: 3 },
  { id: 'stem', label: 'stem', start: 3, end: 5.5 },
  { id: 'bloom', label: 'bloom', start: 5.5, end: 24 },
  { id: 'quote', label: 'quote', start: 24, end: 29 },
]

export const QUOTE_LINES = ['Love has no language,', 'yet every language knows how to express it.']

export function phaseIndexAt(t) {
  for (let i = PHASES.length - 1; i >= 0; i--) {
    if (t >= PHASES[i].start) return i
  }
  return 0
}

export function formatTime(t) {
  const clamped = Math.max(0, Math.min(LOOP_DURATION, t))
  const s = Math.floor(clamped)
  return `00:${String(s).padStart(2, '0')}`
}
