import { useState } from 'react'
import { SilenceToggle } from './components/SilenceToggle'
import { SceneDog } from './components/SceneDog'
import { SceneSwans } from './components/SceneSwans'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useScrollCrossfade } from './hooks/useScrollCrossfade'

function App() {
  const [silenceMode, setSilenceMode] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()
  const { progress, dogRef, swansRef } = useScrollCrossfade()

  const dogOpacity = 1 - progress
  const swansOpacity = progress

  return (
    <div className={`app-root ${silenceMode ? 'app-root--silence' : ''}`}>
      <SilenceToggle
        active={silenceMode}
        onToggle={() => setSilenceMode((v) => !v)}
      />

      <main>
        <section
          ref={dogRef}
          className="scene-wrapper scene-wrapper--dog"
          aria-label="Scena cane, notte tranquilla"
        >
          <SceneDog
            opacity={dogOpacity}
            silenceMode={silenceMode}
            prefersReducedMotion={prefersReducedMotion}
          />
        </section>

        <section
          ref={swansRef}
          className="scene-wrapper scene-wrapper--swans"
          aria-label="Scena cigni, mattino sul lago"
        >
          <SceneSwans
            opacity={swansOpacity}
            silenceMode={silenceMode}
            prefersReducedMotion={prefersReducedMotion}
          />
        </section>
      </main>
    </div>
  )
}

export default App

