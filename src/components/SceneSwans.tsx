interface SceneSwansProps {
  opacity: number
  silenceMode: boolean
  prefersReducedMotion: boolean
}

export function SceneSwans({
  opacity,
  silenceMode,
  prefersReducedMotion,
}: SceneSwansProps) {
  const baseDelay = prefersReducedMotion ? 0 : 700
  const blockDelay = prefersReducedMotion ? 0 : 800

  return (
    <div
      className="scene scene--swans"
      style={{ opacity }}
    >
      <div
        className="scene__background scene__background--swans"
        aria-hidden="true"
      >
        <div className="lake" />
        <img
          className="swans"
          src="/swans.jpg"
          alt="Due cigni che si guardano su uno sfondo azzurro"
        />
      </div>

      <div
        className={`scene__content scene__content--swans ${
          silenceMode ? 'scene-text--hidden' : ''
        }`}
      >
        <div
          className="scene-text scene-text--swans"
          style={{ transitionDelay: `${baseDelay}ms` }}
        >
          <p>Lo so:</p>
          <p>affronti battaglie ogni giorno</p>
          <p>di cui non parli.</p>
        </div>

        <div
          className="scene-text scene-text--swans"
          style={{ transitionDelay: `${baseDelay + blockDelay}ms` }}
        >
          <p>Volevo solo che sapessi questo:</p>
          <p>io ci sarò sempre.</p>
        </div>

        <div
          className="scene-text scene-text--swans"
          style={{ transitionDelay: `${baseDelay + blockDelay * 2}ms` }}
        >
          <p>Al tuo fianco.</p>
          <p>In silenzio, con rispetto.</p>
          <p>Come un doggos che aspetta,</p>
          <p>Come un cigno che ama paziente</p>
        </div>

        <div
          className="scene-text scene-text--swans scene-text--final"
          style={{ transitionDelay: `${baseDelay + blockDelay * 3}ms` }}
        >
          <p>Ti amo, amore mio.</p>
        </div>
      </div>
    </div>
  )
}

