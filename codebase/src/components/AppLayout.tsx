import type { ReactNode } from 'react'
import type { NavItem, PageKey } from '../types/navigation'

interface AppLayoutProps {
  activePage: PageKey
  navItems: NavItem[]
  onNavigate: (page: PageKey) => void
  children: ReactNode
}

export const AppLayout = ({ activePage, navItems, onNavigate, children }: AppLayoutProps) => (
  <div className="app-shell">
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-glow" />
        <div>
          <h1>Propel 2026</h1>
          <p>Stay aligned with your goals.</p>
        </div>
      </div>
      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${activePage === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
            type="button"
          >
            <span>{item.label}</span>
            <small>{item.description}</small>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>Calendar-first planning · Dark mode focus</p>
      </div>
    </aside>
    <main className="main-content">{children}</main>
  </div>
)
