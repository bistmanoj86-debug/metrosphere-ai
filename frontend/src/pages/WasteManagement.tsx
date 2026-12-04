import React from 'react'

import {
  Trash2,
  Recycle,
  AlertTriangle,
  Cpu,
  Truck,
  Activity,
  Bell,
  Camera,
  CloudRain,
  Mic,
  Trees,
  Thermometer,
  Fuel,
  MapPinned,
  ShieldAlert,
  Radio,
  User,
} from 'lucide-react'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

const wasteData = [
  { day: 'Mon', waste: 4 },
  { day: 'Tue', waste: 6 },
  { day: 'Wed', waste: 8 },
  { day: 'Thu', waste: 5 },
  { day: 'Fri', waste: 9 },
  { day: 'Sat', waste: 7 },
]

const recycleData = [
  { name: 'Plastic', value: 40 },
  { name: 'Organic', value: 35 },
  { name: 'Metal', value: 25 },
]

const zoneData = [
  { zone: 'Sector 1', level: 90 },
  { zone: 'Sector 2', level: 65 },
  { zone: 'Sector 3', level: 82 },
]

const COLORS = ['#22c55e', '#06b6d4', '#facc15']

const smartBins = [
  {
    id: 'BIN-A12',
    fill: 89,
    temp: '42°C',
    waste: 'Organic Waste',
    status: 'Critical',
  },
  {
    id: 'BIN-B44',
    fill: 52,
    temp: '29°C',
    waste: 'Dry Waste',
    status: 'Normal',
  },
  {
    id: 'BIN-C21',
    fill: 97,
    temp: '58°C',
    waste: 'Fire Risk',
    status: 'Emergency',
  },
]

const alerts = [
  'Overflow Alert in Sector 9',
  'Toxic Gas Detected',
  'Vehicle Delay Alert',
  'Emergency Sanitation Triggered',
]

const recommendations = [
  'Increase pickups in Industrial Sector',
  'Add smart bins in Sector 9',
  'Recycle plastic separately',
  'Optimize collection route',
]

export default function WasteManagementSystem() {

  return (

    <div className="min-h-screen bg-[#020617] text-white p-6">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex items-center justify-between mb-10">

        <div>

          <h1 className="text-6xl font-bold text-green-400">
            Waste Management System
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            AI-powered smart waste collection & sustainability intelligence
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl">

          <Radio className="text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Smart Sanitation Active
          </span>

        </div>

      </div>

      {/* ================================================= */}
      {/* TOP STATS */}
      {/* ================================================= */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 hover:scale-105 transition">

          <Trash2 className="w-12 h-12 text-green-400 mb-5" />

          <h2 className="text-4xl font-bold">
            8.3 Tons
          </h2>

          <p className="text-slate-400 mt-2">
            Daily Waste Collected
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-6 hover:scale-105 transition">

          <Recycle className="w-12 h-12 text-cyan-400 mb-5" />

          <h2 className="text-4xl font-bold">
            72%
          </h2>

          <p className="text-slate-400 mt-2">
            Recycling Efficiency
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-6 hover:scale-105 transition">

          <AlertTriangle className="w-12 h-12 text-red-400 mb-5 animate-pulse" />

          <h2 className="text-4xl font-bold">
            6
          </h2>

          <p className="text-slate-400 mt-2">
            Overflow Alerts
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-yellow-500/20 p-6 hover:scale-105 transition">

          <Cpu className="w-12 h-12 text-yellow-400 mb-5" />

          <h2 className="text-4xl font-bold">
            95%
          </h2>

          <p className="text-slate-400 mt-2">
            AI Optimization
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* SMART BIN MONITORING */}
      {/* ================================================= */}

      <div className="mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Trash2 className="text-green-400" />

          <h2 className="text-3xl font-bold">
            Live Smart Bin Monitoring
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {smartBins.map((bin, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-3xl border border-green-500/20 p-6"
            >

              <div className="flex justify-between items-center">

                <h2 className="text-2xl font-bold">
                  {bin.id}
                </h2>

                <span className="text-red-400">
                  {bin.status}
                </span>

              </div>

              <div className="mt-5">

                <div className="w-full bg-slate-700 h-3 rounded-full">

                  <div
                    className="bg-green-400 h-3 rounded-full"
                    style={{ width: `${bin.fill}%` }}
                  />

                </div>

                <p className="mt-2 text-green-400">
                  {bin.fill}% Full
                </p>

              </div>

              <div className="flex items-center gap-2 mt-5">

                <Thermometer className="text-red-400" />

                {bin.temp}

              </div>

              <p className="mt-3 text-slate-300">
                Waste Type: {bin.waste}
              </p>

              <p className="mt-2 text-slate-400">
                Last Collected: 10 mins ago
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* ================================================= */}
      {/* AI ANALYTICS */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-6">

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-cyan-400" />

            <h2 className="text-3xl font-bold">
              AI Waste Analytics
            </h2>

          </div>

          <div className="space-y-4">

            <div className="bg-slate-800 p-4 rounded-2xl">
              Waste prediction for next 24 hrs
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Peak garbage zones identified
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Fuel optimization active
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Carbon emission reduced by 18%
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Sector 5 overflow probability: 82%
            </div>

          </div>

        </div>

        {/* ALERTS */}

        <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-6">

          <div className="flex items-center gap-3 mb-6">

            <Bell className="text-red-400" />

            <h2 className="text-3xl font-bold">
              Smart Alerts
            </h2>

          </div>

          <div className="space-y-4">

            {alerts.map((alert, index) => (

              <div
                key={index}
                className="bg-red-500/10 border border-red-500/30 p-4 rounded-2xl animate-pulse"
              >

                {alert}

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* VEHICLE TRACKING */}
      {/* ================================================= */}

      <div className="bg-slate-900 rounded-3xl border border-yellow-500/20 p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Truck className="text-yellow-400" />

          <h2 className="text-3xl font-bold">
            Smart Collection Vehicles
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">

            <h2 className="text-2xl font-bold">
              Truck WM-204
            </h2>

            <p className="mt-4">
              Driver: Ravi Kumar
            </p>

            <p className="mt-2">
              Fuel Usage: 78%
            </p>

            <p className="mt-2">
              Distance Covered: 32 KM
            </p>

            <p className="mt-2 text-green-400">
              Status: Active
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-5">

            <h2 className="text-2xl font-bold">
              Truck WM-188
            </h2>

            <p className="mt-4">
              Driver: Arjun Singh
            </p>

            <p className="mt-2">
              Fuel Usage: 48%
            </p>

            <p className="mt-2">
              Distance Covered: 17 KM
            </p>

            <p className="mt-2 text-yellow-400">
              Status: Idle
            </p>

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* CHARTS */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* LINE CHART */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-cyan-500/20">

          <h2 className="text-2xl font-bold mb-5">
            Daily Waste Graph
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={wasteData}>

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="waste"
                stroke="#22c55e"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* PIE CHART */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-green-500/20">

          <h2 className="text-2xl font-bold mb-5">
            Recycling Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={recycleData}
                dataKey="value"
                outerRadius={100}
              >

                {recycleData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* BAR CHART */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-yellow-500/20">

          <h2 className="text-2xl font-bold mb-5">
            Zone Performance
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={zoneData}>

              <XAxis dataKey="zone" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="level" fill="#22c55e" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ================================================= */}
      {/* INTERACTIVE HEATMAP */}
      {/* ================================================= */}

      <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <MapPinned className="text-red-400" />

          <h2 className="text-3xl font-bold">
            Interactive City Heatmap
          </h2>

        </div>

        <div className="rounded-3xl overflow-hidden">

          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={12}
            className="h-[600px] w-full"
          >

            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[12.9716, 77.5946]}>

              <Popup>
                Overflow hotspot detected
              </Popup>

            </Marker>

            <Marker position={[12.9816, 77.5846]}>

              <Popup>
                Garbage Truck Route
              </Popup>

            </Marker>

            <Marker position={[12.9616, 77.6046]}>

              <Popup>
                Clean Zone
              </Popup>

            </Marker>

          </MapContainer>

        </div>

      </div>

      {/* ================================================= */}
      {/* SUSTAINABILITY */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Trees className="mx-auto text-green-400 mb-4" />

          <h2 className="text-3xl font-bold">
            12 Tons
          </h2>

          <p className="text-slate-400 mt-2">
            CO₂ Reduced
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Trees className="mx-auto text-green-400 mb-4" />

          <h2 className="text-3xl font-bold">
            1200
          </h2>

          <p className="text-slate-400 mt-2">
            Trees Protected
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Recycle className="mx-auto text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">
            88%
          </h2>

          <p className="text-slate-400 mt-2">
            Recycling Score
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <ShieldAlert className="mx-auto text-yellow-400 mb-4" />

          <h2 className="text-3xl font-bold">
            94%
          </h2>

          <p className="text-slate-400 mt-2">
            Green Efficiency
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* AI RECOMMENDATIONS */}
      {/* ================================================= */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Cpu className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            AI Recommendations
          </h2>

        </div>

        <div className="space-y-4">

          {recommendations.map((item, index) => (

            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-4"
            >

              {item}

            </div>

          ))}

        </div>

      </div>

      {/* ================================================= */}
      {/* ADVANCED AI FEATURES */}
      {/* ================================================= */}

      <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-6">

        <div className="flex items-center gap-3 mb-8">

          <ShieldAlert className="text-red-400" />

          <h2 className="text-3xl font-bold">
            Advanced AI Features
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 rounded-2xl p-6">

            <Camera className="text-red-400 mb-4" />

            <h2 className="text-2xl font-bold mb-3">
              AI Camera Detection
            </h2>

            <p className="text-slate-400">
              Detects illegal dumping, overflow bins & roadside garbage.
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-6">

            <Mic className="text-cyan-400 mb-4" />

            <h2 className="text-2xl font-bold mb-3">
              Voice Assistant
            </h2>

            <p className="text-slate-400">
              “Show high waste zones”
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-6">

            <CloudRain className="text-blue-400 mb-4" />

            <h2 className="text-2xl font-bold mb-3">
              Weather Integration
            </h2>

            <p className="text-slate-400">
              Rain prediction-based collection optimization.
            </p>

          </div>

        </div>

      </div>

    </div>

  )

}