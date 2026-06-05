import { useState, useEffect } from "react"
import * as api from "../api"

export default function StatusBar({ status, onRefresh }) {
  return (
    <div className="status-bar">
      <div>Active: {status.embedded_filename || "—"}</div>
      <div>Vectors: {status.vectorstore_present ? "yes" : "no"}</div>
      <div>Chats: {status.chat_count}</div>
      <div className="status-actions">
        <button onClick={onRefresh}>Refresh</button>
        <button onClick={async () => { await api.resetAll(); onRefresh && onRefresh(); }}>Reset</button>
      </div>
    </div>
  )
}
