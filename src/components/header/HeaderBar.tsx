import type { ControlMode, TelemetryState } from '../../types/dashboard'
import { ModeToggle } from './ModeToggle'
import { TelemetryBar } from './TelemetryBar'
import './HeaderBar.css'

interface HeaderBarProps {
  missionId: string
  missionPaused: boolean
  primaryView: 'camera' | 'map'
  controlMode: ControlMode
  telemetry: TelemetryState
  onTogglePause: () => void
  onModeChange: (mode: ControlMode) => void
}

export function HeaderBar({
  missionId,
  missionPaused,
  primaryView,
  controlMode,
  telemetry,
  onTogglePause,
  onModeChange,
}: HeaderBarProps) {
  return (
    <header className="header-bar">
      <div className="header-bar__left">
        <div className="header-bar__status-pill">
          <span>
            Status: <strong>On Mission {missionId}</strong>
          </span>
          <button
            type="button"
            className="header-bar__pause"
            aria-label={missionPaused ? 'Resume mission' : 'Pause mission'}
            onClick={onTogglePause}
          >
            {missionPaused ? '▶' : '❚❚'}
          </button>
        </div>
        <button type="button" className="header-bar__quick-goal">
          QUICK GOAL
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="header-bar__center">
        <TelemetryBar telemetry={telemetry} />
        <div className="header-bar__view-label">
          {primaryView === 'camera' ? 'Camera View' : 'Map View'}
        </div>
      </div>

      <div className="header-bar__right">
        <ModeToggle mode={controlMode} onChange={onModeChange} />
        <button type="button" className="header-bar__initiate">
          INITIATE
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </header>
  )
}
