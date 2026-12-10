import { useState } from 'react'
import { Activity, Boxes, ChevronLeft, Command, Cpu, Github, LayoutDashboard, X } from 'lucide-react'

const links = [
  { label: 'Overview', href: '#overview', icon: LayoutDashboard },
  { label: 'Interactive demo', href: '#demo', icon: Command },
  { label: 'Capabilities', href: '#capabilities', icon: Boxes },
  { label: 'Architecture', href: '#architecture', icon: Cpu },
  { label: 'About developer', href: '#developer', icon: Github },
]

export default function Sidebar({ open, onClose }) {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('#overview')

  const chooseLink = (href) => {
    setActive(href)
    onClose()
  }

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <a className="brand" href="#overview" onClick={() => chooseLink('#overview')} aria-label="K.A.T.E. overview">
            <span className="brand-mark">K<span>.</span></span>
            {!collapsed && <span className="brand-name">K.A.T.E.<small>PERSONAL AI</small></span>}
          </a>
          <button className="icon-button sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            <ChevronLeft size={16} />
          </button>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
        </div>
        <div className="nav-label">{!collapsed && 'WORKSPACE'}</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ label, href, icon: Icon }) => (
            <a key={href} href={href} className={`nav-link ${active === href ? 'nav-link-active' : ''}`} onClick={() => chooseLink(href)} title={collapsed ? label : undefined}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {active === href && <span className="nav-active-indicator" />}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="online-card">
            <span className="online-indicator" />
            {!collapsed && <span><strong>Demo online</strong><small>Browser simulation</small></span>}
            {!collapsed && <Activity size={15} className="online-pulse" />}
          </div>
          {!collapsed && <p className="sidebar-footnote">Kinetic AI Task Executor<br />Interactive showcase · v1.0</p>}
        </div>
      </aside>
    </>
  )
}
