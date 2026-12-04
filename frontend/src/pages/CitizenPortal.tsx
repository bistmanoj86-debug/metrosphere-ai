'use client'

import React, { useState } from 'react'

import {
  Users,
  Bell,
  AlertTriangle,
  MessageSquare,
  ShieldCheck,
  Activity,
  Radio,
  Smartphone,
  Brain,
  Siren,
  MapPinned,
  Shield,
  Cpu,
  Waves,
  Car,
  Building2,
  BarChart3,
  Mic,
  Camera,
  Zap,
  Clock3,
  QrCode,
  Fingerprint,
  Send,
  Map,
  ShieldAlert,
  TrendingUp,
  UserCheck,
  Megaphone,
  Bus,
  Flame,
  Droplets,
  ScanFace,
  Globe,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

/* =========================
   DATA
========================= */

const citizenRequests = [
  {
    type: 'Road Damage Complaint',
    location: 'MG Road',
    status: 'In Progress',
    progress: '72%',
    department: 'Road Authority',
    eta: '2 Hours',
  },
  {
    type: 'Street Light Failure',
    location: 'Sector 12',
    status: 'Resolved',
    progress: '100%',
    department: 'Electricity Board',
    eta: 'Completed',
  },
  {
    type: 'Water Leakage Report',
    location: 'City Center',
    status: 'Assigned',
    progress: '45%',
    department: 'Water Department',
    eta: '5 Hours',
  },
]

const aiUpdates = [
  'AI prioritized emergency citizen requests',
  'Smart notification system dispatched alerts',
  'Citizen satisfaction increased by 14%',
  'Autonomous service request routing active',
]

const complaintTrends = [
  { name: 'Mon', complaints: 12 },
  { name: 'Tue', complaints: 20 },
  { name: 'Wed', complaints: 18 },
  { name: 'Thu', complaints: 26 },
  { name: 'Fri', complaints: 35 },
]

const departmentData = [
  { name: 'Road', value: 35 },
  { name: 'Water', value: 25 },
  { name: 'Power', value: 40 },
]

const COLORS = ['#06b6d4', '#22c55e', '#facc15']

const incidents = [
  {
    title: 'Flood Warning',
    lat: 12.9716,
    lng: 77.5946,
    type: 'Flood',
  },
  {
    title: 'Traffic Congestion',
    lat: 12.975,
    lng: 77.61,
    type: 'Traffic',
  },
  {
    title: 'Fire Emergency',
    lat: 12.968,
    lng: 77.58,
    type: 'Fire',
  },
]

/* =========================
   MAIN
========================= */

export default function CitizenPortalUltra() {

  const [voiceStatus] = useState(
    'AI Assistant Listening...'
  )

  return (

    <div className="relative min-h-screen bg-black text-white overflow-hidden p-6 space-y-6">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_40%)] pointer-events-none" />

      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">

        <div>

          <h1 className="text-5xl font-black text-cyan-400 tracking-wide">
            Citizen Portal
          </h1>

          <p className="text-slate-400 mt-2 text-lg">
            AI-powered smart citizen engagement & digital public services
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl backdrop-blur-xl shadow-[0_0_35px_rgba(34,197,94,0.15)]">

          <Radio className="w-5 h-5 text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Public Services Online
          </span>

        </div>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          icon={<Users className="text-cyan-400 w-10 h-10" />}
          value="52K"
          label="Registered Citizens"
          border="border-cyan-500/20"
        />

        <StatCard
          icon={<MessageSquare className="text-yellow-400 w-10 h-10" />}
          value="1,248"
          label="Service Requests"
          border="border-yellow-500/20"
        />

        <StatCard
          icon={<AlertTriangle className="text-red-400 w-10 h-10" />}
          value="18"
          label="Emergency Alerts"
          border="border-red-500/20"
        />

        <StatCard
          icon={<ShieldCheck className="text-green-400 w-10 h-10" />}
          value="96%"
          label="Citizen Satisfaction"
          border="border-green-500/20"
        />

      </div>

      {/* LIVE MAP + SAFETY */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* MAP */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 overflow-hidden">

          <div className="flex items-center gap-3 mb-6">

            <Map className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Real-Time Citizen Live Map
            </h2>

          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-700 h-[500px]">

            <MapContainer
              center={[12.9716, 77.5946]}
              zoom={12}
              scrollWheelZoom={true}
              className="h-full w-full z-0"
            >

              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {incidents.map((item, index) => (

                <Marker
                  key={index}
                  position={[item.lat, item.lng]}
                >

                  <Popup>

                    <div className="text-black">

                      <strong>{item.title}</strong>

                      <br />

                      Type: {item.type}

                    </div>

                  </Popup>

                </Marker>

              ))}

              <Circle
                center={[12.9716, 77.5946]}
                radius={900}
                pathOptions={{
                  color: 'red',
                  fillColor: 'red',
                  fillOpacity: 0.25,
                }}
              />

            </MapContainer>

          </div>

        </div>

        {/* SAFETY */}

        <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <ShieldAlert className="text-red-400 animate-pulse" />

            <h2 className="text-2xl font-bold">
              AI Public Safety
            </h2>

          </div>

          <div className="space-y-4">

            <SafetyCard
              icon={<ScanFace className="text-cyan-400" />}
              title="AI Facial Recognition"
              value="ACTIVE"
            />

            <SafetyCard
              icon={<AlertTriangle className="text-red-400" />}
              title="Crime Alerts"
              value="12 INCIDENTS"
            />

            <SafetyCard
              icon={<UserCheck className="text-green-400" />}
              title="Missing Person Tracking"
              value="LIVE"
            />

            <SafetyCard
              icon={<Camera className="text-yellow-400" />}
              title="Suspicious Activity"
              value="MONITORING"
            />

          </div>

        </div>

      </div>

      {/* COMPLAINTS + INSIGHTS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* COMPLAINTS */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Bell className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              AI Complaint Tracking System
            </h2>

          </div>

          <div className="space-y-5">

            {citizenRequests.map((request, index) => (

              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5"
              >

                <div className="flex justify-between items-center">

                  <h3 className="font-bold text-lg">
                    {request.type}
                  </h3>

                  <span className="text-green-400 text-sm">
                    {request.status}
                  </span>

                </div>

                <p className="text-slate-400 text-sm mt-2">
                  Location: {request.location}
                </p>

                <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-cyan-400"
                    style={{
                      width: request.progress,
                    }}
                  />

                </div>

                <div className="flex items-center justify-between mt-4 text-sm">

                  <span className="text-yellow-400">
                    {request.department}
                  </span>

                  <span className="text-cyan-400">
                    ETA: {request.eta}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* INSIGHTS */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-green-400" />

            <h2 className="text-2xl font-bold">
              AI Citizen Insights
            </h2>

          </div>

          <div className="space-y-4">

            {aiUpdates.map((item, index) => (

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

      {/* EMERGENCY CENTER */}

      <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">

            <Siren className="text-red-400 animate-pulse" />

            <h2 className="text-2xl font-bold">
              Real-Time Emergency Center
            </h2>

          </div>

          <button className="bg-red-500/20 border border-red-500/40 px-6 py-3 rounded-2xl text-red-400 font-bold hover:scale-105 transition-all">

            SOS EMERGENCY

          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <EmergencyCard
            icon={<Shield className="text-red-400" />}
            title="Police Dispatch"
            value="ACTIVE"
          />

          <EmergencyCard
            icon={<Activity className="text-yellow-400" />}
            title="Ambulance Routing"
            value="2 MIN"
          />

          <EmergencyCard
            icon={<AlertTriangle className="text-orange-400" />}
            title="Fire Alerts"
            value="LOW"
          />

        </div>

      </div>

      {/* AI CHATBOT + SERVICES */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* CHATBOT */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Brain className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              AI Chatbot Assistant
            </h2>

          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

            <p className="text-cyan-400 text-lg font-semibold">
              {voiceStatus}
            </p>

            <div className="mt-5 space-y-3 text-slate-300">

              <p>• Register complaint</p>
              <p>• Pay electricity bill</p>
              <p>• Find nearby emergency services</p>
              <p>• Government information support</p>

            </div>

            <button className="mt-6 flex items-center gap-2 bg-cyan-500/20 border border-cyan-500/30 px-5 py-3 rounded-2xl text-cyan-400">

              <Mic size={18} />

              Voice AI Enabled

            </button>

          </div>

        </div>

        {/* SERVICES */}

        <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Smartphone className="text-yellow-400" />

            <h2 className="text-2xl font-bold">
              Smart Public Services
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <ServiceCard title="Electricity Bill" />
            <ServiceCard title="Water Bill" />
            <ServiceCard title="Property Tax" />
            <ServiceCard title="License Renewal" />
            <ServiceCard title="Birth Certificate" />
            <ServiceCard title="Passport Services" />

          </div>

        </div>

      </div>

      {/* NOTIFICATION CENTER */}

      <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">

        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">

            <Bell className="text-yellow-400 animate-pulse" />

            <h2 className="text-2xl font-bold">
              Smart Notification Center
            </h2>

          </div>

          <div className="bg-red-500/20 border border-red-500/30 px-4 py-2 rounded-xl text-red-400 text-sm">
            18 LIVE ALERTS
          </div>

        </div>

        <div className="space-y-4">

          <NotificationCard
            color="border-red-500/30"
            icon={<Flame className="text-red-400" />}
            title="Fire emergency detected near Industrial Sector"
          />

          <NotificationCard
            color="border-cyan-500/30"
            icon={<Droplets className="text-cyan-400" />}
            title="Water leakage AI alert triggered in Zone 4"
          />

          <NotificationCard
            color="border-yellow-500/30"
            icon={<Megaphone className="text-yellow-400" />}
            title="Government emergency announcement dispatched"
          />

          <NotificationCard
            color="border-green-500/30"
            icon={<Bus className="text-green-400" />}
            title="Metro transportation operating normally"
          />

        </div>

      </div>

      {/* ANALYTICS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <BarChart3 className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Citizen Analytics Dashboard
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={complaintTrends}>

                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="complaints"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="bg-slate-900/60 border border-green-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Building2 className="text-green-400" />

            <h2 className="text-2xl font-bold">
              Department Performance
            </h2>

          </div>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={departmentData}
                  dataKey="value"
                  outerRadius={100}
                >

                  {departmentData.map((_, index) => (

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

      {/* AI GOVERNANCE */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="bg-slate-900/60 border border-purple-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Cpu className="text-purple-400" />

            <h2 className="text-2xl font-bold">
              AI Governance Engine
            </h2>

          </div>

          <div className="space-y-4">

            <GovernanceCard
              title="Traffic Congestion Prediction"
              value="87%"
            />

            <GovernanceCard
              title="Crime Hotspot Prediction"
              value="LOW"
            />

            <GovernanceCard
              title="Infrastructure Risk"
              value="12%"
            />

            <GovernanceCard
              title="Water Shortage Prediction"
              value="MODERATE"
            />

          </div>

        </div>

        {/* DIGITAL ID */}

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <QrCode className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Digital Identity System
            </h2>

          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  Citizen ID
                </h3>

                <p className="text-slate-400 mt-2">
                  AI Verified Identity
                </p>

              </div>

              <QrCode className="w-16 h-16 text-cyan-400" />

            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">

              <MiniCard
                icon={<Fingerprint className="text-green-400" />}
                title="Biometric"
                value="VERIFIED"
              />

              <MiniCard
                icon={<Shield className="text-cyan-400" />}
                title="Aadhaar Link"
                value="ACTIVE"
              />

            </div>

          </div>

        </div>

      </div>

      {/* SERVICE MONITORING */}

      <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">

        <div className="flex items-center gap-3 mb-6">

          <Zap className="text-yellow-400" />

          <h2 className="text-2xl font-bold">
            Real-Time Service Monitoring
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <MiniCard
            icon={<Zap className="text-yellow-400" />}
            title="Power Grid"
            value="ONLINE"
          />

          <MiniCard
            icon={<Waves className="text-cyan-400" />}
            title="Water Supply"
            value="STABLE"
          />

          <MiniCard
            icon={<Car className="text-green-400" />}
            title="Public Transport"
            value="ACTIVE"
          />

          <MiniCard
            icon={<Clock3 className="text-purple-400" />}
            title="Garbage Tracking"
            value="ON TIME"
          />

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
  value,
  label,
  border,
}: any) {

  return (

    <div className={`bg-slate-900/60 border ${border} rounded-3xl p-6 backdrop-blur-xl`}>

      {icon}

      <h2 className="text-5xl font-black mt-5">
        {value}
      </h2>

      <p className="text-slate-400 mt-3">
        {label}
      </p>

    </div>

  )
}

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

function SafetyCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">

      <div className="flex items-center gap-4">

        {icon}

        <h3 className="font-semibold">
          {title}
        </h3>

      </div>

      <span className="text-cyan-400 font-bold text-sm">
        {value}
      </span>

    </div>

  )
}

function EmergencyCard({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">

      <div className="flex items-center justify-between">

        {icon}

        <span className="text-red-400 font-bold">
          {value}
        </span>

      </div>

      <p className="text-slate-400 mt-4">
        {title}
      </p>

    </div>

  )
}

function ServiceCard({
  title,
}: any) {

  return (

    <button className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 hover:border-cyan-500/30 hover:scale-[1.02] transition-all">

      <p className="font-semibold">
        {title}
      </p>

    </button>

  )
}

function NotificationCard({
  icon,
  title,
  color,
}: any) {

  return (

    <div className={`bg-slate-800/50 border ${color} rounded-2xl p-5 flex items-center gap-4`}>

      {icon}

      <p className="text-slate-300">
        {title}
      </p>

    </div>

  )
}

function GovernanceCard({
  title,
  value,
}: any) {

  return (

    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">

      <h3 className="font-semibold">
        {title}
      </h3>

      <span className="text-cyan-400 font-bold">
        {value}
      </span>

    </div>

  )
}