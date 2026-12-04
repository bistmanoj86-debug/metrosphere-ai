'use client'

import { motion } from 'framer-motion'

import {
  ShieldAlert,
  Brain,
  Activity,
  Radar,
  TrendingUp,
  AlertTriangle,
  Cpu,
  Eye,
  Siren,
  Gauge,
  Database,
  ScanLine,
} from 'lucide-react'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts'

/* =========================================
   DATA
========================================= */

const riskData = [
  { name: 'Mon', risk: 32 },
  { name: 'Tue', risk: 45 },
  { name: 'Wed', risk: 67 },
  { name: 'Thu', risk: 54 },
  { name: 'Fri', risk: 81 },
  { name: 'Sat', risk: 72 },
]

const threatData = [
  { name: 'Cyber', value: 38 },
  { name: 'Traffic', value: 22 },
  { name: 'Power', value: 18 },
  { name: 'Security', value: 22 },
]

const aiPredictions = [
  {
    title: 'Traffic Risk',
    value: '82%',
    status: 'HIGH',
  },
  {
    title: 'Cyber Threat',
    value: '64%',
    status: 'MEDIUM',
  },
  {
    title: 'Emergency Probability',
    value: '27%',
    status: 'LOW',
  },
]

const COLORS = [
  '#06b6d4',
  '#8b5cf6',
  '#22c55e',
  '#f43f5e',
]

/* =========================================
   MAIN COMPONENT
========================================= */

export default function AIRiskScore() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white p-6">

      {/* BACKGROUND */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />

        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[140px] rounded-full" />

        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:45px_45px]" />

      </div>

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">

        <div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
          >
            AI Risk Intelligence Center
          </motion.h1>

          <p className="text-slate-400 mt-3 text-lg">
            Neural Risk Detection & Smart City Threat Analysis
          </p>

        </div>

        <div className="flex items-center gap-4">

          <div className="px-5 py-3 rounded-2xl border border-red-500/20 bg-red-500/10 flex items-center gap-3 shadow-[0_0_30px_rgba(239,68,68,0.15)]">

            <Siren className="w-5 h-5 text-red-400 animate-pulse" />

            <span className="text-red-400 font-semibold">
              High Risk Activity
            </span>

          </div>

        </div>

      </div>

      {/* TOP STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <StatCard
          icon={<ShieldAlert className="w-10 h-10 text-red-400" />}
          title="Threat Score"
          value="81%"
          color="border-red-500/20"
        />

        <StatCard
          icon={<Brain className="w-10 h-10 text-cyan-400" />}
          title="AI Accuracy"
          value="97.2%"
          color="border-cyan-500/20"
        />

        <StatCard
          icon={<Cpu className="w-10 h-10 text-purple-400" />}
          title="Neural Load"
          value="72%"
          color="border-purple-500/20"
        />

        <StatCard
          icon={<Radar className="w-10 h-10 text-green-400" />}
          title="Sensors Active"
          value="1,284"
          color="border-green-500/20"
        />

      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        {/* RISK GRAPH */}

        <GlassPanel border="border-cyan-500/20">

          <PanelHeader
            icon={<Activity className="text-cyan-400" />}
            title="AI Risk Prediction"
          />

          <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={riskData}>

                <defs>

                  <linearGradient
                    id="riskGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="5%"
                      stopColor="#06b6d4"
                      stopOpacity={0.5}
                    />

                    <stop
                      offset="95%"
                      stopColor="#06b6d4"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                />

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="risk"
                  stroke="#06b6d4"
                  fill="url(#riskGradient)"
                  strokeWidth={3}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </GlassPanel>

        {/* THREAT PIE */}

        <GlassPanel border="border-purple-500/20">

          <PanelHeader
            icon={<Eye className="text-purple-400" />}
            title="Threat Distribution"
          />

          <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={threatData}
                  dataKey="value"
                  outerRadius={110}
                  innerRadius={60}
                >

                  {threatData.map((_, index) => (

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

        </GlassPanel>

      </div>

      {/* AI PREDICTIONS */}

      <GlassPanel border="border-cyan-500/20">

        <PanelHeader
          icon={<TrendingUp className="text-cyan-400" />}
          title="AI Predictive Intelligence"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {aiPredictions.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
            >

              <div className="flex items-center justify-between">

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <AlertTriangle className="text-yellow-400" />

              </div>

              <h2 className="text-5xl font-black mt-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {item.value}
              </h2>

              <div className="mt-5 inline-flex px-4 py-2 rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 text-sm font-semibold">
                {item.status}
              </div>

            </motion.div>

          ))}

        </div>

      </GlassPanel>

      {/* NEURAL ANALYTICS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        {/* BAR CHART */}

        <GlassPanel border="border-green-500/20">

          <PanelHeader
            icon={<Database className="text-green-400" />}
            title="Deep Learning Analysis"
          />

          <div className="h-[320px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={riskData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                />

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <YAxis stroke="#94a3b8" />

                <Tooltip />

                <Bar
                  dataKey="risk"
                  fill="#22c55e"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </GlassPanel>

        {/* AI CORE */}

        <GlassPanel border="border-red-500/20">

          <PanelHeader
            icon={<ScanLine className="text-red-400" />}
            title="Neural Threat Core"
          />

          <div className="space-y-5">

            <ThreatRow
              label="AI Surveillance"
              value="ACTIVE"
              color="text-green-400"
            />

            <ThreatRow
              label="Autonomous Detection"
              value="RUNNING"
              color="text-cyan-400"
            />

            <ThreatRow
              label="Emergency Prediction"
              value="SCANNING"
              color="text-yellow-400"
            />

            <ThreatRow
              label="Cyber Defense"
              value="PROTECTED"
              color="text-purple-400"
            />

            <ThreatRow
              label="Threat Level"
              value="HIGH"
              color="text-red-400"
            />

          </div>

        </GlassPanel>

      </div>

    </div>
  )
}

/* =========================================
   COMPONENTS
========================================= */

function GlassPanel({
  children,
  border,
}: any) {
  return (
    <div
      className={`rounded-3xl border ${border} bg-white/[0.04] backdrop-blur-xl p-6 shadow-[0_0_35px_rgba(255,255,255,0.03)]`}
    >
      {children}
    </div>
  )
}

function PanelHeader({
  icon,
  title,
}: any) {
  return (
    <div className="flex items-center gap-3 mb-6">

      {icon}

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

    </div>
  )
}

function StatCard({
  icon,
  title,
  value,
  color,
}: any) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
      }}
      className={`rounded-3xl border ${color} bg-white/[0.04] backdrop-blur-xl p-6`}
    >

      {icon}

      <h2 className="text-5xl font-black mt-5">
        {value}
      </h2>

      <p className="text-slate-400 mt-3">
        {title}
      </p>

      <div className="flex items-center gap-2 mt-4 text-green-400 text-sm">

        <Gauge className="w-4 h-4" />

        Live Monitoring

      </div>

    </motion.div>
  )
}

function ThreatRow({
  label,
  value,
  color,
}: any) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5">

      <span className="text-slate-300">
        {label}
      </span>

      <span className={`font-bold ${color}`}>
        {value}
      </span>

    </div>
  )
}
