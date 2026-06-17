import type { MovementKey } from '../../hooks/useKeyboardControls'
import './controls.css'

interface EmergencyStopProps {
  onStop?: () => void
}

export function EmergencyStop({ onStop }: EmergencyStopProps) {
  return (
    <button
      type="button"
      className="emergency-stop"
      aria-label="Emergency stop"
      onClick={onStop}
    >
      <span className="emergency-stop__ring" />
      <span className="emergency-stop__label">EMERGENCY STOP</span>
      <span className="emergency-stop__icon" aria-hidden="true">
        ↺
      </span>
    </button>
  )
}

interface DirectionalPadProps {
  activeKey: MovementKey
  disabled?: boolean
}

export function DirectionalPad({ activeKey, disabled }: DirectionalPadProps) {
  const keyClass = (key: MovementKey) => (activeKey === key ? 'is-active' : '')

  return (
    <div className={`directional-pad${disabled ? ' is-disabled' : ''}`} aria-label="Directional controls">
      <button type="button" className={`directional-pad__key directional-pad__key--up ${keyClass('w')}`}>
        W
      </button>
      <button type="button" className={`directional-pad__key directional-pad__key--left ${keyClass('a')}`}>
        A
      </button>
      <button type="button" className={`directional-pad__key directional-pad__key--center ${keyClass('x')}`}>
        X
        <small>key</small>
      </button>
      <button type="button" className={`directional-pad__key directional-pad__key--right ${keyClass('d')}`}>
        D
      </button>
      <button type="button" className={`directional-pad__key directional-pad__key--down ${keyClass('s')}`}>
        S
      </button>
      <span className="directional-pad__hint">R + Key</span>
    </div>
  )
}
