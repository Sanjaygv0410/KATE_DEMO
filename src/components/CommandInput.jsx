import { Send } from 'lucide-react'

export default function CommandInput({ value, onChange, onSubmit, disabled }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      onSubmit()
    }
  }

  return (
    <div className="command-input-wrap">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask K.A.T.E. anything..."
        aria-label="Enter a command for K.A.T.E."
        rows={1}
        maxLength={500}
        disabled={disabled}
      />
      <button className="send-button" onClick={() => onSubmit()} disabled={disabled || !value.trim()} aria-label="Send command"><Send size={16} /></button>
    </div>
  )
}
