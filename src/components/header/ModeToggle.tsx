import type { ControlMode } from '../../types/dashboard'

interface ModeToggleProps {
  mode: ControlMode
  onChange: (mode: ControlMode) => void
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="mode-toggle" role="group" aria-label="Control mode">
      <span className="mode-toggle__label">MODE</span>
      <div className="mode-toggle__options">
        <button
          type="button"
          className={mode === 'auto' ? 'is-active' : ''}
          aria-pressed={mode === 'auto'}
          onClick={() => onChange('auto')}
        >
          AUTO
        </button>
        <button
          type="button"
          className={mode === 'manual' ? 'is-active' : ''}
          aria-pressed={mode === 'manual'}
          onClick={() => onChange('manual')}
        >
          MANUAL
        </button>
      </div>
    </div>
  )
}
