import { useHoverProximity } from '../hooks/useHoverProximity'
import { useIdle } from '../hooks/useIdle'
import { useOnceTimeout } from '../hooks/useOnceTimeout'
import goldenRetrieverScene from '../assets/golden-retriever-scene.png'

interface SceneDogProps {
  opacity: number
  silenceMode: boolean
  prefersReducedMotion: boolean
}

export function SceneDog({
  opacity,
  silenceMode,
  prefersReducedMotion,
}: SceneDogProps) {
  const { ref, isNear } = useHoverProximity<HTMLDivElement>({ radius: 140 })
  const isIdle = useIdle({ timeoutMs: 3000 })
  const showTimerLine = useOnceTimeout(25000, opacity > 0.9)

  const showBreath = isIdle && !prefersReducedMotion

  return (
    <div
      className="scene scene--dog"
      style={{ opacity }}
    >
      <div className="scene__background scene__background--dog" aria-hidden="true" />

      <div className="scene__content">
        <div className="dog-area">
          <div
            ref={ref}
            className={`dog-figure ${
              isNear ? 'dog-figure--attentive' : 'dog-figure--rest'
            } ${showBreath ? 'dog-figure--breathing' : ''}`}
            aria-hidden="true"
          >
            <img
              src={goldenRetrieverScene}
              alt="Golden retriever sdraiato vicino alla porta, in una luce serale calda e tranquilla"
              className="dog-figure__svg"
            />
          </div>

          {isNear && !silenceMode && (
            <div className="dog-popup">
              <span>Ciaoo modis &lt;3</span>
            </div>
          )}
        </div>

        <div
          className={`scene-text scene-text--dog ${
            silenceMode ? 'scene-text--hidden' : ''
          }`}
        >
          <p>Ti aspetto,</p>
          <p>Non me ne vado,</p>
          <p>Resto qui, fedele all'amore mio</p>
        </div>

        {showTimerLine && (
          <p
            className={`scene-text scene-text--timer ${
              silenceMode ? 'scene-text--hidden' : ''
            }`}
          >
            Anche il silenzio è un modo di restare.
          </p>
        )}
      </div>
    </div>
  )
}

