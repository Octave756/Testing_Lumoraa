import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function GlobalMap() {
  const [pins, setPins] = useState([
    { id: 'a1', lat: 51.505, lng: -0.09, type: 'intrusion' },
  ])

  // in a real app we'd subscribe to sockets or fetch live alerts
  useEffect(() => {
    // placeholder
  }, [])

  return (
    <div className="bg-white rounded shadow p-2">
      <MapContainer center={[51.505, -0.09]} zoom={5} style={{ height: 300 }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {pins.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup>{p.type}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
