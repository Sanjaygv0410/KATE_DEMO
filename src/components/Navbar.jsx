import { Menu, Sparkles } from 'lucide-react'

export default function Navbar({ onMenu }) {
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={19} /></button>
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
      <div className="topbar-right">
        <div className="topbar-status"><span className="online-indicator" /> All systems simulated</div>
        <button className="topbar-avatar" aria-label="K.A.T.E. assistant"><Sparkles size={16} /></button>
      </div>
    </header>
  )
}
