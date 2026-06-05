import { useEffect, useState } from "react"
import * as api from "../api"

export default function ChatWindow() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // load initial chat history from backend file if desired via status; keeping local-only for now
  }, [])

  const send = async (e) => {
    e && e.preventDefault()
    if (!text.trim()) return
    const userMsg = { role: "user", content: text }
    setMessages(m => [...m, userMsg])
    setLoading(true)
    try {
      const res = await api.askQuestion(text)
      setMessages(m => [...m, { role: "assistant", content: res.answer, sources: res.sources }])
    } catch (err) {
      setMessages(m => [...m, { role: "assistant", content: "Error: " + err.message }])
    } finally {
      setText("")
      setLoading(false)
    }
  }

  return (
    <div className="card chat-card">
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`chat-message ${m.role}`}>
            <div className="msg-role">{m.role}</div>
            <div className="msg-content">{m.content}</div>
            {m.sources && m.sources.length > 0 && (
              <details className="sources"><summary>Sources</summary>
                {m.sources.map((s, idx) => <div key={idx} className="source">{s.slice(0,300)}...</div>)}
              </details>
            )}
          </div>
        ))}
      </div>

      <form className="chat-input" onSubmit={send}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Ask a question about the document..." />
        <button type="submit" disabled={loading}>{loading ? "Thinking..." : "Send"}</button>
      </form>
    </div>
  )
}
