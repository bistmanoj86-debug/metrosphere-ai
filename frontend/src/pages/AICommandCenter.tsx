import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Brain,
  AlertTriangle,
  Activity,
  Shield,
  Cpu,
  Radio,
  Siren,
  Zap,
  Radar,
  Globe,
  Waves,
  ShieldAlert,
  TrendingUp,
  Bot,
  Sparkles,
  CloudRain,
  BellRing,
  Map,
  GaugeCircle,
  Car,
  Camera,
  Building2,
  ShieldCheck,
  Plane,
  Lightbulb,
} from 'lucide-react'

const alerts = [
  {
    title: 'Traffic Congestion Detected',
    level: 'High',
    area: 'MG Road Junction',
  },
  {
    title: 'Air Pollution Rising',
    level: 'Medium',
    area: 'Industrial Zone',
  },
  {
    title: 'Water Leakage Alert',
    level: 'Critical',
    area: 'Sector 12',
  },
]

const predictions = [
  'Traffic likely to increase by 18% in next 2 hours',
  'AQI expected to improve after rainfall',
  'Smart grid load balancing recommended',
  'Emergency response optimized by AI',
]

export default function AICommandCenter() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 space-y-6 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full pointer-events-none"></div>

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        <div>
          <p className="uppercase tracking-[0.4em] text-cyan-400 text-sm">
            MetroSphere AI
          </p>

          <h1 className="text-5xl font-black mt-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Command Center
          </h1>

          <p className="text-slate-400 mt-4 max-w-2xl">
            Enterprise AI-powered smart city operating system with realtime prediction,
            surveillance, automation and neural intelligence.
          </p>
        </div>

        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-green-500/20 bg-green-500/10 backdrop-blur-xl">

          <div className="relative">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>

          <Radio className="text-green-400" />

          <span className="text-green-300 font-semibold">
            AI Systems Online
          </span>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div
          onClick={() => navigate('/analytics')}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all duration-300"
        >
          <Brain className="w-12 h-12 text-cyan-400 mb-4" />

          <h2 className="text-5xl font-black">
            98.2%
          </h2>

          <p className="text-cyan-300 mt-3">
            AI Accuracy
          </p>
        </div>

        <div
          onClick={() => navigate('/emergency')}
          className="cursor-pointer rounded-3xl border border-red-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all duration-300"
        >
          <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />

          <h2 className="text-5xl font-black">
            12
          </h2>

          <p className="text-red-300 mt-3">
            Active Alerts
          </p>
        </div>

        <div
          onClick={() => navigate('/admin')}
          className="cursor-pointer rounded-3xl border border-green-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all duration-300"
        >
          <Shield className="w-12 h-12 text-green-400 mb-4" />

          <h2 className="text-5xl font-black">
            SECURE
          </h2>

          <p className="text-green-300 mt-3">
            System Status
          </p>
        </div>

        <div
          onClick={() => navigate('/analytics')}
          className="cursor-pointer rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all duration-300"
        >
          <Cpu className="w-12 h-12 text-yellow-400 mb-4" />

          <h2 className="text-5xl font-black">
            84%
          </h2>

          <p className="text-yellow-300 mt-3">
            AI Processing Load
          </p>
        </div>

      </div>

      {/* ALERTS + THREATS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6">

          <div className="flex items-center gap-3 mb-6">
            <Siren className="text-red-400" />
            <h2 className="text-2xl font-bold">
              Live AI Alerts
            </h2>
          </div>

          <div className="space-y-4">

            {alerts.map((alert, index) => (
              <div
                key={index}
                onClick={() => navigate('/emergency')}
                className="cursor-pointer rounded-2xl border border-slate-700 bg-slate-900/50 p-5 hover:border-cyan-500/30 transition-all"
              >

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="font-bold text-lg">
                      {alert.title}
                    </h3>

                    <p className="text-slate-400 mt-2">
                      {alert.area}
                    </p>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm">
                    {alert.level}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* THREAT */}
        <div
          onClick={() => navigate('/security')}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.02] transition-all"
        >

          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="text-yellow-400" />
            <h2 className="text-2xl font-bold">
              Threat Detection
            </h2>
          </div>

          <div className="space-y-5">

            <div>
              <div className="flex justify-between mb-2">
                <span>Cyber Risk</span>
                <span>24%</span>
              </div>

              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-[24%] bg-yellow-400 rounded-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Infrastructure Stress</span>
                <span>61%</span>
              </div>

              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-[61%] bg-cyan-400 rounded-full"></div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* QUICK MODULES */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div
          onClick={() => navigate('/traffic')}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <Car className="text-cyan-400 w-10 h-10 mb-4" />
          <h2 className="text-xl font-bold">
            Traffic
          </h2>
        </div>

        <div
          onClick={() => navigate('/cctv')}
          className="cursor-pointer rounded-3xl border border-purple-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <Camera className="text-purple-400 w-10 h-10 mb-4" />
          <h2 className="text-xl font-bold">
            CCTV
          </h2>
        </div>

        <div
          onClick={() => navigate('/digital-twin')}
          className="cursor-pointer rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <Building2 className="text-blue-400 w-10 h-10 mb-4" />
          <h2 className="text-xl font-bold">
            Digital Twin
          </h2>
        </div>

        <div
          onClick={() => navigate('/admin')}
          className="cursor-pointer rounded-3xl border border-green-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <ShieldCheck className="text-green-400 w-10 h-10 mb-4" />
          <h2 className="text-xl font-bold">
            Admin
          </h2>
        </div>

      </div>

      {/* PREDICTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6">

          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-yellow-400" />
            <h2 className="text-2xl font-bold">
              AI Predictions
            </h2>
          </div>

          <div className="space-y-4">

            {predictions.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate('/analytics')}
                className="cursor-pointer bg-slate-900/50 border border-slate-700 rounded-2xl p-5 hover:border-cyan-400/40 transition-all"
              >
                <p className="text-slate-300">
                  {item}
                </p>
              </div>
            ))}

          </div>

        </div>

        {/* QUICK ACCESS */}
        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6">

          <div className="flex items-center gap-3 mb-6">
            <Bot className="text-cyan-400" />
            <h2 className="text-2xl font-bold">
              AI Quick Access
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <button
              onClick={() => navigate('/traffic')}
              className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5 hover:bg-cyan-500/20 transition-all"
            >
              Traffic
            </button>

            <button
              onClick={() => navigate('/pollution')}
              className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 hover:bg-blue-500/20 transition-all"
            >
              AQI
            </button>

            <button
              onClick={() => navigate('/cctv')}
              className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5 hover:bg-purple-500/20 transition-all"
            >
              CCTV
            </button>

            <button
              onClick={() => navigate('/emergency')}
              className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 hover:bg-red-500/20 transition-all"
            >
              Emergency
            </button>

          </div>

        </div>

      </div>

      {/* FEATURE CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div
          onClick={() => navigate('/cctv')}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <Radar className="text-cyan-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Realtime Surveillance
          </h2>

          <p className="text-slate-400 mt-4">
            AI continuously monitors CCTV feeds, traffic flow and anomalies.
          </p>
        </div>

        <div
          onClick={() => navigate('/analytics')}
          className="cursor-pointer rounded-3xl border border-green-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <TrendingUp className="text-green-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Predictive Analytics
          </h2>

          <p className="text-slate-400 mt-4">
            AI forecasts future city conditions using realtime neural models.
          </p>
        </div>

        <div
          onClick={() => navigate('/digital-twin')}
          className="cursor-pointer rounded-3xl border border-blue-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <Globe className="text-blue-400 w-10 h-10 mb-4" />

          <h2 className="text-2xl font-bold">
            Digital Twin
          </h2>

          <p className="text-slate-400 mt-4">
            Interactive AI-powered digital city visualization system.
          </p>
        </div>

      </div>

      {/* ACTIVITY FEED */}
      <div
        onClick={() => navigate('/analytics')}
        className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6 hover:border-cyan-400/40 transition-all"
      >

        <div className="flex items-center gap-3 mb-6">
          <Activity className="text-cyan-400" />

          <h2 className="text-2xl font-bold">
            AI Activity Feed
          </h2>
        </div>

        <div className="space-y-4 text-slate-300">

          <div className="flex items-center gap-3">
            <Sparkles className="text-cyan-400 w-5 h-5" />
            <p>AI rerouted traffic in downtown sector</p>
          </div>

          <div className="flex items-center gap-3">
            <Sparkles className="text-cyan-400 w-5 h-5" />
            <p>Smart surveillance detected suspicious movement</p>
          </div>

          <div className="flex items-center gap-3">
            <Sparkles className="text-cyan-400 w-5 h-5" />
            <p>Realtime AQI forecast updated successfully</p>
          </div>

        </div>

      </div>

      {/* ADVANCED */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* VOICE */}
        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6">

          <div className="flex items-center gap-3 mb-6">
            <Bot className="text-cyan-400 w-8 h-8" />
            <h2 className="text-2xl font-bold">
              AI Voice Assistant
            </h2>
          </div>

          <div className="bg-slate-900/50 border border-cyan-500/20 rounded-2xl p-4 mb-4">
            <p className="text-cyan-300">
              “How can I assist you today?”
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">

            <button
              onClick={() => navigate('/traffic')}
              className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl py-3 hover:bg-cyan-500/20 transition-all"
            >
              Traffic
            </button>

            <button
              onClick={() => navigate('/pollution')}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl py-3 hover:bg-blue-500/20 transition-all"
            >
              AQI
            </button>

            <button
              onClick={() => navigate('/cctv')}
              className="bg-purple-500/10 border border-purple-500/20 rounded-xl py-3 hover:bg-purple-500/20 transition-all"
            >
              CCTV
            </button>

            <button
              onClick={() => navigate('/emergency')}
              className="bg-red-500/10 border border-red-500/20 rounded-xl py-3 hover:bg-red-500/20 transition-all"
            >
              Emergency
            </button>

          </div>

        </div>

        {/* CONSOLE */}
        <div
          onClick={() => navigate('/analytics')}
          className="cursor-pointer rounded-3xl border border-green-500/20 bg-black/40 backdrop-blur-xl p-6 font-mono hover:border-green-400/40 transition-all"
        >

          <div className="flex items-center gap-3 mb-6">
            <Cpu className="text-green-400 w-7 h-7" />
            <h2 className="text-2xl font-bold text-green-400">
              AI Processing Console
            </h2>
          </div>

          <div className="space-y-3 text-green-400 text-sm">

            <p>[AI] Traffic model updated successfully...</p>
            <p>[AI] AQI forecast generated...</p>
            <p>[AI] Neural network synced...</p>
            <p>[AI] CCTV analytics active...</p>

          </div>

        </div>

        {/* CONFIDENCE */}
        <div
          onClick={() => navigate('/analytics')}
          className="cursor-pointer rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-xl p-6 hover:border-yellow-400/40 transition-all"
        >

          <div className="flex items-center gap-3 mb-6">
            <GaugeCircle className="text-yellow-400 w-8 h-8" />
            <h2 className="text-2xl font-bold">
              AI Confidence Meter
            </h2>
          </div>

          <div className="flex items-center justify-center mt-8">

            <div className="relative w-44 h-44">

              <div className="absolute inset-0 rounded-full border-[12px] border-slate-800"></div>

              <div className="absolute inset-0 rounded-full border-[12px] border-cyan-400 border-t-transparent animate-spin"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center">

                <h2 className="text-5xl font-black text-cyan-400">
                  98%
                </h2>

                <p className="text-slate-400 mt-2 text-center">
                  Prediction Accuracy
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* EXTRA FEATURES */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        <div
          onClick={() => navigate('/weather')}
          className="cursor-pointer rounded-3xl border border-blue-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <CloudRain className="text-blue-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Weather AI
          </h2>

          <p className="text-slate-400 mt-3">
            Rain probability: 62%
          </p>
        </div>

        <div
          onClick={() => navigate('/notifications')}
          className="cursor-pointer rounded-3xl border border-red-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <BellRing className="text-red-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Live Notifications
          </h2>

          <p className="text-slate-400 mt-3">
            5 new city alerts
          </p>
        </div>

        <div
          onClick={() => navigate('/heatmap')}
          className="cursor-pointer rounded-3xl border border-green-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <Map className="text-green-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Smart Heatmap
          </h2>

          <p className="text-slate-400 mt-3">
            Downtown congestion high
          </p>
        </div>

        <div
          onClick={() => navigate('/drone-network')}
          className="cursor-pointer rounded-3xl border border-yellow-500/20 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all"
        >
          <Plane className="text-yellow-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Drone Network
          </h2>

          <p className="text-slate-400 mt-3">
            14 drones active
          </p>
        </div>

      </div>

      {/* FINAL MODULES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div
          onClick={() => navigate('/energy')}
          className="cursor-pointer rounded-3xl border border-yellow-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <Lightbulb className="text-yellow-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Smart Energy
          </h2>

          <p className="text-slate-400 mt-3">
            AI optimized power distribution
          </p>
        </div>

        <div
          onClick={() => navigate('/pollution')}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <CloudRain className="text-cyan-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Pollution AI
          </h2>

          <p className="text-slate-400 mt-3">
            AQI realtime prediction system
          </p>
        </div>

        <div
          onClick={() => navigate('/water')}
          className="cursor-pointer rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl hover:scale-[1.03] transition-all"
        >
          <Waves className="text-blue-400 w-10 h-10 mb-4" />

          <h2 className="text-xl font-bold">
            Water Intelligence
          </h2>

          <p className="text-slate-400 mt-3">
            Smart water monitoring & leakage AI
          </p>
        </div>

      </div>

    </div>
  )
}
