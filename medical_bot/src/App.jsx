import { useEffect, useState } from "react"
import "./App.css"
import UploadForm from "./components/UploadForm"
import ChatWindow from "./components/ChatWindow"
import StatusBar from "./components/StatusBar"
import * as api from "./api"

function App() {
  const [status, setStatus] = useState({ embedded_filename: null, vectorstore_present: false, chat_count: 0 })

  useEffect(() => {
    api.getStatus().then(s => setStatus(s)).catch(() => {})
  }, [])

  const handleUpload = async () => {
    const s = await api.getStatus()
    setStatus(s)
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>MediBot — Medical AI Assistant</h1>
        <StatusBar status={status} onRefresh={async () => setStatus(await api.getStatus())} />
      </header>

      <main className="app-main">
        <aside className="left-panel">
          <UploadForm onUploaded={handleUpload} />
        </aside>

        <section className="chat-panel">
          <ChatWindow />
        </section>
      </main>

      <footer className="app-footer">Powered by your FastAPI backend</footer>
    </div>
  )
}

export default App
