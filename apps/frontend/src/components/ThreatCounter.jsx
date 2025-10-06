import React, { useEffect, useState } from 'react'
import { socket } from '../lib/socket'

export default function ThreatCounter() {
  const [counts, setCounts] = useState({ critical: 0, warning: 0, info: 0 })

  useEffect(() => {
    const recalc = (alerts) => {
      const c = { critical: 0, warning: 0, info: 0 }
      alerts.forEach((a) => {
        const s = (a.severity || 'warning').toLowerCase()
        if (s === 'critical') c.critical++
        else if (s === 'info') c.info++
        else c.warning++
      })
      setCounts(c)
    }

    socket.on('alerts:batch', (alerts) => recalc(alerts))
    socket.on('alert:new', (a) => {
      setCounts((prev) => ({ ...prev, [a.severity === 'critical' ? 'critical' : a.severity === 'info' ? 'info' : 'warning']: prev[a.severity === 'critical' ? 'critical' : a.severity === 'info' ? 'info' : 'warning'] + 1 }))
    })

    // request initial batch
    socket.emit('alerts:request')

    const interval = setInterval(() => {
      // every minute, request a refresh
      socket.emit('alerts:request')
    }, 60 * 1000)

    return () => {
      socket.off('alerts:batch')
      socket.off('alert:new')
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="p-3 rounded bg-red-600 text-white">Critical
        <div className="text-2xl font-bold">{counts.critical}</div>
      </div>
      <div className="p-3 rounded bg-yellow-400 text-black">Warning
        <div className="text-2xl font-bold">{counts.warning}</div>
      </div>
      <div className="p-3 rounded bg-green-500 text-white">Info
        <div className="text-2xl font-bold">{counts.info}</div>
      </div>
    </div>
  )
}
