import { motion } from 'framer-motion'
import { ArrowRight, Bot, CheckCheck, Cpu, FileSearch, MessageSquare } from 'lucide-react'

const steps = [
  { icon: MessageSquare, title: 'Your command', text: 'Say what you need in natural language.' },
  { icon: FileSearch, title: 'Intent recognition', text: 'The request is interpreted in context.' },
  { icon: Cpu, title: 'AI processing', text: 'A local model can help shape a useful response.' },
  { icon: Bot, title: 'Task execution', text: 'A suitable action is prepared for the request.' },
  { icon: CheckCheck, title: 'Response', text: 'Get a clear result and a helpful next step.' },
]

export default function Workflow() {
  return (
    <section className="content-section workflow-section section-anchor" id="workflow">
      <div className="section-heading">
        <div><span className="eyebrow">FROM ASK TO ACTION</span><h2>How K.A.T.E. works</h2><p>A thoughtful pipeline connects a simple request to a useful outcome.</p></div>
        <span className="section-count">02 — WORKFLOW</span>
      </div>
      <div className="workflow-track">
        {steps.map(({ icon: Icon, title, text }, index) => <div className="workflow-step-wrap" key={title}>
          <motion.article className="workflow-step" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
            <span className="workflow-number">0{index + 1}</span><div className="workflow-icon"><Icon size={19} /></div><h3>{title}</h3><p>{text}</p>
          </motion.article>
          {index < steps.length - 1 && <div className="workflow-arrow"><ArrowRight size={15} /></div>}
        </div>)}
      </div>
      <div className="workflow-note"><span className="note-dot" /> This workflow is illustrative. The website demo does not connect to K.A.T.E.’s desktop runtime.</div>
    </section>
  )
}
