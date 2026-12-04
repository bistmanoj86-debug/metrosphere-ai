import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Wind,
  Thermometer,
  CloudRain,
  ShieldAlert,
  Activity,
  Waves,
  Leaf,
  Factory,
  Siren,
  Droplets,
  Trees,
  Bot,
  Mic,
  Download,
  Maximize2,
  BellRing,
  Cpu,
  Truck,
  MapPinned,
  Eye,
  Orbit,
  AlertTriangle,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'

import {
  MapContainer,
  TileLayer,
  Circle,
  Marker,
  Popup,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

const analyticsData = [
  { time: '6AM', aqi: 90, carbon: 42 },
  { time: '9AM', aqi: 122, carbon: 55 },
  { time: '12PM', aqi: 172, carbon: 72 },
  { time: '3PM', aqi: 198, carbon: 88 },
  { time: '6PM', aqi: 166, carbon: 70 },
  { time: '9PM', aqi: 118, carbon: 51 },
]

const pollutionMarkers = [
  {
    name: 'Industrial AQI Zone',
    lat: 12.9716,
    lng: 77.5946,
    color: 'red',
  },
  {
    name: 'River Pollution',
    lat: 12.9816,
    lng: 77.6046,
    color: 'blue',
  },
  {
    name: 'Gas Leak Area',
    lat: 12.9616,
    lng: 77.5846,
    color: 'orange',
  },
]

const alerts = [
  'AQI critical near Industrial Sector',
  'Toxic gas detected near Ring Road',
  'Acid rain probability increased',
  'Garbage burning detected',
  'River contamination alert triggered',
]

const controls = [
  'Activate Air Purifier',
  'Start Drone Scan',
  'Enable Green Mode',
  'Trigger Public Warning',
  'Open Environmental Report',
]

const cards = [
  {
    title: 'Current AQI',
    value: '162',
    icon: Wind,
    color: 'text-cyan-400',
  },
  {
    title: 'PM2.5',
    value: '89',
    icon: Activity,
    color: 'text-red-400',
  },
  {
    title: 'PM10',
    value: '121',
    icon: AlertTriangle,
    color: 'text-yellow-400',
  },
  {
    title: 'CO₂ Emission',
    value: '41%',
    icon: Factory,
    color: 'text-orange-400',
  },
  {
    title: 'Temperature',
    value: '34°C',
    icon: Thermometer,
    color: 'text-red-500',
  },
  {
    title: 'Humidity',
    value: '74%',
    icon: CloudRain,
    color: 'text-blue-400',
  },
  {
    title: 'Wind Speed',
    value: '19 km/h',
    icon: Wind,
    color: 'text-cyan-300',
  },
  {
    title: 'Noise Pollution',
    value: '71dB',
    icon: BellRing,
    color: 'text-pink-400',
  },
  {
    title: 'Water Pollution',
    value: '58%',
    icon: Waves,
    color: 'text-sky-400',
  },
  {
    title: 'AI Risk Score',
    value: '92%',
    icon: Bot,
    color: 'text-green-400',
  },
  {
    title: 'Sensor Health',
    value: '98%',
    icon: Cpu,
    color: 'text-emerald-400',
  },
  {
    title: 'Carbon Footprint',
    value: 'HIGH',
    icon: Leaf,
    color: 'text-lime-400',
  },
]

export default function PollutionMonitoring() {

  const navigate = useNavigate()

  const [theme, setTheme] = useState('dark')

  const [consoleOutput, setConsoleOutput] = useState(
    'MetroSphere Environmental AI Ready'
  )

  const [voiceCommand, setVoiceCommand] = useState('')

  const openFeature = (feature: string) => {

    setConsoleOutput(`✅ ${feature} Activated Successfully`)

    const routes: Record<string, string> = {

      'AQI Heatmap': '/aqi-heatmap',
      'Gas Leak Detection': '/gas-detection',
      'Pollution Heatmap': '/pollution-heatmap',
      'Drone Monitoring': '/drone-monitoring',
      'Factory Emission': '/factory-emission',
      'Flood Zones': '/flood-zones',

      'Current AQI': '/current-aqi',
      'PM2.5': '/pm25',
      'PM10': '/pm10',
      'CO₂ Emission': '/co2-emission',
      'Temperature': '/temperature',
      'Humidity': '/humidity',
      'Wind Speed': '/wind-speed',
      'Noise Pollution': '/noise-pollution',
      'Water Pollution': '/water-pollution',
      'AI Risk Score': '/ai-risk-score',
      'Sensor Health': '/sensor-health',
      'Carbon Footprint': '/carbon-footprint',

      'AQI Analytics': '/aqi-analytics',
      'Carbon Analytics': '/carbon-analytics',
    }

    if (routes[feature]) {
      navigate(routes[feature])
    } else {
      alert(`${feature} Activated`)
    }
  }

  const background = useMemo(() => {

    return theme === 'dark'
      ? 'bg-[#030712] text-white'
      : 'bg-slate-100 text-black'

  }, [theme])

  return (

    <div className={`${background} min-h-screen p-6 transition-all duration-500`}>

      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

        <div>

          <h1 className="text-5xl font-black text-cyan-400 mb-3">
            Pollution Monitoring Command Center
          </h1>

          <p className="text-slate-400 text-lg">
            AI-powered environmental intelligence & realtime analytics
          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() =>
              setTheme(theme === 'dark' ? 'light' : 'dark')
            }
            className="px-6 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500 hover:scale-105 transition"
          >
            Toggle Theme
          </button>

          <button
            onClick={() => openFeature('Export PDF')}
            className="px-6 py-3 rounded-2xl bg-green-500/20 border border-green-500 hover:scale-105 transition flex items-center gap-2"
          >
            <Download size={18} />
            Export
          </button>

          <button
            onClick={() => openFeature('Fullscreen')}
            className="px-6 py-3 rounded-2xl bg-purple-500/20 border border-purple-500 hover:scale-105 transition flex items-center gap-2"
          >
            <Maximize2 size={18} />
            Fullscreen
          </button>

        </div>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-6 gap-5 mb-8">

        {cards.map((card, i) => {

          const Icon = card.icon

          return (

            <button
              key={i}
              onClick={() => openFeature(card.title)}
              className="bg-[#0b1220]/80 hover:scale-105 transition-all border border-cyan-500/20 rounded-3xl p-5 text-left"
            >

              <Icon className={`w-10 h-10 mb-4 ${card.color}`} />

              <h2 className="text-3xl font-black">
                {card.value}
              </h2>

              <p className="text-slate-400 mt-2 text-sm">
                {card.title}
              </p>

            </button>

          )
        })}

      </div>

      {/* MAP */}
      <div className="bg-[#081120]/90 rounded-3xl border border-cyan-500/20 p-5 mb-8">

        <div className="flex justify-between items-center mb-5 flex-wrap gap-4">

          <h2 className="text-3xl font-bold text-cyan-400 flex items-center gap-3">
            <MapPinned />
            Realtime Pollution Map
          </h2>

          <div className="flex gap-3 flex-wrap">

            {[
              'AQI Heatmap',
              'Gas Leak Detection',
              'Pollution Heatmap',
              'Drone Monitoring',
              'Factory Emission',
              'Flood Zones',
            ].map((item, i) => (

              <button
                key={i}
                onClick={() => openFeature(item)}
                className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500 hover:bg-cyan-500/20"
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        <div className="h-[600px] rounded-3xl overflow-hidden border border-cyan-500/20">

          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={12}
            scrollWheelZoom
            className="h-full w-full z-0"
          >

            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {pollutionMarkers.map((item, i) => (

              <React.Fragment key={i}>

                <Circle
                  center={[item.lat, item.lng]}
                  radius={1200}
                  pathOptions={{
                    color: item.color,
                    fillOpacity: 0.4,
                  }}
                />

                <Marker position={[item.lat, item.lng]}>

                  <Popup>

                    <button
                      onClick={() => openFeature(item.name)}
                      className="px-3 py-2 bg-cyan-500 text-white rounded-xl"
                    >
                      Open Zone
                    </button>

                  </Popup>

                </Marker>

              </React.Fragment>

            ))}

          </MapContainer>

        </div>

      </div>

      {/* ALERTS + FEED */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        <div className="bg-[#081120]/90 rounded-3xl border border-red-500/20 p-5">

          <h2 className="text-2xl font-bold text-red-400 mb-5 flex items-center gap-3">
            <Siren />
            Live AI Alerts
          </h2>

          <div className="space-y-4">

            {alerts.map((alert, i) => (

              <button
                key={i}
                onClick={() => openFeature(alert)}
                className="w-full text-left bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-2xl p-4"
              >
                {alert}
              </button>

            ))}

          </div>

        </div>

        <div className="bg-[#081120]/90 rounded-3xl border border-green-500/20 p-5">

          <h2 className="text-2xl font-bold text-green-400 mb-5">
            AI Environmental Feed
          </h2>

          <div className="space-y-4">

            {[
              'AQI next 1 hour: 182',
              'Smog probability HIGH',
              'Heatwave prediction rising',
              'Toxic gas spread moderate',
            ].map((feed, i) => (

              <button
                key={i}
                className="w-full bg-slate-800/40 hover:bg-slate-700/40 rounded-2xl p-4 text-left"
              >
                {feed}
              </button>

            ))}

          </div>

        </div>

      </div>

      {/* ANALYTICS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        <div className="bg-[#081120]/90 rounded-3xl border border-cyan-500/20 p-6">

          <h2 className="text-3xl font-bold text-cyan-400 mb-6">
            AQI Trend Graph
          </h2>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={analyticsData}>

                <defs>

                  <linearGradient id="aqi" x1="0" y1="0" x2="0" y2="1">

                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>

                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>

                  </linearGradient>

                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

                <XAxis dataKey="time" stroke="#94a3b8" />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke="#22d3ee"
                  fillOpacity={1}
                  fill="url(#aqi)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="bg-[#081120]/90 rounded-3xl border border-green-500/20 p-6">

          <h2 className="text-3xl font-bold text-green-400 mb-6">
            Carbon Analytics
          </h2>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={analyticsData}>

                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

                <XAxis dataKey="time" stroke="#94a3b8" />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="carbon"
                  stroke="#4ade80"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* CONTROL */}
      <div className="bg-[#081120]/90 rounded-3xl border border-cyan-500/20 p-6 mb-8">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

          <h2 className="text-3xl font-bold text-cyan-400">
            AI Control Center
          </h2>

          <div className="flex items-center gap-3 bg-slate-900 rounded-2xl px-4 py-3 border border-cyan-500/20">

            <Mic className="text-cyan-400" />

            <input
              value={voiceCommand}
              onChange={(e) =>
                setVoiceCommand(e.target.value)
              }
              placeholder="Voice AI Commands..."
              className="bg-transparent outline-none w-72"
            />

          </div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">

          {controls.map((control, i) => (

            <button
              key={i}
              onClick={() => openFeature(control)}
              className="bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500 rounded-2xl p-5 font-semibold transition hover:scale-105"
            >
              {control}
            </button>

          ))}

        </div>

      </div>

      {/* CONSOLE */}
      <div className="bg-[#081120]/90 rounded-3xl border border-cyan-500/20 p-6">

        <h2 className="text-3xl font-bold text-cyan-400 mb-5">
          Live Environmental Console
        </h2>

        <div className="bg-black/40 border border-cyan-500/20 rounded-2xl p-6 text-green-400 font-mono text-lg min-h-[120px]">
          {consoleOutput}
        </div>

      </div>

    </div>
  )
}