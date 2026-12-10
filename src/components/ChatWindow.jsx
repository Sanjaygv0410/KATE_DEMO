import { useEffect, useRef, useState } from 'react'
import { Bot, CornerDownLeft, RotateCcw, Send, Sparkles, UserRound } from 'lucide-react'
import CommandInput from './CommandInput.jsx'

const suggestions = [
  'Summarize my day.',
  'Create a reminder to study Python.',
  'What can you do?',
  'Explain how you process commands.',
  'Help me organize my tasks.',
]

export default function ChatWindow({ messages, processing, onSend, onReset }) {
  const [value, setValue] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, processing])

  const submit = (text = value) => {
    const command = text.trim()
    if (!command || processing) return
    setValue('')
    onSend(command)
  }

  return (
    <div className="chat-card">
      <div className="chat-header">
        <div className="chat-title-wrap">
          <div className="chat-avatar"><Bot size={18} /></div>
          <div><h3>K.A.T.E. Assistant</h3><span><span className="online-indicator" /> Ready to assist</span></div>
        </div>
        <button className="text-icon-button" onClick={onReset} disabled={!messages.length && !processing} aria-label="Reset demo conversation" title="Reset demo conversation">
          <RotateCcw size={14} /><span>Reset</span>
        </button>
      </div>
      <div className="chat-history" ref={scrollRef} aria-live="polite">
        {!messages.length && !processing && <div className="chat-welcome">
          <div className="welcome-spark"><Sparkles size={20} /></div>
          <h3>What’s on your mind?</h3>
          <p>Send a request and watch a simulated task flow unfold.</p>
          <div className="suggestion-list">
            {suggestions.map((suggestion) => <button key={suggestion} className="suggestion-chip" onClick={() => submit(suggestion)}>{suggestion}<Send size={12} /></button>)}
          </div>
        </div>}
        {messages.map((message) => <div className={`message-row message-${message.role}`} key={message.id}>
          <div className={`message-avatar ${message.role === 'assistant' ? 'assistant-avatar' : 'user-avatar'}`}>{message.role === 'assistant' ? <Bot size={15} /> : <UserRound size={15} />}</div>
          <div className="message-content">
            <div className="message-meta"><strong>{message.role === 'assistant' ? 'K.A.T.E.' : 'You'}</strong>{message.role === 'assistant' && message.intent && <span className="intent-chip">{message.intent}</span>}<time>{message.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time></div>
            <div className="message-bubble">{message.text}</div>
            {message.role === 'assistant' && <span className="response-note">Simulated response · No external action taken</span>}
          </div>
        </div>)}
        {processing && <div className="message-row message-assistant">
          <div className="message-avatar assistant-avatar"><Bot size={15} /></div>
          <div className="message-content"><div className="message-meta"><strong>K.A.T.E.</strong><span className="processing-label">PROCESSING</span></div>
            <div className="typing-bubble"><span /><span /><span /> <small>Thinking through your request</small></div>
          </div>
        </div>}
      </div>
      <div className="chat-compose">
        <CommandInput value={value} onChange={setValue} onSubmit={submit} disabled={processing} />
        <div className="compose-hint"><span>Try a command or choose a suggestion</span><span><CornerDownLeft size={12} /> Enter to send</span></div>
        <div className="chat-disclosure">This assistant is simulated. It cannot access files, set reminders, or execute commands.</div>
      </div>
    </div>
  )
}
