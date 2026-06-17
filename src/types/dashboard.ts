export type PrimaryView = 'camera' | 'map'
export type ControlMode = 'auto' | 'manual'

export interface TelemetryState {
  battery: number
  signal: 'Weak' | 'Moderate' | 'Strong'
  failsafe: 'Okay' | 'Warning' | 'Error'
  system: 'Okay' | 'Warning' | 'Error'
}

export interface DashboardState {
  primaryView: PrimaryView
  controlMode: ControlMode
  missionId: string
  missionPaused: boolean
  zoom: number
  telemetry: TelemetryState
}

export interface Point {
  x: number
  y: number
}

export interface CameraFeedSource {
  type: 'static' | 'ros'
  src: string
}
