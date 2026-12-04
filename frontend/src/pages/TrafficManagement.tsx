import React from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Car,
  TrafficCone,
  AlertTriangle,
  MapPinned,
  Activity,
  TimerReset,
  Radar,
  Camera,
  Siren,
  Brain,
  Zap,
  Bot,
  Waves,
  CloudRain,
  Plane,
  Route,
  ParkingCircle,
  Truck,
  ShieldAlert,
  Cpu,
  Wifi,
  Gauge,
  Globe,
  ScanFace,
  BellRing,
  BarChart3,
  ShieldCheck,
  Navigation,
  Mic,
  Video,
  MonitorSmartphone,
} from 'lucide-react'

const zones = [
  {
    area: 'MG Road',
    congestion: 'High',
    vehicles: 5420,
    signal: 'Adaptive AI Active',
    status: 'Critical',
  },
  {
    area: 'Airport Highway',
    congestion: 'Medium',
    vehicles: 3210,
    signal: 'Optimized',
    status: 'Stable',
  },
  {
    area: 'City Center',
    congestion: 'Critical',
    vehicles: 7640,
    signal: 'Emergency Diversion',
    status: 'Overloaded',
  },
]

const incidents = [
  'Accident detected near Ring Road',
  'Traffic density increased by 18%',
  'AI rerouted heavy vehicles',
  'Signal malfunction detected',
  'VIP convoy rerouting active',
]

const quickModules = [
  {
    title: 'CCTV Analytics',
    icon: Camera,
    route: '/cctv',
    color: 'purple',
    desc: 'Realtime CCTV AI detection',
  },
  {
    title: 'Smart Signal AI',
    icon: Zap,
    route: '/signal-control',
    color: 'yellow',
    desc: 'AI traffic signal optimization',
  },
  {
    title: 'Emergency Tracking',
    icon: Siren,
    route: '/emergency',
    color: 'red',
    desc: 'Emergency dispatch tracking',
  },
  {
    title: 'Smart Parking',
    icon: ParkingCircle,
    route: '/smart-parking',
    color: 'green',
    desc: 'Realtime parking management',
  },
  {
    title: 'Drone Surveillance',
    icon: Plane,
    route: '/drone-surveillance',
    color: 'cyan',
    desc: 'AI drone road monitoring',
  },
  {
    title: 'AI Route Optimization',
    icon: Route,
    route: '/route-optimization',
    color: 'pink',
    desc: 'Smart route generation',
  },
  {
    title: 'Weather Traffic AI',
    icon: CloudRain,
    route: '/weather-ai',
    color: 'blue',
    desc: 'Rain & fog prediction',
  },
  {
    title: 'AI Voice Assistant',
    icon: Mic,
    route: '/voice-ai',
    color: 'orange',
    desc: 'Voice traffic controls',
  },
  {
    title: 'Face Recognition',
    icon: ScanFace,
    route: '/face-recognition',
    color: 'emerald',
    desc: 'AI face monitoring',
  },
  {
    title: 'Traffic Analytics',
    icon: BarChart3,
    route: '/traffic-analytics',
    color: 'violet',
    desc: 'Realtime analytics dashboard',
  },
  {
    title: 'Security AI',
    icon: ShieldCheck,
    route: '/security-ai',
    color: 'lime',
    desc: 'AI threat monitoring',
  },
  {
    title: 'Live Notifications',
    icon: BellRing,
    route: '/notifications',
    color: 'rose',
    desc: 'Smart city alerts',
  },
]

export default function TrafficManagement() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 space-y-8">

      {/* HEADER */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

        <div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Traffic Management System
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            AI-powered intelligent traffic monitoring & optimization
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">

          <div className="bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl">
            <span className="text-green-400 font-semibold">
              Traffic AI Active
            </span>
          </div>

          <div className="bg-cyan-500/10 border border-cyan-500/30 px-5 py-3 rounded-2xl">
            <span className="text-cyan-400 font-semibold">
              AI Health: 98%
            </span>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 px-5 py-3 rounded-2xl">
            <span className="text-yellow-400 font-semibold">
              Smart Grid Synced
            </span>
          </div>

        </div>

      </div>

      {/* MAIN STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6">

        <div
          onClick={() => navigate('/vehicles')}
          className="cursor-pointer bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <Car className="w-10 h-10 text-cyan-400 mb-4" />

          <h2 className="text-4xl font-black">
            24,583
          </h2>

          <p className="text-slate-400 mt-2">
            Active Vehicles
          </p>
        </div>

        <div
          onClick={() => navigate('/congestion')}
          className="cursor-pointer bg-slate-900/60 border border-orange-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <TrafficCone className="w-10 h-10 text-orange-400 mb-4" />

          <h2 className="text-4xl font-black">
            34%
          </h2>

          <p className="text-slate-400 mt-2">
            Congestion
          </p>
        </div>

        <div
          onClick={() => navigate('/incidents')}
          className="cursor-pointer bg-slate-900/60 border border-red-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <AlertTriangle className="w-10 h-10 text-red-400 mb-4" />

          <h2 className="text-4xl font-black">
            12
          </h2>

          <p className="text-slate-400 mt-2">
            Incidents
          </p>
        </div>

        <div
          onClick={() => navigate('/response-time')}
          className="cursor-pointer bg-slate-900/60 border border-green-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <TimerReset className="w-10 h-10 text-green-400 mb-4" />

          <h2 className="text-4xl font-black">
            2.4m
          </h2>

          <p className="text-slate-400 mt-2">
            Response
          </p>
        </div>

        <div
          onClick={() => navigate('/ai-health')}
          className="cursor-pointer bg-slate-900/60 border border-purple-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <Brain className="w-10 h-10 text-purple-400 mb-4" />

          <h2 className="text-4xl font-black">
            98%
          </h2>

          <p className="text-slate-400 mt-2">
            AI Accuracy
          </p>
        </div>

        <div
          onClick={() => navigate('/network')}
          className="cursor-pointer bg-slate-900/60 border border-pink-500/20 rounded-3xl p-6 hover:scale-[1.03] transition-all"
        >
          <Wifi className="w-10 h-10 text-pink-400 mb-4" />

          <h2 className="text-4xl font-black">
            LIVE
          </h2>

          <p className="text-slate-400 mt-2">
            Network Sync
          </p>
        </div>

      </div>

      {/* MAP + AI */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div
          onClick={() => navigate('/live-map')}
          className="cursor-pointer bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 hover:border-cyan-400/40 transition-all"
        >

          <div className="flex items-center justify-between mb-6">

            <div className="flex items-center gap-3">
              <MapPinned className="text-cyan-400 w-8 h-8" />

              <h2 className="text-3xl font-bold">
                Live Traffic Map
              </h2>
            </div>

            <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
              LIVE
            </span>

          </div>

          <div className="h-[360px] rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 flex items-center justify-center">

            <div className="text-center">

              <Radar className="w-20 h-20 text-cyan-400 mx-auto mb-4" />

              <p className="text-2xl">
                AI Congestion Heatmap
              </p>

              <p className="text-slate-500 mt-3">
                Realtime GPS + Smart Routing
              </p>

            </div>

          </div>

        </div>

        <div
          onClick={() => navigate('/traffic-predictions')}
          className="cursor-pointer bg-slate-900/60 border border-green-500/20 rounded-3xl p-6 hover:border-green-400/40 transition-all"
        >

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-green-400 w-8 h-8" />

            <h2 className="text-3xl font-bold">
              AI Predictions
            </h2>

          </div>

          <div className="space-y-5">

            <div className="bg-slate-800/50 rounded-2xl p-5 border border-green-500/10">
              Peak traffic expected at 6:30 PM
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-5 border border-yellow-500/10">
              Ring Road congestion may rise by 22%
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-5 border border-cyan-500/10">
              AI rerouting recommended
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-5 border border-red-500/10">
              Accident probability increased
            </div>

          </div>

        </div>

      </div>

      {/* ZONES */}

      <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

        <div className="flex items-center gap-3 mb-6">

          <Navigation className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Traffic Zones
          </h2>

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {zones.map((zone, index) => (

            <div
              key={index}
              onClick={() => navigate('/traffic-zones')}
              className="cursor-pointer bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-400/40 transition-all"
            >

              <h2 className="text-2xl font-bold">
                {zone.area}
              </h2>

              <div className="mt-4 space-y-2 text-slate-300">

                <p>Vehicles: {zone.vehicles}</p>

                <p>Congestion: {zone.congestion}</p>

                <p>AI Signal: {zone.signal}</p>

                <p>Status: {zone.status}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* ALERTS */}

      <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">

        <div className="flex items-center gap-3 mb-6">

          <BellRing className="text-red-400" />

          <h2 className="text-3xl font-bold">
            Realtime Traffic Alerts
          </h2>

        </div>

        <div className="space-y-4">

          {incidents.map((item, index) => (

            <div
              key={index}
              onClick={() => navigate('/alerts')}
              className="cursor-pointer bg-slate-800/50 border border-slate-700 rounded-2xl p-5 hover:border-red-400/40 transition-all"
            >
              {item}
            </div>

          ))}

        </div>

      </div>

      {/* QUICK MODULES */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {quickModules.map((module, index) => {

          const Icon = module.icon

          return (
            <div
              key={index}
              onClick={() => navigate(module.route)}
              className="cursor-pointer bg-slate-900/60 border border-slate-700 rounded-3xl p-6 hover:border-cyan-400/40 hover:scale-[1.03] transition-all"
            >

              <Icon className="w-10 h-10 text-cyan-400 mb-4" />

              <h2 className="text-2xl font-bold">
                {module.title}
              </h2>

              <p className="text-slate-400 mt-3">
                {module.desc}
              </p>

            </div>
          )
        })}

      </div>

      {/* AI COMMAND CENTER */}

      <div
        onClick={() => navigate('/ai-command')}
        className="cursor-pointer bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-3xl p-10 hover:border-cyan-400/40 transition-all"
      >

        <div className="flex items-center gap-4">

          <Cpu className="w-14 h-14 text-cyan-400" />

          <div>

            <h2 className="text-4xl font-black">
              AI Command Center
            </h2>

            <p className="text-slate-400 mt-2 text-lg">
              Centralized neural traffic intelligence system
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}
