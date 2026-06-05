import { useState } from "react"
import * as api from "../api"

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const submit = async (e) => {
    e.preventDefault()
    if (!file) return
    setLoading(true)
    setMessage("")
    try {
      const res = await api.uploadFile(file)
      setMessage(`Uploaded ${res.filename} (${res.chunks} chunks)`)
      setFile(null)
      onUploaded && onUploaded()
    } catch (err) {
      setMessage(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="card upload-card">
      <h3>Upload Document</h3>
      <form onSubmit={submit}>
        <input type="file" accept=".pdf,.txt" onChange={e => setFile(e.target.files[0])} />
        <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
      </form>
      {message && <div className="muted">{message}</div>}
    </div>
  )
}
