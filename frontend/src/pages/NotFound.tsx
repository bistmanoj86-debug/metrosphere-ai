import React from 'react'
import { AlertTriangle, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 text-white">

      <div className="max-w-xl w-full bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-10 text-center">

        <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-12 h-12 text-red-400" />
        </div>

        <h1 className="text-6xl font-bold text-cyan-400 mb-4">
          404
        </h1>

        <h2 className="text-3xl font-semibold mb-4">
          Page Not Found
        </h2>

        <p className="text-slate-400 mb-8">
          The requested MetroSphere AI module could not be found.
          Please check the route or return to the dashboard.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 transition-all px-6 py-3 rounded-xl text-black font-semibold"
        >
          <Home className="w-5 h-5" />
          Return to Dashboard
        </Link>

      </div>

    </div>
  )
}