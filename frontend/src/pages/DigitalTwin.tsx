'use client'

import React, { useState } from 'react'

import {
  Cpu,
  Building2,
  Activity,
  Radio,
  Radar,
  Globe,
  Brain,
  Network,
  Zap,
  CloudRain,
  Wind,
  AlertTriangle,
  Users,
  Gauge,
  Pause,
  RotateCcw,
  Play,
  Siren,
  Car,
  Waves,
  ShieldAlert,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

/* =========================
   DATA
========================= */

const analytics = [
  {
    icon: <Building2 className="w-10 h-10 text-cyan-400" />,
    value: '1,284',
    label: 'Simulated Buildings',
    border: 'border-cyan-500/20',
  },
  {
    icon: <Network className="w-10 h-10 text-green-400" />,
    value: '42K',
    label: 'Connected IoT Sensors',
    border: 'border-green-500/20',
  },
  {
    icon: <Brain className="w-10 h-10 text-yellow-400" />,
    value: '97%',
    label: 'Prediction Accuracy',
    border: 'border-yellow-500/20',
  },
  {
    icon: <Cpu className="w-10 h-10 text-purple-400" />,
    value: '89%',
    label: 'Simulation Load',
    border: 'border-purple-500/20',
  },
]

const infra = [
  {
    name: 'Traffic Infrastructure',
    status: 'SYNCHRONIZED',
    health: '98%',
  },
  {
    name: 'Power Grid Network',
    status: 'OPERATIONAL',
    health: '96%',
  },
  {
    name: 'Water Distribution',
    status: 'STABLE',
    health: '94%',
  },
]

const aiEvents = [
  'AI simulated peak-hour traffic optimization',
  'Digital twin synchronized with live IoT sensors',
  'Urban infrastructure anomaly prediction completed',
  'Smart city simulation engine active',
]

const trafficData = [
  { name: 'Mon', traffic: 30 },
  { name: 'Tue', traffic: 45 },
  { name: 'Wed', traffic: 65 },
  { name: 'Thu', traffic: 40 },
  { name: 'Fri', traffic: 85 },
]

const powerData = [
  { name: 'Grid A', value: 40 },
  { name: 'Grid B', value: 25 },
  { name: 'Grid C', value: 35 },
]

const COLORS = ['#06b6d4', '#22c55e', '#eab308']

/* =========================
   MAIN
========================= */

export default function DigitalTwinUltra() {

  const [speed] = useState('1.0x')

  return (

    <div className="relative min-h-screen bg-black text-white overflow-hidden p-6 space-y-6">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_40%)] pointer-events-none" />

      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">

        <div>

          <h1 className="text-5xl font-black text-cyan-400 tracking-wide">
            Digital Twin System
          </h1>

          <p className="text-slate-400 mt-2 text-lg">
            AI-powered virtual city simulation & infrastructure intelligence
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl backdrop-blur-xl shadow-[0_0_35px_rgba(34,197,94,0.15)]">

          <Radio className="w-5 h-5 text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Twin Simulation Active
          </span>

        </div>

      </div>

      {/* ANALYTICS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 relative z-10">

        {analytics.map((item, index) => (

          <div
            key={index}
            className={`bg-slate-900/60 border ${item.border} rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 shadow-[0_0_35px_rgba(0,255,255,0.08)]`}
          >

            {item.icon}

            <h2 className="text-5xl font-black mt-5">
              {item.value}
            </h2>

            <p className="text-slate-400 mt-3">
              {item.label}
            </p>

          </div>

        ))}

      </div>

      {/* DIGITAL TWIN CITY */}

      <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 relative overflow-hidden backdrop-blur-xl">

        <div className="flex items-center gap-3 mb-6">

          <Globe className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Holographic Digital Twin City
          </h2>

        </div>

        <div className="relative h-[500px] rounded-3xl overflow-hidden border border-slate-700 bg-black">

          {/* GRID */}

          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:50px_50px]" />

          {/* BUILDINGS */}

          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-around px-10">

            <div className="w-16 h-48 bg-cyan-500/30 border border-cyan-400 shadow-[0_0_25px_rgba(0,255,255,0.4)] animate-pulse" />

            <div className="w-20 h-64 bg-cyan-500/20 border border-cyan-400 shadow-[0_0_25px_rgba(0,255,255,0.4)]" />

            <div className="w-24 h-80 bg-cyan-500/30 border border-cyan-400 shadow-[0_0_35px_rgba(0,255,255,0.5)] animate-pulse" />

            <div className="w-16 h-52 bg-cyan-500/20 border border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.3)]" />

            <div className="w-20 h-72 bg-cyan-500/30 border border-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.4)] animate-pulse" />

          </div>

          {/* MOVING TRAFFIC */}

          <div className="absolute bottom-10 left-0 w-full h-1 bg-cyan-500/20">

            <div className="absolute left-0 top-[-6px] w-8 h-4 rounded-full bg-green-400 shadow-[0_0_15px_rgba(34,197,94,0.8)] animate-[moveCar_6s_linear_infinite]" />

            <div className="absolute left-20 top-[-6px] w-8 h-4 rounded-full bg-red-400 shadow-[0_0_15px_rgba(248,113,113,0.8)] animate-[moveCar_8s_linear_infinite]" />

          </div>

          {/* SENSOR NODES */}

          <div className="absolute top-20 left-20 w-4 h-4 bg-green-400 rounded-full animate-ping" />

          <div className="absolute top-32 right-32 w-4 h-4 bg-yellow-400 rounded-full animate-ping" />

          <div className="absolute bottom-40 left-1/2 w-4 h-4 bg-cyan-400 rounded-full animate-ping" />

          {/* HOLOGRAM */}

          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,255,255,0.08),transparent_70%)]" />

        </div>

      </div>

      {/* INFRA + EVENTS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* INFRA */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex items-center gap-3 mb-6">

            <Globe className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Smart Infrastructure Sync
            </h2>

          </div>

          <div className="space-y-4">

            {infra.map((item, index) => (

              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-lg font-bold">
                      {item.name}
                    </h3>

                    <p className="text-slate-400 text-sm mt-2">
                      Health Score: {item.health}
                    </p>

                  </div>

                  <div className="text-green-400 text-sm font-semibold">
                    {item.status}
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* EVENTS */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-green-400" />

            <h2 className="text-2xl font-bold">
              AI Simulation Events
            </h2>

          </div>

          <div className="space-y-4">

            {aiEvents.map((item, index) => (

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

      {/* TRAFFIC + POWER */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* TRAFFIC */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Car className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              AI Traffic Simulation
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={trafficData}>

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="traffic"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* POWER */}

        <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Zap className="text-yellow-400" />

            <h2 className="text-2xl font-bold">
              Power Grid Intelligence
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={powerData}
                  dataKey="value"
                  outerRadius={100}
                >

                  {powerData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* ENVIRONMENT + DISASTER */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-slate-900/60 border border-green-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <CloudRain className="text-green-400" />

            <h2 className="text-2xl font-bold">
              Environmental Monitoring
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <EnvCard
              icon={<Wind className="text-cyan-400" />}
              title="AQI"
              value="64"
            />

            <EnvCard
              icon={<CloudRain className="text-blue-400" />}
              title="Weather AI"
              value="STABLE"
            />

            <EnvCard
              icon={<Activity className="text-yellow-400" />}
              title="Noise Detection"
              value="LOW"
            />

            <EnvCard
              icon={<Waves className="text-green-400" />}
              title="Pollution"
              value="MODERATE"
            />

          </div>

        </div>

        {/* DISASTER */}

        <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Siren className="text-red-400 animate-pulse" />

            <h2 className="text-2xl font-bold">
              Disaster Prediction System
            </h2>

          </div>

          <div className="space-y-4">

            <DisasterCard
              title="Flood Prediction"
              risk="MEDIUM"
            />

            <DisasterCard
              title="Fire Spread Simulation"
              risk="LOW"
            />

            <DisasterCard
              title="Earthquake Impact"
              risk="HIGH"
            />

          </div>

        </div>

      </div>

      {/* POPULATION + CONTROLS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* POPULATION */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Users className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Real-Time Population Analytics
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <MiniCard
              icon={<Users className="text-cyan-400" />}
              title="Crowd Density"
              value="18K"
            />

            <MiniCard
              icon={<Car className="text-green-400" />}
              title="Metro Usage"
              value="92%"
            />

            <MiniCard
              icon={<Activity className="text-yellow-400" />}
              title="Event Traffic"
              value="HIGH"
            />

            <MiniCard
              icon={<Brain className="text-purple-400" />}
              title="Human AI"
              value="ACTIVE"
            />

          </div>

        </div>

        {/* CONTROLS */}

        <div className="bg-slate-900/60 border border-purple-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Cpu className="text-purple-400" />

            <h2 className="text-2xl font-bold">
              Digital Twin Controls
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-5">

            <ControlButton
              icon={<Pause />}
              label="Pause Simulation"
            />

            <ControlButton
              icon={<RotateCcw />}
              label="Reset City"
            />

            <ControlButton
              icon={<Play />}
              label={`Speed ${speed}`}
            />

            <ControlButton
              icon={<ShieldAlert />}
              label="Emergency Mode"
            />

          </div>

        </div>

      </div>

      {/* PREDICTIVE ENGINE */}

      <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

        <div className="flex items-center gap-3 mb-6">

          <Brain className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Predictive AI Engine
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          <PredictCard
            title="Traffic Forecast"
            value="87%"
          />

          <PredictCard
            title="Infrastructure Failure"
            value="12%"
          />

          <PredictCard
            title="Water Shortage"
            value="LOW"
          />

          <PredictCard
            title="Energy Consumption"
            value="+22%"
          />

        </div>

      </div>

    </div>

  )
}

/* =========================
   CARDS
========================= */

function MiniCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <div className="flex items-center justify-between">

        {icon}

        <span className="font-bold">
          {value}
        </span>

      </div>

      <p className="text-slate-400 mt-4 text-sm">
        {title}
      </p>

    </div>

  )
}

function EnvCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <div className="flex items-center justify-between">

        {icon}

        <span className="font-bold">
          {value}
        </span>

      </div>

      <p className="text-slate-400 mt-4">
        {title}
      </p>

    </div>

  )
}

function DisasterCard({
  title,
  risk,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">

      <h3 className="font-bold">
        {title}
      </h3>

      <div
        className={`px-3 py-1 rounded-full text-xs ${
          risk === 'HIGH'
            ? 'bg-red-500/20 text-red-400'
            : risk === 'MEDIUM'
            ? 'bg-yellow-500/20 text-yellow-400'
            : 'bg-green-500/20 text-green-400'
        }`}
      >
        {risk}
      </div>

    </div>

  )
}

function ControlButton({
  icon,
  label,
}: any) {

  return (

    <button className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/30 hover:scale-[1.02] transition-all flex flex-col items-center justify-center gap-4">

      {icon}

      <span className="text-sm font-semibold">
        {label}
      </span>

    </button>

  )
}

function PredictCard({
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <h3 className="font-bold text-lg">
        {title}
      </h3>

      <p className="text-cyan-400 text-3xl font-black mt-5">
        {value}
      </p>

    </div>

  )
}