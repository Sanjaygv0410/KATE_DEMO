import { Boxes, Braces, Code2, Database, Network, Server, Sparkles, Waypoints } from 'lucide-react'

const architecture = [
  { icon: Code2, name: 'Python', role: 'Core application logic', tag: 'DESKTOP APP', color: 'blue' },
  { icon: Boxes, name: 'PySide6', role: 'Desktop user interface', tag: 'DESKTOP APP', color: 'green' },
  { icon: Network, name: 'FastAPI', role: 'API layer', tag: 'DESKTOP APP', color: 'teal' },
  { icon: Sparkles, name: 'Ollama', role: 'Local AI inference', tag: 'DESKTOP APP', color: 'violet' },
  { icon: Database, name: 'SQLite', role: 'Local data storage', tag: 'DESKTOP APP', color: 'orange' },
  { icon: Braces, name: 'React + Vite', role: 'Recruiter showcase website', tag: 'THIS SHOWCASE', color: 'pink' },
]

export default function Architecture() {
  return (
    <section className="content-section architecture-section section-anchor" id="architecture">
      <div className="section-heading">
        <div><span className="eyebrow">UNDER THE HOOD</span><h2>Technical architecture</h2><p>Desktop application technologies, alongside the separate web showcase.</p></div>
        <span className="section-count">03 — STACK</span>
      </div>
      <div className="architecture-panel">
        <div className="architecture-flow-label"><Waypoints size={15} /><span>APPLICATION COMPONENTS</span><span className="arch-line" /></div>
        <div className="architecture-grid">
          {architecture.map(({ icon: Icon, name, role, tag, color }, index) => <div className={`architecture-node ${tag === 'THIS SHOWCASE' ? 'showcase-node' : ''}`} key={name}>
            <div className="node-top"><span className={`node-icon node-${color}`}><Icon size={17} /></span><span className="node-index">0{index + 1}</span></div>
            <h3>{name}</h3><p>{role}</p><span className={`node-tag ${tag === 'THIS SHOWCASE' ? 'showcase-tag' : ''}`}>{tag}</span>
          </div>)}
        </div>
        <div className="architecture-caption"><Server size={13} /> React powers this interactive website only; it is not part of the original desktop application.</div>
      </div>
    </section>
  )
}
