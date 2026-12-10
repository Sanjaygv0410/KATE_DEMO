import { motion } from 'framer-motion'
import { BrainCircuit, MessageSquareText, ListTodo, Gauge, Orbit, HardDrive, ArrowUpRight } from 'lucide-react'

const capabilities = [
  { icon: BrainCircuit, name: 'Intelligent command processing', text: 'Understand everyday language and turn requests into clear next steps.', color: 'violet' },
  { icon: MessageSquareText, name: 'AI-powered conversations', text: 'Natural, contextual dialogue that helps ideas move forward.', color: 'blue' },
  { icon: ListTodo, name: 'Task assistance', text: 'Break larger goals into manageable actions and priorities.', color: 'green' },
  { icon: Gauge, name: 'Personal productivity', text: 'Support focused routines, planning, and more intentional work.', color: 'orange' },
  { icon: Orbit, name: 'Context-aware responses', text: 'Keep answers relevant to the request and its surrounding context.', color: 'pink' },
  { icon: HardDrive, name: 'Local AI integration', text: 'Designed to work with locally hosted inference in the desktop app.', color: 'cyan' },
]

export default function Capabilities() {
  return (
    <section className="content-section section-anchor" id="capabilities">
      <div className="section-heading">
        <div><span className="eyebrow">WHAT K.A.T.E. BRINGS</span><h2>Built to make busy feel lighter.</h2><p>A desktop assistant focused on the moments between intention and action.</p></div>
        <span className="section-count">01 — CAPABILITIES</span>
      </div>
      <div className="capability-grid">
        {capabilities.map(({ icon: Icon, name, text, color }, index) => <motion.article className="capability-card" key={name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ delay: index * 0.055, duration: 0.38 }}>
          <div className={`capability-icon icon-${color}`}><Icon size={19} strokeWidth={1.8} /></div>
          <h3>{name}</h3><p>{text}</p>
          <span className="card-arrow"><ArrowUpRight size={15} /></span>
        </motion.article>)}
      </div>
    </section>
  )
}
