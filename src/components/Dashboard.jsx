import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, CheckCircle2, Clock3, Command, Sparkles, Zap } from 'lucide-react'

export default function Dashboard({ activity, commandCount }) {
  return (
    <section className="overview section-anchor" id="overview">
      <div className="hero-panel">
        <div className="hero-grid-pattern" />
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR DESKTOP, REIMAGINED</span>
          <h1>Hello, I’m <span>K.A.T.E.</span></h1>
          <p>Your intelligent personal task executor.<br />A little more focus, one command at a time.</p>
          <a href="#demo" className="primary-button">Explore the demo <ArrowUpRight size={16} /></a>
        </div>
        <motion.div className="hero-orb-wrap" animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <div className="hero-orb-halo" />
          <div className="hero-orb"><div className="orb-inner"><Sparkles size={30} /></div></div>
          <div className="orb-ring orb-ring-one" /><div className="orb-ring orb-ring-two" />
          <span className="orb-tag">AI CORE <span className="online-indicator" /></span>
        </motion.div>
        <div className="hero-bottom-line"><span><span className="online-indicator" /> ASSISTANT READY</span><span>DEMO ENVIRONMENT · NO LIVE ACTIONS</span></div>
      </div>
      <div className="metric-grid">
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon purple"><Command size={17} /></span><span className="metric-tag">DEMO STAT</span></div>
          <div className="metric-value">{String(commandCount).padStart(2, '0')}</div>
          <div className="metric-label">Commands explored</div>
          <div className="metric-sub">This session only <span className="metric-mini-icon"><Zap size={12} /></span></div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon green"><CheckCircle2 size={17} /></span><span className="metric-tag">STATUS</span></div>
          <div className="metric-value metric-word">Ready<span className="ready-dot" /></div>
          <div className="metric-label">Assistant status</div>
          <div className="metric-sub">Simulation available</div>
        </article>
        <article className="metric-card">
          <div className="metric-top"><span className="metric-icon blue"><Bot size={17} /></span><span className="metric-tag">CAPABILITIES</span></div>
          <div className="metric-value">06</div>
          <div className="metric-label">Ways to work smarter</div>
          <a className="metric-link" href="#capabilities">View capabilities <ArrowUpRight size={13} /></a>
        </article>
        <article className="metric-card activity-card">
          <div className="metric-top"><span className="metric-icon orange"><Clock3 size={17} /></span><span className="metric-tag">SESSION</span></div>
          <div className="activity-title">Recent activity</div>
          {activity.length ? <div className="activity-list">
            {activity.slice(0, 2).map((item) => <div className="activity-row" key={item.id}><span className="activity-dot" /><span className="activity-name">{item.label}</span><span className="activity-time">{item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></div>)}
          </div> : <div className="activity-empty">Your demo activity will appear here.</div>}
        </article>
      </div>
    </section>
  )
}
