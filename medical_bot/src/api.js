const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000"

export async function uploadFile(file) {
  const form = new FormData()
  form.append("file", file)

  const res = await fetch(`${BASE}/upload`, { method: "POST", body: form })
  if (!res.ok) throw new Error("Upload failed")
  return res.json()
}

export async function askQuestion(question) {
  const res = await fetch(`${BASE}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  })
  if (!res.ok) throw new Error("Ask failed")
  return res.json()
}

export async function resetAll() {
  const res = await fetch(`${BASE}/reset`, { method: "POST" })
  return res.json()
}

export async function getStatus() {
  const res = await fetch(`${BASE}/status`)
  if (!res.ok) return { embedded_filename: null, vectorstore_present: false, chat_count: 0 }
  return res.json()
}

export default { uploadFile, askQuestion, resetAll, getStatus }
