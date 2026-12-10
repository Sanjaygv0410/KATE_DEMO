import { useEffect, useState } from 'react'
import { Check, Circle, Clock3, LoaderCircle, Radio, Workflow } from 'lucide-react'

export default function ExecutionPanel({ stages, processing }) {
  const [clock, setClock] = useState('')

  useEffect(() => {
    const updateClock = () => setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    updateClock()
    const timer = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <aside className="execution-card">
      <div className="execution-header">
        <div><span className="panel-kicker"><Radio size={12} /> EXECUTION TRACE</span><h3>Task pipeline</h3></div>
        <span className={`trace-live ${processing ? 'trace-active' : ''}`}><span />{processing ? 'RUNNING' : 'STANDBY'}</span>
      </div>
      <div className="execution-timeline">
        {stages.map((stage, index) => <div className={`stage-row stage-${stage.status}`} key={stage.title}>
          <div className="stage-marker">
            {stage.status === 'complete' ? <Check size={12} /> : stage.status === 'active' ? <LoaderCircle size={13} className="spin-icon" /> : <Circle size={10} />}
            {index < stages.length - 1 && <span className="stage-connector" />}
          </div>
          <div className="stage-copy"><div className="stage-title">{stage.title}</div><div className="stage-detail">{stage.detail}</div></div>
          <span className="stage-time">{stage.status === 'active' ? <Clock3 size={11} /> : stage.status === 'complete' ? '✓' : '—'}</span>
        </div>)}
      </div>
      <div className="trace-footer">
        <div className="trace-footer-icon"><Workflow size={15} /></div>
        <div><strong>Demo execution only</strong><span>No system actions or integrations run.</span></div>
      </div>
      <div className="trace-clock"><span>LOCAL SIMULATION TIME</span><span className="mono">{clock}</span></div>
    </aside>
  )
}
