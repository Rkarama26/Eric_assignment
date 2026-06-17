import { useRef, useState } from 'react'
import type { ControlMode, TelemetryState } from './types/dashboard'
import { useViewToggle } from './hooks/useViewToggle'
import { useKeyboardControls } from './hooks/useKeyboardControls'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Sidebar } from './components/sidebar/Sidebar'
import { HeaderBar } from './components/header/HeaderBar'
import { ControlsPanel } from './components/controls/ControlsPanel'
import { CameraView } from './components/views/CameraView'
import { ViewOverlay } from './components/overlay/ViewOverlay'
import './App.css'
import { MapView3D } from './components/views/MapView3D'

const DEFAULT_TELEMETRY: TelemetryState = {
  battery: 100,
  signal: 'Strong',
  failsafe: 'Okay',
  system: 'Okay',
}

function App() {
  const workspaceRef = useRef<HTMLDivElement>(null)
  const { primaryView, toggleView } = useViewToggle('camera')
  const [controlMode, setControlMode] = useState<ControlMode>('auto')
  const [missionPaused, setMissionPaused] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [telemetry] = useState<TelemetryState>(DEFAULT_TELEMETRY)
  const { activeKey } = useKeyboardControls(controlMode)

  
  const handleEmergencyStop = () => {
    setControlMode('manual')
    setMissionPaused(true)
  }

  return (
    <DashboardLayout
      mainRef={workspaceRef}
      sidebar={<Sidebar />}
      header={
        <HeaderBar
          missionId="1234"
          missionPaused={missionPaused}
          primaryView={primaryView}
          controlMode={controlMode}
          telemetry={telemetry}
          onTogglePause={() => setMissionPaused((value) => !value)}
          onModeChange={setControlMode}
        />
      }
      main={
        primaryView === 'camera' ? (
          <CameraView zoom={zoom} />
        ) : (
          <MapView3D zoom={zoom} />
        )
      }
      overlay={
        <ViewOverlay
          primaryView={primaryView}
          zoom={zoom}
          onToggleView={toggleView}
          onZoomChange={setZoom}
          boundsRef={workspaceRef}
        />
      }
      controls={
        <ControlsPanel
          activeKey={activeKey}
          manualMode={controlMode === 'manual'}
          onEmergencyStop={handleEmergencyStop}
        />
      }
    />
  )
}

export default App
