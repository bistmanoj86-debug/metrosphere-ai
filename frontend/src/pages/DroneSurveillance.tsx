'use client'

import React, { useEffect, useRef, useState } from 'react'

import {
  Plane,
  Radar,
  Activity,
  Radio,
  AlertTriangle,
  Cpu,
  Camera,
  MapPinned,
  ShieldAlert,
  Mic,
  CloudRain,
  Wind,
  Thermometer,
  BatteryCharging,
  Signal,
  Siren,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

const analyticsData = [
  { name: 'Mon', drones: 12 },
  { name: 'Tue', drones: 18 },
  { name: 'Wed', drones: 21 },
  { name: 'Thu', drones: 27 },
  { name: 'Fri', drones: 19 },
]

const threatData = [
  { name: 'A', threats: 4 },
  { name: 'B', threats: 8 },
  { name: 'C', threats: 6 },
  { name: 'D', threats: 12 },
]

const drones = [
  {
    id: 'Drone-X21',
    lat: 12.9716,
    lng: 77.5946,
    status: 'Active Patrol',
  },
  {
    id: 'SkyGuard-A7',
    lat: 12.975,
    lng: 77.6,
    status: 'Thermal Scan',
  },
]

export default function MetroSphereAI() {

  const [voiceStatus, setVoiceStatus] = useState(
    'AI Voice Standby'
  )

  useEffect(() => {

    const interval = setInterval(() => {
      setVoiceStatus('Listening For Commands...')
    }, 4000)

    return () => clearInterval(interval)

  }, [])

  return (

    <div className="min-h-screen bg-black text-white p-6 space-y-6 overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_50%)] pointer-events-none" />

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">

        <div>

          <h1 className="text-5xl font-black text-cyan-400 tracking-wide">
            Drone Surveillance System
          </h1>

          <p className="text-slate-400 mt-2 text-lg">
            Autonomous Drone Intelligence & Smart Surveillance
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.15)]">

          <Radio className="w-5 h-5 text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Drone Fleet Active
          </span>

        </div>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 relative z-10">

        <StatCard
          icon={<Plane className="text-cyan-400 w-10 h-10" />}
          title="24"
          subtitle="Active Drones"
          border="border-cyan-500/20"
        />

        <StatCard
          icon={<AlertTriangle className="text-red-400 w-10 h-10" />}
          title="6"
          subtitle="Threat Detections"
          border="border-red-500/20"
        />

        <StatCard
          icon={<Radar className="text-green-400 w-10 h-10" />}
          title="98.6%"
          subtitle="Tracking Accuracy"
          border="border-green-500/20"
        />

        <StatCard
          icon={<Cpu className="text-yellow-400 w-10 h-10" />}
          title="81%"
          subtitle="AI Drone Load"
          border="border-yellow-500/20"
        />

      </div>

      {/* MAP + CAMERAS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">

        {/* MAP */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl overflow-hidden">

          <div className="flex items-center gap-3 mb-6">

            <MapPinned className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Live Drone Map Tracking
            </h2>

          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-700 h-[620px]">

            <MapContainer
              center={[12.9716, 77.5946]}
              zoom={13}
              scrollWheelZoom={true}
              className="h-full w-full z-0"
            >

              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {drones.map((drone, index) => (

                <Marker
                  key={index}
                  position={[drone.lat, drone.lng]}
                >

                  <Popup>
                    {drone.id}
                    <br />
                    {drone.status}
                  </Popup>

                </Marker>

              ))}

              <Circle
                center={[12.978, 77.61]}
                radius={500}
                pathOptions={{
                  color: 'red',
                  fillColor: 'red',
                  fillOpacity: 0.25,
                }}
              />

            </MapContainer>

          </div>

        </div>

        {/* 4 REAL CAMERAS */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl">

          <div className="flex items-center gap-3 mb-6">

            <Camera className="text-yellow-400" />

            <h2 className="text-2xl font-bold">
              Live Surveillance Camera Grid
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <RealCameraFeed
              title="Drone Camera Alpha"
              mode="THERMAL MODE"
            />

            <RealCameraFeed
              title="Drone Camera Beta"
              mode="NIGHT VISION"
            />

            <RealCameraFeed
              title="Drone Camera Gamma"
              mode="AI TRACKING"
            />

            <RealCameraFeed
              title="Drone Camera Delta"
              mode="SURVEILLANCE MODE"
            />

          </div>

        </div>

      </div>

      {/* THREATS */}

      <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6 relative z-10">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">

            <ShieldAlert className="text-red-400 animate-pulse" />

            <h2 className="text-2xl font-bold">
              AI Threat Detection
            </h2>

          </div>

          <Siren className="text-red-500 animate-spin" />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <ThreatCard
            title="Human Detection"
            desc="Suspicious movement detected"
            level="HIGH"
          />

          <ThreatCard
            title="Weapon Detection"
            desc="Possible firearm identified"
            level="CRITICAL"
          />

          <ThreatCard
            title="Fire & Smoke"
            desc="Thermal anomaly detected"
            level="MEDIUM"
          />

        </div>

      </div>

      {/* ANALYTICS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-green-400" />

            <h2 className="text-2xl font-bold">
              Drone Analytics
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={analyticsData}>

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="drones"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <AlertTriangle className="text-red-400" />

            <h2 className="text-2xl font-bold">
              Threat Trends
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={threatData}>

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Bar
                  dataKey="threats"
                  fill="#ef4444"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* WEATHER + HEALTH */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <CloudRain className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Weather & Wind System
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <WeatherCard
              icon={<Wind className="text-cyan-400" />}
              title="Wind Speed"
              value="14 km/h"
            />

            <WeatherCard
              icon={<CloudRain className="text-blue-400" />}
              title="Rain Alert"
              value="Moderate"
            />

            <WeatherCard
              icon={<Thermometer className="text-orange-400" />}
              title="Temperature"
              value="29°C"
            />

            <WeatherCard
              icon={<AlertTriangle className="text-red-400" />}
              title="Flight Risk"
              value="Low"
            />

          </div>

        </div>

        <div className="bg-slate-900/60 border border-green-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <BatteryCharging className="text-green-400" />

            <h2 className="text-2xl font-bold">
              Drone Health Monitoring
            </h2>

          </div>

          <div className="space-y-4">

            <HealthCard
              drone="Drone-X21"
              battery="92%"
            />

            <HealthCard
              drone="SkyGuard-A7"
              battery="81%"
            />

            <HealthCard
              drone="AeroWatch-9"
              battery="74%"
            />

          </div>

        </div>

      </div>

      {/* VOICE AI */}

      <div className="bg-slate-900/60 border border-purple-500/20 rounded-3xl p-6 relative z-10">

        <div className="flex items-center gap-3 mb-6">

          <Mic className="text-purple-400 animate-pulse" />

          <h2 className="text-2xl font-bold">
            Voice AI Control
          </h2>

        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">

          <p className="text-purple-300 text-xl font-semibold">
            {voiceStatus}
          </p>

          <div className="mt-6 space-y-2 text-slate-300">

            <p>• Launch Drone</p>
            <p>• Activate Patrol</p>
            <p>• Emergency Scan</p>

          </div>

        </div>

      </div>

    </div>
  )
}

/* CAMERA */

function RealCameraFeed({
  title,
  mode,
}: any) {

  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {

    let activeStream: MediaStream | null = null

    const startCamera = async () => {

      try {

        if (!navigator.mediaDevices?.getUserMedia) {
          return
        }

        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          })

        activeStream = stream

        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }

      } catch {
        if (videoRef.current) {
          videoRef.current.srcObject = null
        }
      }

    }

    startCamera()

    return () => {
      activeStream?.getTracks().forEach((track) => track.stop())
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }

  }, [])

  return (

    <div className="relative rounded-2xl overflow-hidden border border-slate-700 h-[280px] bg-black shadow-[0_0_25px_rgba(0,255,255,0.08)]">

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover"
      />

      <div className="absolute top-4 left-4 bg-black/70 border border-green-500/30 px-4 py-2 rounded-xl text-green-400 text-xs font-semibold backdrop-blur-md">
        LIVE FEED
      </div>

      <div className="absolute top-4 right-4 bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-xl text-red-400 text-xs font-semibold animate-pulse backdrop-blur-md">
        {mode}
      </div>

      <div className="absolute bottom-4 left-4 bg-black/70 border border-cyan-500/30 px-4 py-2 rounded-xl text-cyan-400 text-xs backdrop-blur-md">
        {title}
      </div>

      <div className="absolute bottom-4 right-4 bg-black/70 border border-yellow-500/30 px-4 py-2 rounded-xl text-yellow-400 text-xs backdrop-blur-md">
        ZOOM 4.2x
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,255,255,0.04)_51%)] bg-[size:100%_4px] pointer-events-none" />

      <div className="absolute top-[35%] left-[40%] w-20 h-20 border border-red-500 animate-pulse" />

    </div>

  )
}

/* STATS */

function StatCard({
  icon,
  title,
  subtitle,
  border,
}: any) {

  return (

    <div
      className={`bg-slate-900/60 border ${border} rounded-3xl p-6 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(0,255,255,0.08)]`}
    >

      {icon}

      <h2 className="text-4xl font-black mt-5">
        {title}
      </h2>

      <p className="text-slate-400 mt-2">
        {subtitle}
      </p>

    </div>

  )
}

/* THREAT */

function ThreatCard({
  title,
  desc,
  level,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <div className="flex items-center justify-between mb-4">

        <h3 className="font-bold text-lg">
          {title}
        </h3>

        <span
          className={`text-xs px-3 py-1 rounded-full ${
            level === 'CRITICAL'
              ? 'bg-red-500/20 text-red-400'
              : level === 'HIGH'
              ? 'bg-orange-500/20 text-orange-400'
              : 'bg-yellow-500/20 text-yellow-400'
          }`}
        >
          {level}
        </span>

      </div>

      <p className="text-slate-400 text-sm">
        {desc}
      </p>

    </div>

  )
}

/* WEATHER */

function WeatherCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <div className="flex items-center justify-between">

        {icon}

        <p className="font-bold text-lg">
          {value}
        </p>

      </div>

      <p className="text-slate-400 mt-4">
        {title}
      </p>

    </div>

  )
}

/* HEALTH */

function HealthCard({
  drone,
  battery,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">

      <div>

        <h3 className="font-semibold">
          {drone}
        </h3>

        <div className="flex items-center gap-2 text-cyan-400 text-sm mt-2">

          <Signal size={14} />

          Strong Signal

        </div>

      </div>

      <div className="text-green-400 font-bold text-xl">
        {battery}
      </div>

    </div>

  )
}
