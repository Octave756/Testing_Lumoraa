import React, { useEffect, useState } from 'react'

export default function BlockchainLogViewer() {
  const [logs, setLogs] = useState([])

  const fetchLogs = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/alerts')
      const data = await res.json()
      setLogs(data.filter((a) => a.blockchain).slice(0, 50))
    } catch (e) {
      console.error('failed fetching logs', e)
    }
  }

  useEffect(() => {
    fetchLogs()
    const id = setInterval(fetchLogs, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-white p-3 rounded shadow space-y-2 max-h-64 overflow-auto">
      <h3 className="font-semibold">Blockchain Logs</h3>
      {logs.length === 0 && <div className="text-sm text-gray-500">No verified logs yet</div>}
      {logs.map((l) => (
        <div key={l.id} className="border-b py-2">
          <div className="text-sm">{l.id} — {l.type}</div>
          <div className="text-xs text-gray-600">Tx: {l.blockchain.txHash}</div>
        </div>
      ))}
    </div>
  )
}
