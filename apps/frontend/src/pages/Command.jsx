import React, { useEffect, useState } from 'react'
import LiveFeedPanel from '../components/LiveFeedPanel'
import ThreatCounter from '../components/ThreatCounter'
import BlockchainLogViewer from '../components/BlockchainLogViewer'
import GlobalMap from '../components/GlobalMap'
import AlertsPanel from '../shared/AlertsPanel'

export default function Command() {
  const [now, setNow] = useState(new Date())
  const [lastSync, setLastSync] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    const s = setInterval(() => setLastSync(new Date()), 15000)
    return () => {
      clearInterval(t)
      clearInterval(s)
    }
  }, [])

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Command Dashboard</h2>
        <div className="text-sm text-gray-600">{now.toLocaleString()} — Last Sync: {lastSync.toLocaleTimeString()}</div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <LiveFeedPanel />
        </div>
        <div className="col-span-1 space-y-4">
          <ThreatCounter />
          <BlockchainLogViewer />
          <GlobalMap />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Recent Alerts</h3>
        <AlertsPanel />
      </div>
    </div>
  )
}
