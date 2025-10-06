import React, { useEffect, useState } from 'react'
import { socket } from '../lib/socket'

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    fetch('http://localhost:4000/api/alerts')
      .then((r) => r.json())
      .then(setAlerts)

    socket.on('alert:new', (a) => {
      setAlerts((prev) => [a, ...prev])
    })

    socket.on('alert:verified', ({ alertId, ipfs, txHash }) => {
      setAlerts((prev) => prev.map((al) => (al.id === alertId ? { ...al, blockchain: { ipfs, txHash, verified: true } } : al)))
    })

    return () => {
      socket.off('alert:new')
      socket.off('alert:verified')
    }
  }, [])

  const verify = async (id) => {
    await fetch('http://localhost:4000/api/blockchain/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ alertId: id }) })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {alerts.map((a) => (
        <div key={a.id} className="bg-white p-4 rounded shadow">
          <div className="flex justify-between">
            <div>
              <div className="font-semibold">{a.type || 'Intrusion'}</div>
              <div className="text-sm text-gray-500">{a.source} — {new Date(a.timestamp || Date.now()).toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div>{a.severity || 'warning'}</div>
              <div className="mt-2">
                {a.blockchain && a.blockchain.verified ? <span className="text-green-600">✅ Verified</span> : <button onClick={() => verify(a.id)} className="bg-blue-600 text-white px-2 py-1 rounded">Verify</button>}
              </div>
            </div>
          </div>
          <div className="mt-2 text-sm">Confidence: {a.confidence ?? 'n/a'}</div>
        </div>
      ))}
    </div>
  )
}
