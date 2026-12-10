import { useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import Dashboard from './components/Dashboard.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import ExecutionPanel from './components/ExecutionPanel.jsx'
import Capabilities from './components/Capabilities.jsx'
import Workflow from './components/Workflow.jsx'
import Architecture from './components/Architecture.jsx'
import DeveloperSection from './components/DeveloperSection.jsx'

const initialStages = [
  { title: 'Command received', detail: 'Waiting for a command', status: 'idle' },
  { title: 'Intent identification', detail: 'Understanding your request', status: 'idle' },
  { title: 'AI processing', detail: 'Preparing a simulated response', status: 'idle' },
  { title: 'Action preparation', detail: 'No external action will be taken', status: 'idle' },
  { title: 'Execution completed', detail: 'Demo response ready', status: 'idle' },
]

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

function getResponse(command) {
  const text = command.toLowerCase()

  if (/(summari[sz]e|my day|today)/.test(text)) {
    return {
      intent: 'Daily overview',
      response: 'Here’s a sample day plan: start with your highest-priority task, take a short reset break, then group smaller follow-ups into one focused block. I don’t have access to your calendar or personal data in this demo.',
    }
  }
  if (/(remind|reminder|study python)/.test(text)) {
    return {
      intent: 'Reminder request',
      response: 'I can help shape that reminder: “Study Python” is a clear, actionable task. In the real desktop app, reminder creation would depend on its configured integrations. This showcase does not save or schedule reminders.',
    }
  }
  if (/(what can you do|capabilit|help me|help)/.test(text)) {
    return {
      intent: 'Capability discovery',
      response: 'I can interpret natural-language requests, hold an AI-powered conversation, help break goals into manageable tasks, and prepare productivity suggestions. Explore the capabilities section below for more. Everything here is a simulated product experience.',
    }
  }
  if (/(process|how do you|intent|architecture)/.test(text)) {
    return {
      intent: 'Process explanation',
      response: 'A request moves through five conceptual steps: receive the command, recognize its intent, process it with an AI model, prepare an appropriate action, and return a response. This demo visualizes those stages without calling a model or executing system actions.',
    }
  }
  if (/(organize|tasks|task|prioriti|plan)/.test(text)) {
    return {
      intent: 'Task organization',
      response: 'Try sorting tasks into three groups: do today, schedule later, and waiting on something else. Pick one small next action from the first group. This is a sample suggestion; your real task list is not connected.',
    }
  }

  return {
    intent: 'General conversation',
    response: 'I’ve received your request. In a live K.A.T.E. setup, an AI model would interpret it and determine a suitable next step. This showcase runs locally in your browser and doesn’t connect to a model, your computer, or external services.',
  }
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [stages, setStages] = useState(initialStages)
  const [activity, setActivity] = useState([])
  const [totalCommands, setTotalCommands] = useState(0)
  const [processing, setProcessing] = useState(false)
  const requestId = useRef(0)

  const handleCommand = async (command) => {
    const request = ++requestId.current
    const timestamp = new Date()
    const result = getResponse(command)
    setProcessing(true)
    setTotalCommands((current) => current + 1)
    setMessages((current) => [...current, {
      id: `${request}-user`,
      role: 'user',
      text: command,
      time: timestamp,
    }])
    setStages(initialStages.map((stage, index) => ({
      ...stage,
      status: index === 0 ? 'active' : 'idle',
      detail: index === 0 ? `Received at ${timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : stage.detail,
    })))

    for (let index = 0; index < initialStages.length; index += 1) {
      await wait(480)
      if (request !== requestId.current) return
      setStages((current) => current.map((stage, stageIndex) => ({
        ...stage,
        status: stageIndex < index ? 'complete' : stageIndex === index ? 'active' : 'idle',
        detail: stageIndex === index
          ? index === 1 ? `Matched: ${result.intent}` : index === 4 ? 'Simulated response ready' : initialStages[index].detail
          : stage.detail,
      })))
    }

    if (request !== requestId.current) return
    await wait(260)
    setStages((current) => current.map((stage) => ({ ...stage, status: 'complete' })))
    setMessages((current) => [...current, {
      id: `${request}-assistant`,
      role: 'assistant',
      text: result.response,
      time: new Date(),
      intent: result.intent,
    }])
    setActivity((current) => [{
      id: request,
      label: result.intent,
      command,
      time: new Date(),
    }, ...current].slice(0, 4))
    setProcessing(false)
  }

  const handleReset = () => {
    requestId.current += 1
    setMessages([])
    setStages(initialStages)
    setActivity([])
    setTotalCommands(0)
    setProcessing(false)
  }

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Navbar onMenu={() => setSidebarOpen(true)} />
        <main className="main-content">
          <Dashboard activity={activity} commandCount={totalCommands} />
          <section className="demo-section section-anchor" id="demo">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><span className="eyebrow-dot" /> LIVE SIMULATION</span>
                <h2>Try a command</h2>
                <p>Explore how K.A.T.E. could understand and respond to everyday requests.</p>
              </div>
              <span className="simulation-pill">SIMULATED DEMO</span>
            </div>
            <div className="demo-grid">
              <ChatWindow messages={messages} processing={processing} onSend={handleCommand} onReset={handleReset} />
              <ExecutionPanel stages={stages} processing={processing} />
            </div>
          </section>
          <Capabilities />
          <Workflow />
          <Architecture />
          <DeveloperSection />
          <footer className="footer">
            <span className="brand-mark footer-mark">K<span>.</span></span>
            <span>K.A.T.E. <span className="footer-muted">— Interactive product showcase</span></span>
            <span className="footer-disclaimer">A browser-based simulation. No commands are executed.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
