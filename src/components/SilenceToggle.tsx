interface SilenceToggleProps {
  active: boolean
  onToggle: () => void
}

export function SilenceToggle({ active, onToggle }: SilenceToggleProps) {
  return (
    <button
      type="button"
      className={`silence-toggle ${active ? 'silence-toggle--active' : ''}`}
      onClick={onToggle}
      aria-pressed={active}
    >
      <span className="silence-toggle__label">Modalità Silenzio</span>
      <span aria-hidden="true" className="silence-toggle__pill">
        <span className="silence-toggle__thumb" />
      </span>
    </button>
  )
}

