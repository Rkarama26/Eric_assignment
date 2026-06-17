import './Sidebar.css'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', active: false },
  { id: 'map', label: 'Map', active: true },
  { id: 'waypoints', label: 'Waypoints', active: false },
  { id: 'zones', label: 'Zones', active: false },
  { id: 'target', label: 'Target', active: false },
  { id: 'analytics', label: 'Analytics', active: false },
]

function NavIcon({ id }: { id: string }) {
  switch (id) {
    case 'dashboard':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
      )
    case 'map':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      )
    case 'waypoints':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" />
          <circle cx="12" cy="11" r="2.5" />
        </svg>
      )
    case 'zones':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 8h8v8H8z" />
        </svg>
      )
    case 'target':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        </svg>
      )
    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19V9M10 19V5M16 19v-6M22 19V3" />
        </svg>
      )
    default:
      return null
  }
}

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar__brand">
        <span className="sidebar__logo-mark">E</span>
        <span className="sidebar__logo-text">ERIC</span>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar__nav-item${item.active ? ' is-active' : ''}`}
            aria-label={item.label}
            aria-current={item.active ? 'page' : undefined}
          >
            <NavIcon id={item.id} />
          </button>
        ))}
      </nav>

      <button type="button" className="sidebar__profile" aria-label="User profile">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.5-4 6-4 8-4s6.5 0 8 4" />
        </svg>
      </button>
    </aside>
  )
}
