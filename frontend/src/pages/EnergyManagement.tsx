import React, { useState } from 'react'
import {
  Zap,
  Activity,
  Cpu,
  Radio,
  BatteryCharging,
  AlertTriangle,
  Leaf,
  LineChart,
  Map,
  Bot,
  ShieldAlert,
  Gauge,
  Power,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const gridZones = [
  {
    zone: 'Downtown Grid',
    usage: '4.8 GW',
    status: 'Stable',
    color: 'text-green-400',
  },
  {
    zone: 'Industrial Sector',
    usage: '6.2 GW',
    status: 'High Load',
    color: 'text-red-400',
  },
  {
    zone: 'Residential Network',
    usage: '3.1 GW',
    status: 'Optimized',
    color: 'text-cyan-400',
  },
]

const aiInsights = [
  'AI balanced energy load across smart grid',
  'Renewable energy contribution increased by 14%',
  'Potential overload detected in industrial sector',
  'Smart AI reduced peak-hour power consumption',
]

export default function EnergyManagement() {

  const navigate = useNavigate()

  const [alertVisible, setAlertVisible] = useState(true)

  return (

    <div className="min-h-screen bg-[#020617] text-white p-6 relative overflow-hidden">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 opacity-20">

        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,#00ffff22,transparent_40%)]" />

        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,#ff00ff22,transparent_40%)]" />

      </div>

      {/* HEADER */}

      <div className="relative z-50 flex items-center justify-between mb-10">

        <div>

          <h1 className="text-5xl font-bold text-yellow-400 drop-shadow-lg">
            Energy Management System
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            AI-powered smart grid monitoring & energy intelligence
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl animate-pulse">

          <Radio className="w-6 h-6 text-green-400" />

          <span className="text-green-400 font-bold">
            Smart Grid Active
          </span>

        </div>

      </div>

      {/* ALERT SYSTEM */}

      {alertVisible && (

        <div className="relative z-50 bg-red-500/10 border border-red-500 rounded-2xl p-5 mb-8 animate-pulse">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <ShieldAlert className="text-red-400 w-8 h-8" />

              <div>

                <h2 className="text-red-400 font-bold text-xl">
                  Industrial Sector Overload Detected
                </h2>

                <p className="text-slate-300">
                  AI rerouting emergency power distribution
                </p>

              </div>

            </div>

            <button
              onClick={() => setAlertVisible(false)}
              className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl"
            >
              Dismiss
            </button>

          </div>

        </div>

      )}

      {/* LIVE STATS */}

      <div className="relative z-50 grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900/70 border border-yellow-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <Zap className="w-12 h-12 text-yellow-400 mb-4" />

          <h2 className="text-4xl font-bold">
            14.2 GW
          </h2>

          <p className="text-slate-400 mt-2">
            Current Consumption
          </p>

        </div>

        <div className="bg-slate-900/70 border border-green-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <Leaf className="w-12 h-12 text-green-400 mb-4" />

          <h2 className="text-4xl font-bold">
            38%
          </h2>

          <p className="text-slate-400 mt-2">
            Renewable Energy
          </p>

        </div>

        <div className="bg-slate-900/70 border border-red-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />

          <h2 className="text-4xl font-bold">
            3
          </h2>

          <p className="text-slate-400 mt-2">
            Grid Alerts
          </p>

        </div>

        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <Cpu className="w-12 h-12 text-cyan-400 mb-4" />

          <h2 className="text-4xl font-bold">
            94%
          </h2>

          <p className="text-slate-400 mt-2">
            AI Optimization
          </p>

        </div>

      </div>

      {/* LIVE ENERGY DATA */}

      <div className="relative z-50 grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        <div className="bg-slate-900/70 rounded-3xl border border-cyan-500/20 p-6">

          <Gauge className="text-cyan-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Current Load
          </h2>

          <p className="text-4xl font-bold text-cyan-400 mt-4">
            14.2 GW
          </p>

        </div>

        <div className="bg-slate-900/70 rounded-3xl border border-yellow-500/20 p-6">

          <Activity className="text-yellow-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Peak Time
          </h2>

          <p className="text-4xl font-bold text-yellow-400 mt-4">
            7 PM
          </p>

        </div>

        <div className="bg-slate-900/70 rounded-3xl border border-green-500/20 p-6">

          <Power className="text-green-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Grid Health
          </h2>

          <p className="text-4xl font-bold text-green-400 mt-4">
            94%
          </p>

        </div>

      </div>

      {/* AI CONTROLS */}

      <div className="relative z-50 flex flex-wrap gap-4 mb-10">

        <button
          onClick={() => navigate('/power-analytics')}
          className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-2xl font-bold"
        >
          Predict Load
        </button>

        <button
          onClick={() => navigate('/energy-ai')}
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-2xl font-bold"
        >
          AI Optimize
        </button>

        <button
          onClick={() => navigate('/grid-alerts')}
          className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-bold"
        >
          Emergency Shutdown
        </button>

      </div>

      {/* SMART GRID + AI */}

      <div className="relative z-50 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* GRID ZONES */}

        <div className="bg-slate-900/70 border border-yellow-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <BatteryCharging className="text-yellow-400" />

            <h2 className="text-3xl font-bold">
              Smart Grid Zones
            </h2>

          </div>

          <div className="space-y-5">

            {gridZones.map((zone, index) => (

              <div
                key={index}
                onClick={() => navigate('/live-grid-map')}
                className="cursor-pointer bg-slate-800/50 border border-slate-700 rounded-2xl p-5 hover:border-cyan-400 transition"
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-bold text-xl">
                    {zone.zone}
                  </h3>

                  <span className={`${zone.color} font-bold`}>
                    {zone.status}
                  </span>

                </div>

                <p className="text-slate-300 mt-3">
                  Usage: {zone.usage}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* AI INSIGHTS */}

        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Bot className="text-green-400" />

            <h2 className="text-3xl font-bold">
              AI Energy Insights
            </h2>

          </div>

          <div className="space-y-4">

            {aiInsights.map((item, index) => (

              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5"
              >

                <p className="text-slate-300">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* RENEWABLE ENERGY */}

      <div className="relative z-50 bg-slate-900/70 border border-green-500/20 rounded-3xl p-6 mb-8">

        <h2 className="text-3xl font-bold text-green-400 mb-6">
          Renewable Energy Control
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">

            <h3 className="text-xl font-bold">
              Solar Plant Active
            </h3>

            <p className="text-slate-400 mt-3">
              Solar grid supplying 3.2 GW
            </p>

          </div>

          <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">

            <h3 className="text-xl font-bold">
              Wind Grid Connected
            </h3>

            <p className="text-slate-400 mt-3">
              Wind turbines operational
            </p>

          </div>

          <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">

            <h3 className="text-xl font-bold">
              Battery Backup: 87%
            </h3>

            <p className="text-slate-400 mt-3">
              Emergency reserve available
            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-4 mt-8">

          <button
            onClick={() => navigate('/smart-battery')}
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-2xl"
          >
            Activate Backup
          </button>

          <button
            onClick={() => navigate('/renewable-energy')}
            className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-2xl"
          >
            Shift Renewable Load
          </button>

          <button
            onClick={() => navigate('/energy-ai')}
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-2xl"
          >
            Smart Battery Mode
          </button>

        </div>

      </div>

      {/* ANALYTICS */}

      <div className="relative z-50 bg-slate-900/70 border border-purple-500/20 rounded-3xl p-6 mb-8">

        <div className="flex items-center gap-3 mb-6">

          <LineChart className="text-purple-400" />

          <h2 className="text-3xl font-bold">
            Analytics Dashboard
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-slate-800/50 rounded-2xl p-5">

            <h3 className="text-xl font-bold">
              Hourly Usage
            </h3>

            <p className="text-cyan-400 text-3xl mt-3">
              92%
            </p>

          </div>

          <div className="bg-slate-800/50 rounded-2xl p-5">

            <h3 className="text-xl font-bold">
              AI Efficiency
            </h3>

            <p className="text-green-400 text-3xl mt-3">
              94%
            </p>

          </div>

          <div className="bg-slate-800/50 rounded-2xl p-5">

            <h3 className="text-xl font-bold">
              Carbon Reduction
            </h3>

            <p className="text-yellow-400 text-3xl mt-3">
              41%
            </p>

          </div>

          <div className="bg-slate-800/50 rounded-2xl p-5">

            <h3 className="text-xl font-bold">
              Smart Savings
            </h3>

            <p className="text-pink-400 text-3xl mt-3">
              ₹2.4M
            </p>

          </div>

        </div>

      </div>

      {/* IOT + MAP */}

      <div className="relative z-50 grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-slate-900/70 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Map className="text-cyan-400" />

            <h2 className="text-3xl font-bold">
              Live Grid Map
            </h2>

          </div>

          <p className="text-slate-400 mb-6">
            Real-time city energy monitoring map
          </p>

          <button
            onClick={() => navigate('/live-grid-map')}
            className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-2xl"
          >
            Open Interactive Map
          </button>

        </div>

        <div className="bg-slate-900/70 border border-green-500/20 rounded-3xl p-6">

          <h2 className="text-3xl font-bold text-green-400 mb-6">
            IoT Integration
          </h2>

          <div className="space-y-4">

            <div className="bg-slate-800/50 rounded-2xl p-4">
              Smart Meters Connected
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-4">
              Transformer Monitoring Active
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-4">
              EV Charging Stations Online
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-4">
              Battery Stations Operational
            </div>

          </div>

        </div>

      </div>

    </div>

  )
}