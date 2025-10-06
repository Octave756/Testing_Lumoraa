import React, { useEffect, useState } from 'react'
import { socket } from '../lib/socket'

function FeedTile({ feed }) {
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    // simulate checking feed availability
    if (!feed.url) setAvailable(false)
  }, [feed])

  return (
    <div className="bg-black rounded overflow-hidden">
      {available ? (
        // For the scaffold we use an img/video fallback
        feed.url.endsWith('.mp4') ? (
          <video src={feed.url} controls className="w-full h-64 object-cover" />
        ) : (
          <img src={feed.url} alt={feed.id} className="w-full h-64 object-cover" />
        )
      ) : (
        <div className="w-full h-64 flex items-center justify-center text-white">Feed Unavailable</div>
      )}
      <div className="p-2 text-sm text-white bg-gray-800">
        {feed.name} — {feed.resolution || '720p'}
      </div>
    </div>
  )
}

export default function LiveFeedPanel() {
  const [feeds, setFeeds] = useState([
    { id: 'drone-1', name: 'Drone 1', url: '/placeholder-720.jpg', resolution: '720p' },
  ])

  useEffect(() => {
    socket.on('feed:update', (f) => setFeeds((prev) => [f, ...prev]))
    return () => socket.off('feed:update')
  }, [])

  return (
    <div className="space-y-4">
      {feeds.map((f) => (
        <FeedTile key={f.id} feed={f} />
      ))}
    </div>
  )
}
