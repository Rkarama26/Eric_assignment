import { EmergencyStop, DirectionalPad } from './RightControls'
import './controls.css'
import type { MovementKey } from '../../hooks/useKeyboardControls'

interface ControlsPanelProps {
  activeKey: MovementKey
  manualMode: boolean
  onEmergencyStop?: () => void
}

export function ControlsPanel({
  activeKey,
  manualMode,
  onEmergencyStop,
}: ControlsPanelProps) {
  return (
    <div className="right-controls">
      <EmergencyStop onStop={onEmergencyStop} />
      <DirectionalPad activeKey={activeKey} disabled={!manualMode} />
    </div>
  )
}
