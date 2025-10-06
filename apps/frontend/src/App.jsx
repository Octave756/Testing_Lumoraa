import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Command from './pages/Command'
import Analyst from './pages/Analyst'
import Agent from './pages/Agent'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow p-4 flex justify-between">
          <h1 className="text-xl font-bold">Border Intelligence Suite</h1>
          <nav className="space-x-4">
            <Link to="/command">Command</Link>
            <Link to="/analyst">Analyst</Link>
            <Link to="/agent">Agent</Link>
          </nav>
        </header>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Command />} />
            <Route path="/command" element={<Command />} />
            <Route path="/analyst" element={<Analyst />} />
            <Route path="/agent" element={<Agent />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
