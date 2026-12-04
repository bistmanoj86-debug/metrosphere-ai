'use client'

import React, { useState } from 'react'

import {
  Settings,
  Bell,
  Shield,
  Brain,
  User,
  Lock,
  Moon,
  Cpu,
  Mic,
  Cloud,
  Database,
  Globe,
  Radio,
  Activity,
  Eye,
  Wifi,
  Smartphone,
  Layers3,
  ShieldAlert,
  Server,
  Fingerprint,
  ScanFace,
  Zap,
  Bot,
  HardDrive,
  Camera,
  Plane,
  Siren,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'

/* =========================
   DATA
========================= */

const settingsOptions = [
  {
    title: 'AI Automation',
    description: 'Enable intelligent automation across city systems',
    status: 'Enabled',
  },
  {
    title: 'Real-time Notifications',
    description: 'Receive instant smart city alerts & updates',
    status: 'Active',
  },
  {
    title: 'Dark Mode Interface',
    description: 'Futuristic MetroSphere dark theme enabled',
    status: 'Enabled',
  },
  {
    title: 'Security Monitoring',
    description: 'Advanced AI security protection active',
    status: 'Protected',
  },
]

const diagnosticsData = [
  { name: 'Mon', cpu: 32, ram: 45, gpu: 56 },
  { name: 'Tue', cpu: 40, ram: 52, gpu: 64 },
  { name: 'Wed', cpu: 55, ram: 63, gpu: 74 },
  { name: 'Thu', cpu: 70, ram: 68, gpu: 81 },
  { name: 'Fri', cpu: 82, ram: 79, gpu: 93 },
]

/* =========================
   MAIN
========================= */

export default function SettingsPage() {

  const [aiAggression, setAiAggression] = useState(72)

  const [predictionSensitivity, setPredictionSensitivity] = useState(88)

  const [darkMode, setDarkMode] = useState(true)

  return (

    <div
      className={`relative min-h-screen overflow-hidden p-6 space-y-6 transition-all duration-500 ${
        darkMode
          ? 'bg-black text-white'
          : 'bg-slate-100 text-black'
      }`}
    >

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_40%)] pointer-events-none" />

      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">

        <div>

          <h1 className="text-5xl font-black text-cyan-400 tracking-wide">
            System Settings
          </h1>

          <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'} mt-2 text-lg`}>
            MetroSphere AI preferences, security & intelligent configuration
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl backdrop-blur-xl">

          <Cpu className="w-5 h-5 text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Smart Configuration Active
          </span>

        </div>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          darkMode={darkMode}
          icon={<Brain className="text-cyan-400 w-10 h-10" />}
          title="AI"
          subtitle="Automation Enabled"
          border="border-cyan-500/20"
        />

        <StatCard
          darkMode={darkMode}
          icon={<Bell className="text-green-400 w-10 h-10" />}
          title="24/7"
          subtitle="Notifications Active"
          border="border-green-500/20"
        />

        <StatCard
          darkMode={darkMode}
          icon={<Shield className="text-yellow-400 w-10 h-10" />}
          title="Secure"
          subtitle="Security Protection"
          border="border-yellow-500/20"
        />

        <button
  type="button"
  onClick={() => setDarkMode((prev) => !prev)}
  className="text-left w-full"
>

  <StatCard
    darkMode={darkMode}
    icon={<Moon className="text-purple-400 w-10 h-10" />}
    title="Dark UI"
    subtitle={
      darkMode
        ? 'Theme Activated'
        : 'Light Theme Activated'
    }
    border="border-purple-500/20"
  />

</button>

      </div>

      {/* SMART PREFS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* PREFS */}

        <div className={`${
          darkMode
            ? 'bg-slate-900/60 border-cyan-500/20'
            : 'bg-white border-slate-300'
        } border rounded-3xl p-6`}>

          <div className="flex items-center gap-3 mb-6">

            <Settings className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Smart Preferences
            </h2>

          </div>

          <div className="space-y-4">

            {settingsOptions.map((setting, index) => (

              <div
                key={index}
                className={`${
                  darkMode
                    ? 'bg-slate-800/50 border-slate-700'
                    : 'bg-slate-100 border-slate-300'
                } border rounded-2xl p-5`}
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-semibold text-lg">
                    {setting.title}
                  </h3>

                  <span className="text-green-400 text-sm">
                    {setting.status}
                  </span>

                </div>

                <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'} text-sm mt-2`}>
                  {setting.description}
                </p>

              </div>

            ))}

            {/* DARK MODE TOGGLE */}

           <button
  type="button"
  onClick={() => setDarkMode((prev) => !prev)}
  className={`${
    darkMode
      ? 'bg-slate-800/50 border-slate-700'
      : 'bg-slate-100 border-slate-300'
  } border rounded-2xl p-5 flex items-center justify-between cursor-pointer transition-all`}
>

  <div>

    <h3 className="font-semibold">
      Toggle Dark Mode
    </h3>

    <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'} text-sm mt-1`}>
      Switch between dark & light MetroSphere theme
    </p>

  </div>

  <div
    className={`w-14 h-7 rounded-full relative transition-all ${
      darkMode
        ? 'bg-cyan-500'
        : 'bg-slate-500'
    }`}
  >

    <div
      className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${
        darkMode
          ? 'right-1'
          : 'left-1'
      }`}
    />

  </div>

</button>

          </div>

        </div>

        {/* USER CONFIG */}

        <div className={`${
          darkMode
            ? 'bg-slate-900/60 border-cyan-500/20'
            : 'bg-white border-slate-300'
        } border rounded-3xl p-6`}>

          <div className="flex items-center gap-3 mb-6">

            <User className="text-green-400" />

            <h2 className="text-2xl font-bold">
              User Configuration
            </h2>

          </div>

          <div className="space-y-4">

            <ConfigCard
              darkMode={darkMode}
              icon={<Lock className="text-yellow-400" />}
              title="Multi-Factor Authentication"
              desc="Advanced authentication security enabled."
            />

            <ConfigCard
              darkMode={darkMode}
              icon={<Bell className="text-cyan-400" />}
              title="Smart Alerts"
              desc="Real-time intelligent system notifications configured."
            />

            <ConfigCard
              darkMode={darkMode}
              icon={<Shield className="text-green-400" />}
              title="AI Threat Protection"
              desc="Autonomous AI monitoring safeguarding platform operations."
            />

          </div>

        </div>

      </div>

      {/* ADVANCED AI */}

      <div className={`${
        darkMode
          ? 'bg-slate-900/60 border-cyan-500/20'
          : 'bg-white border-slate-300'
      } border rounded-3xl p-6`}>

        <div className="flex items-center gap-3 mb-8">

          <Brain className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Advanced AI Settings
          </h2>

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          <SliderCard
            darkMode={darkMode}
            title="AI Aggressiveness"
            value={aiAggression}
            setValue={setAiAggression}
          />

          <SliderCard
            darkMode={darkMode}
            title="Prediction Sensitivity"
            value={predictionSensitivity}
            setValue={setPredictionSensitivity}
          />

        </div>

      </div>

      {/* DIAGNOSTICS */}

      <div className={`${
        darkMode
          ? 'bg-slate-900/60 border-cyan-500/20'
          : 'bg-white border-slate-300'
      } border rounded-3xl p-6`}>

        <div className="flex items-center gap-3 mb-6">

          <Activity className="text-cyan-400" />

          <h2 className="text-2xl font-bold">
            Real-Time System Diagnostics
          </h2>

        </div>

        <div className="h-[320px]">

          <ResponsiveContainer width="100%" height="100%">

            <AreaChart data={diagnosticsData}>

              <XAxis
                dataKey="name"
                stroke="#94a3b8"
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="cpu"
                stroke="#06b6d4"
                fill="#06b6d4"
              />

              <Area
                type="monotone"
                dataKey="ram"
                stroke="#22c55e"
                fill="#22c55e"
              />

              <Area
                type="monotone"
                dataKey="gpu"
                stroke="#facc15"
                fill="#facc15"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* DEVICE */}

      <div className={`${
        darkMode
          ? 'bg-slate-900/60 border-cyan-500/20'
          : 'bg-white border-slate-300'
      } border rounded-3xl p-6`}>

        <div className="flex items-center gap-3 mb-6">

          <Smartphone className="text-cyan-400" />

          <h2 className="text-2xl font-bold">
            Smart Device Integration
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <MiniCard
            darkMode={darkMode}
            icon={<Wifi className="text-green-400" />}
            title="IoT Devices"
            value="328"
          />

          <MiniCard
            darkMode={darkMode}
            icon={<Camera className="text-yellow-400" />}
            title="Smart Cameras"
            value="84"
          />

          <MiniCard
            darkMode={darkMode}
            icon={<Plane className="text-cyan-400" />}
            title="Drone Sync"
            value="ACTIVE"
          />

          <MiniCard
            darkMode={darkMode}
            icon={<Radio className="text-purple-400" />}
            title="Sensor Pairing"
            value="CONNECTED"
          />

        </div>

      </div>

      {/* EMERGENCY */}

      <div className="bg-red-500/10 border border-red-500/30 rounded-3xl p-6 relative overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,0,0,0.1),transparent_70%)]" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>

            <div className="flex items-center gap-3">

              <Siren className="text-red-400 animate-pulse" />

              <h2 className="text-3xl font-black text-red-400">
                Emergency Settings
              </h2>

            </div>

            <p className={`${darkMode ? 'text-slate-300' : 'text-slate-700'} mt-3`}>
              Lockdown mode, recovery mode & disaster controls.
            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="bg-red-500/20 border border-red-500/40 px-6 py-3 rounded-2xl text-red-400 font-bold hover:scale-105 transition-all">
              LOCKDOWN
            </button>

            <button className="bg-yellow-500/20 border border-yellow-500/40 px-6 py-3 rounded-2xl text-yellow-400 font-bold hover:scale-105 transition-all">
              RECOVERY MODE
            </button>

            <button className="bg-cyan-500/20 border border-cyan-500/40 px-6 py-3 rounded-2xl text-cyan-400 font-bold hover:scale-105 transition-all">
              KILL SWITCH
            </button>

          </div>

        </div>

      </div>

    </div>

  )
}

/* =========================
   COMPONENTS
========================= */

function StatCard({
  icon,
  title,
  subtitle,
  border,
  darkMode,
}: any) {

  return (

    <div
      className={`${
        darkMode
          ? 'bg-slate-900/60'
          : 'bg-white'
      } border ${border} rounded-3xl p-6`}
    >

      {icon}

      <h2 className="text-3xl font-black mt-5">
        {title}
      </h2>

      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'} mt-2`}>
        {subtitle}
      </p>

    </div>

  )
}

function ConfigCard({
  icon,
  title,
  desc,
  darkMode,
}: any) {

  return (

    <div
      className={`${
        darkMode
          ? 'bg-slate-800/50 border-slate-700'
          : 'bg-slate-100 border-slate-300'
      } border rounded-2xl p-5`}
    >

      <div className="flex items-center gap-3 mb-2">

        {icon}

        <h3 className="font-semibold">
          {title}
        </h3>

      </div>

      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'} text-sm`}>
        {desc}
      </p>

    </div>

  )
}

function SliderCard({
  title,
  value,
  setValue,
  darkMode,
}: any) {

  return (

    <div
      className={`${
        darkMode
          ? 'bg-slate-800/50 border-slate-700'
          : 'bg-slate-100 border-slate-300'
      } border rounded-2xl p-5`}
    >

      <div className="flex justify-between items-center mb-4">

        <h3 className="font-semibold">
          {title}
        </h3>

        <span className="text-cyan-400 font-bold">
          {value}%
        </span>

      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full"
      />

    </div>

  )
}

function MiniCard({
  icon,
  title,
  value,
  darkMode,
}: any) {

  return (

    <div
      className={`${
        darkMode
          ? 'bg-slate-800/50 border-slate-700'
          : 'bg-slate-100 border-slate-300'
      } border rounded-2xl p-5`}
    >

      <div className="flex items-center justify-between">

        {icon}

        <span className="font-bold">
          {value}
        </span>

      </div>

      <p className={`${darkMode ? 'text-slate-400' : 'text-slate-700'} mt-4 text-sm`}>
        {title}
      </p>

    </div>

  )
}