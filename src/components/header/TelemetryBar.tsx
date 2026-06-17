import type { TelemetryState } from '../../types/dashboard'

interface TelemetryBarProps {
  telemetry: TelemetryState
}

export function TelemetryBar({ telemetry }: TelemetryBarProps) {
  return (
    <div className="telemetry-bar">
      <div className="telemetry-bar__item">
        <span className="telemetry-bar__icon telemetry-bar__icon--battery" aria-hidden="true" />
        <span>{telemetry.battery}%</span>
      </div>
      <div className="telemetry-bar__item">
        <span className="telemetry-bar__icon telemetry-bar__icon--signal" aria-hidden="true" />
        <span>{telemetry.signal}</span>
      </div>
      <div className="telemetry-bar__item">
        <span className={`telemetry-bar__dot telemetry-bar__dot--${telemetry.failsafe.toLowerCase()}`} />
        <span>
          Failsafe: <strong>{telemetry.failsafe}</strong>
        </span>
      </div>
      <div className="telemetry-bar__item">
        <span className={`telemetry-bar__dot telemetry-bar__dot--${telemetry.system.toLowerCase()}`} />
        <span>
          System: <strong>{telemetry.system}</strong>
        </span>
      </div>
    </div>
  )
}
