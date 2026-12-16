import { useCallback, useRef, useState } from 'react'
import FlowerScene from './components/FlowerScene'
import Hud from './components/Hud'

export default function App() {
  const controllerRef = useRef(null)
  const [orbit, setOrbit] = useState(false)
  const [scrubbing, setScrubbing] = useState(false)
  const [hud, setHud] = useState({
    elapsed: 0,
    progress: 0,
    phaseIndex: 0,
    sentences: 0,
    languages: 0,
  })

  const handleHud = useCallback((next) => setHud(next), [])
  const handleSeek = useCallback((t) => controllerRef.current?.seek(t), [])
  const handleToggleOrbit = useCallback(() => setOrbit((v) => !v), [])
  const handleScrubChange = useCallback((on) => setScrubbing(on), [])

  return (
    <div className="app">
      <FlowerScene orbit={orbit} paused={scrubbing} onHud={handleHud} controllerRef={controllerRef} />
      <Hud
        hud={hud}
        orbit={orbit}
        onToggleOrbit={handleToggleOrbit}
        onSeek={handleSeek}
        onScrubChange={handleScrubChange}
      />
    </div>
  )
}
