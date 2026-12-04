import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

import {
  AlertTriangle,
  Truck,
  ShieldAlert,
  Flame,
  Siren,
  Radio,
  Building2,
  Bell,
  Mic,
  Camera,
  Activity,
  MapPinned,
  Shield,
  Plane,
  Phone,
  Brain,
  ScanEye,
  Cpu,
  Send,
  Lock,
  Route,
  Volume2,
  CloudRain,
  Thermometer,
  Waves,
} from 'lucide-react'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

const analyticsData = [
  { name: 'Mon', emergency: 24 },
  { name: 'Tue', emergency: 31 },
  { name: 'Wed', emergency: 42 },
  { name: 'Thu', emergency: 28 },
  { name: 'Fri', emergency: 55 },
  { name: 'Sat', emergency: 38 },
]

const incidents = [
  {
    id: 1,
    type: 'Fire Emergency',
    location: 'MG Road',
    severity: 'Critical',
    eta: '2 min',
    confidence: '98%',
    hospital: 'City Hospital',
    police: 'Central Police HQ',
    unit: 'Fire Unit 7',
  },
  {
    id: 2,
    type: 'Flood Warning',
    location: 'River Bridge',
    severity: 'High',
    eta: '5 min',
    confidence: '93%',
    hospital: 'Metro Hospital',
    police: 'East Zone Police',
    unit: 'Rescue Team 4',
  },
]

export default function EmergencyManagement() {

  const navigate = useNavigate();

  const [theme, setTheme] = useState('dark')

  const action = (msg: string) => {
    alert(msg)
  }

  return (
    <div
      className={`min-h-screen p-6 text-white transition-all duration-500 ${
        theme === 'dark'
          ? 'bg-[#050816]'
          : 'bg-gray-100 text-black'
      }`}
    >

      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between mb-10 gap-4">

        <div>
          <h1 className="text-5xl font-black text-red-400 mb-3">
            Emergency Management AI
          </h1>

          <p className="text-gray-400 text-lg">
            Enterprise Smart-City Emergency Response System
          </p>
        </div>

        <div className="flex gap-4">

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500 hover:scale-105 transition"
          >
            Toggle Theme
          </button>

          <button
            onClick={() => alert('Emergency report exported')}
            className="px-5 py-3 rounded-2xl bg-green-500/20 border border-green-500 hover:scale-105 transition flex items-center gap-2"
          >
            <Send size={18} />
            Export Report
          </button>

        </div>

      </div>

      {/* TOP STATUS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-10">

        {[
          ['7', 'Active Emergencies', 'text-red-400'],
          ['HIGH', 'AI Risk Level', 'text-orange-400'],
          ['14', 'Ambulances Active', 'text-cyan-400'],
          ['9', 'Fire Units Active', 'text-yellow-400'],
          ['97%', 'Hospital Capacity', 'text-green-400'],
          ['2.4m', 'Avg Response', 'text-blue-400'],
          ['18', 'Rescue Drones', 'text-purple-400'],
          ['ONLINE', 'Hotline Status', 'text-emerald-400'],
          ['82%', 'Disaster Meter', 'text-pink-400'],
          ['AI LIVE', 'Neural Engine', 'text-indigo-400'],
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a]/90 backdrop-blur-xl border border-red-500/10 rounded-3xl p-5 hover:scale-105 transition-all duration-300 shadow-[0_0_25px_rgba(255,0,0,0.08)]"
          >
            <h2 className={`text-4xl font-black ${item[2]}`}>
              {item[0]}
            </h2>

            <p className="text-gray-400 mt-2">
              {item[1]}
            </p>
          </div>
        ))}

      </div>

      {/* CENTER */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

        {/* MAP */}
        <div className="xl:col-span-2 bg-[#0f172a]/90 border border-red-500/10 rounded-3xl p-6">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-3xl font-black text-red-400 flex items-center gap-3">
              <MapPinned />
              Realtime Emergency Map
            </h2>

            <button
              onClick={() => alert('Fullscreen map activated')}
              className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500"
            >
              Fullscreen
            </button>

          </div>

          <div className="relative h-[500px] rounded-3xl overflow-hidden border border-red-500/10 bg-gradient-to-br from-[#081326] to-[#140d2d]">

            <iframe
              title="map"
              src="https://www.openstreetmap.org/export/embed.html"
              className="w-full h-full"
            />

            <div className="absolute top-20 left-20 w-5 h-5 rounded-full bg-red-500 animate-ping" />

            <div className="absolute bottom-20 left-40 w-5 h-5 rounded-full bg-green-400 animate-pulse" />

            <div className="absolute top-40 right-32 w-5 h-5 rounded-full bg-yellow-400 animate-bounce" />

          </div>

        </div>

        {/* ALERT PANEL */}
        <div className="bg-[#0f172a]/90 border border-red-500/10 rounded-3xl p-6">

          <h2 className="text-3xl font-black text-red-400 mb-6">
            Live AI Alerts
          </h2>

          <div className="space-y-4">

            {[
              'Fire detected near MG Road',
              'Flood warning activated',
              'AI rerouted emergency vehicles',
              'Drone thermal scan active',
              'Critical AQI danger detected',
              'Suspicious movement found',
            ].map((alert, i) => (

              <div
                key={i}
                className="bg-[#111827] rounded-2xl p-4 border border-red-500/10 hover:border-red-500/40 transition"
              >
                <div className="flex items-center gap-3">
                  <Bell className="text-red-400" />
                  <p>{alert}</p>
                </div>
              </div>

            ))}

          </div>

        </div>

      </div>

      {/* INCIDENTS */}
      <div className="bg-[#0f172a]/90 border border-red-500/10 rounded-3xl p-8 mb-10">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-4xl font-black text-red-400">
            Live Incident Center
          </h2>

          <button
            onClick={() => action('AI Incident Scan Started')}
            className="px-5 py-3 rounded-2xl bg-red-500/20 border border-red-500"
          >
            Scan City
          </button>

        </div>

        <div className="space-y-6">

          {incidents.map((item) => (

            <div
              key={item.id}
              className="bg-[#111827]/80 rounded-3xl p-6 border border-red-500/10 hover:border-red-500/40 transition-all"
            >

              <div className="flex flex-wrap justify-between gap-5">

                <div>

                  <h3 className="text-3xl font-black text-white mb-3">
                    {item.type}
                  </h3>

                  <div className="space-y-2 text-gray-300">

                    <p>📍 Location: {item.location}</p>
                    <p>⚠ Severity: {item.severity}</p>
                    <p>🚑 ETA: {item.eta}</p>
                    <p>🧠 AI Confidence: {item.confidence}</p>
                    <p>🏥 Nearby Hospital: {item.hospital}</p>
                    <p>👮 Police Station: {item.police}</p>
                    <p>🚒 Assigned Unit: {item.unit}</p>

                  </div>

                </div>

                <div className="flex flex-col gap-3">

                  <button
                    onClick={() => navigate("/live-camera")}
                    className="px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500"
                  >
                    Live Camera
                  </button>

                  <button
                    onClick={() => navigate("/dispatch-unit")}
                    className="px-5 py-3 rounded-2xl bg-red-500/20 border border-red-500"
                  >
                    Dispatch Unit
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">

        {[
          ['Dispatch Ambulance', Truck, '/ambulance'],
          ['Activate Fire Team', Flame, '/fire-team'],
          ['Police Backup', Shield, '/police-backup'],
          ['Emergency Route', Route, '/emergency-route'],
          ['Lockdown Area', Lock, '/lockdown'],
          ['Activate Drones', Plane, '/drone-surveillance'],
          ['Notify Hospitals', Building2, '/hospital-network'],
          ['Public Alert', Volume2, '/public-alerts'],
        ].map(([label, Icon, path]: any, i) => (

          <button
            key={i}
            onClick={() => navigate(path)}
            className="bg-[#0f172a] border border-red-500/10 rounded-3xl p-6 hover:scale-105 hover:border-red-500 transition-all text-left"
          >
            <Icon className="text-red-400 mb-4" size={32} />

            <h3 className="text-xl font-bold">
              {label}
            </h3>
          </button>

        ))}

      </div>

      {/* ANALYTICS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">

        <div className="bg-[#0f172a] rounded-3xl p-6 border border-red-500/10">

          <h2 className="text-3xl font-black text-red-400 mb-6">
            Emergency Analytics
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={analyticsData}>

              <CartesianGrid strokeDasharray="3 3" stroke="#333" />

              <XAxis dataKey="name" stroke="#999" />

              <YAxis stroke="#999" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="emergency"
                stroke="#ff4d4d"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-[#0f172a] rounded-3xl p-6 border border-red-500/10">

          <h2 className="text-3xl font-black text-red-400 mb-6">
            Disaster Prediction AI
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <AreaChart data={analyticsData}>

              <CartesianGrid strokeDasharray="3 3" stroke="#333" />

              <XAxis dataKey="name" stroke="#999" />

              <YAxis stroke="#999" />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="emergency"
                stroke="#00ffff"
                fill="#00ffff33"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* CCTV + DRONES + HOSPITAL */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

        <div className="bg-[#0f172a] rounded-3xl p-6 border border-red-500/10">

          <h2 className="text-3xl font-black text-red-400 mb-5">
            CCTV AI Detection
          </h2>

          <div className="space-y-4">

            {[
              'Fire Smoke Detected',
              'Weapon Detection Active',
              'Crowd Violence Risk',
              'Gas Leakage Warning',
              'Speed Violation Found',
            ].map((item, i) => (

              <div
                key={i}
                className="bg-[#111827] p-4 rounded-2xl border border-white/5"
              >
                {item}
              </div>

            ))}

          </div>

        </div>

        <div className="bg-[#0f172a] rounded-3xl p-6 border border-red-500/10">

          <h2 className="text-3xl font-black text-red-400 mb-5">
            Drone System
          </h2>

          <div className="space-y-4 text-gray-300">

            <p>🚁 Rescue Drone Active</p>
            <p>🔋 Battery: 82%</p>
            <p>🔥 Thermal Scan Enabled</p>
            <p>🌊 Flood Scan Active</p>
            <p>📹 Live Feed Streaming</p>

          </div>

        </div>

        <div className="bg-[#0f172a] rounded-3xl p-6 border border-red-500/10">

          <h2 className="text-3xl font-black text-red-400 mb-5">
            Hospital Management
          </h2>

          <div className="space-y-4 text-gray-300">

            <p>🏥 ICU Beds Available: 48</p>
            <p>🚑 Ambulances Available: 12</p>
            <p>🩸 Blood Bank Stable</p>
            <p>💨 Oxygen Available</p>
            <p>👨‍⚕ Emergency Doctors Online</p>

          </div>

        </div>

      </div>

      {/* AI VOICE */}
      <div className="bg-[#0f172a] rounded-3xl p-8 border border-red-500/10">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

          <h2 className="text-4xl font-black text-red-400">
            AI Command Center
          </h2>

          <button
            onClick={() => action('Voice AI Activated')}
            className="px-5 py-3 rounded-2xl bg-red-500/20 border border-red-500 flex items-center gap-2"
          >
            <Mic />
            Activate Voice AI
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          {[
            ['Dispatch nearest ambulance', '/ambulance'],
            ['Activate emergency lockdown', '/lockdown'],
            ['Show critical incidents', '/incidents'],
            ['Open evacuation routes', '/emergency-route'],
          ].map(([cmd, path]: any, i) => (

            <button
              key={i}
              onClick={() => navigate(path)}
              className="bg-[#111827] p-5 rounded-2xl border border-white/5 hover:border-red-500 transition-all"
            >
              {cmd}
            </button>

          ))}

        </div>

      </div>

    </div>
  )
}