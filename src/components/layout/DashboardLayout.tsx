import './DashboardLayout.css'

interface DashboardLayoutProps {
  sidebar: React.ReactNode
  header: React.ReactNode
  main: React.ReactNode
  controls: React.ReactNode
  overlay: React.ReactNode
  mainRef: React.RefObject<HTMLDivElement | null>
}

export function DashboardLayout({
  sidebar,
  header,
  main,
  controls,
  overlay,
  mainRef,
}: DashboardLayoutProps) {
  return (
    <div className="dashboard">
      {sidebar}
      <div className="dashboard__body">
        {header}
        <div className="dashboard__workspace" ref={mainRef}>
          <div className="dashboard__main">{main}</div>
          {overlay}
          {controls}
        </div>
      </div>
    </div>
  )
}
