'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'

import {
  Shield,
  Users,
  Activity,
  Cpu,
  Database,
  AlertTriangle,
  Server,
  Radio,
  Lock,
  Globe,
  Brain,
  Zap,
  Wifi,
  Monitor,
  ShieldAlert,
  Terminal,
  Mic,
  Power,
  RefreshCcw,
  MapPinned,
  Layers3,
  Bot,
  HardDrive,
  Cloud,
  Gauge,
  Eye,
  Siren,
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

const systemServices = [
  { service: 'AI Prediction Engine', status: 'Operational', uptime: '99.9%' },
  { service: 'Smart Surveillance System', status: 'Running', uptime: '98.7%' },
  { service: 'Traffic Intelligence API', status: 'Stable', uptime: '97.8%' },
]

const adminLogs = [
  'Admin updated AI routing configuration',
  'Security policies synchronized successfully',
  'Database backup completed automatically',
  'System-wide analytics optimization activated',
]

const monitoringData = [
  { name: 'Mon', cpu: 35, ram: 42, gpu: 61 },
  { name: 'Tue', cpu: 48, ram: 58, gpu: 72 },
  { name: 'Wed', cpu: 67, ram: 64, gpu: 80 },
  { name: 'Thu', cpu: 52, ram: 55, gpu: 74 },
  { name: 'Fri', cpu: 82, ram: 78, gpu: 91 },
]

const aiAnalytics = [
  { name: 'AI Load', value: 82 },
  { name: 'Accuracy', value: 97 },
  { name: 'Inference', value: 89 },
]

const COLORS = ['#06b6d4', '#22c55e', '#facc15']

const serverNodes = [
  { title: 'North America Node', lat: 37.7749, lng: -122.4194 },
  { title: 'Europe AI Cluster', lat: 48.8566, lng: 2.3522 },
  { title: 'Asia Edge Node', lat: 28.6139, lng: 77.209 },
]

/* =========================
   MAIN COMPONENT
========================= */

export default function AdminControlUltra() {
  const [voiceAI] = useState<string>('AI Voice Admin Assistant Online')

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden p-6 space-y-6">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 relative z-10">
        <div>
          <h1 className="text-5xl font-black text-cyan-400 tracking-wide">
            Admin Control Panel
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Enterprise governance & MetroSphere AI system administration
          </p>
        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl backdrop-blur-xl shadow-[0_0_35px_rgba(34,197,94,0.15)]">
          <Radio className="w-5 h-5 text-green-400 animate-pulse" />
          <span className="text-green-400 font-semibold">
            Core Systems Operational
          </span>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 relative z-10">
        <StatCard
          icon={<Users className="text-cyan-400 w-10 h-10" />}
          value="5,284"
          label="Active Users"
          border="border-cyan-500/20"
        />
        <StatCard
          icon={<Server className="text-green-400 w-10 h-10" />}
          value="32"
          label="Running Services"
          border="border-green-500/20"
        />
        <StatCard
          icon={<Cpu className="text-yellow-400 w-10 h-10" />}
          value="82%"
          label="AI Processing Load"
          border="border-yellow-500/20"
        />
        <StatCard
          icon={<AlertTriangle className="text-red-400 w-10 h-10" />}
          value="4"
          label="Security Alerts"
          border="border-red-500/20"
        />
      </div>

      {/* SYSTEM SERVICES + LOGS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* SERVICES */}
        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-cyan-400" />
            <h2 className="text-2xl font-bold">System Services</h2>
          </div>
          <div className="space-y-4">
            {systemServices.map((service, index) => (
              <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-lg">{service.service}</h3>
                  <span className="text-green-400 text-sm">{service.status}</span>
                </div>
                <p className="text-slate-300 text-sm mt-2">Uptime: {service.uptime}</p>
              </div>
            ))}
          </div>
        </div>

        {/* LOGS */}
        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="text-green-400" />
            <h2 className="text-2xl font-bold">Admin Activity Logs</h2>
          </div>
          <div className="space-y-4">
            {adminLogs.map((log, index) => (
              <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
                <p className="text-slate-300">{log}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REAL TIME MONITORING */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* SYSTEM MONITOR */}
        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Monitor className="text-cyan-400" />
            <h2 className="text-2xl font-bold">Real-Time System Monitoring</h2>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monitoringData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="cpu" stroke="#06b6d4" fill="#06b6d4" />
                <Area type="monotone" dataKey="ram" stroke="#22c55e" fill="#22c55e" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI ANALYTICS */}
        <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="text-yellow-400" />
            <h2 className="text-2xl font-bold">Real-Time AI Analytics</h2>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={aiAnalytics} dataKey="value" outerRadius={100}>
                  {aiAnalytics.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SECURITY CENTER */}
      <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-red-400 animate-pulse" />
            <h2 className="text-2xl font-bold">AI Security Command Center</h2>
          </div>
          <div className="bg-red-500/20 border border-red-500/30 px-4 py-2 rounded-xl text-red-400 text-sm">
            THREAT LEVEL: MEDIUM
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <SecurityCard icon={<Lock className="text-red-400" />} title="Intrusion Detection" value="ACTIVE" />
          <SecurityCard icon={<Wifi className="text-yellow-400" />} title="DDoS Monitoring" value="STABLE" />
          <SecurityCard icon={<Shield className="text-green-400" />} title="Firewall Status" value="ONLINE" />
          <SecurityCard icon={<Eye className="text-cyan-400" />} title="Threat Intelligence" value="LIVE" />
        </div>
      </div>

      {/* USER MANAGEMENT + INFRA */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* USERS */}
        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Users className="text-cyan-400" />
            <h2 className="text-2xl font-bold">User Management System</h2>
          </div>
          <div className="space-y-4">
            <UserRow name="Admin Alpha" role="SUPER ADMIN" status="ACTIVE" />
            <UserRow name="Security Node" role="SECURITY" status="ONLINE" />
            <UserRow name="AI Operations" role="AI ENGINEER" status="ACTIVE" />
          </div>
        </div>

        {/* INFRA */}
        <div className="bg-slate-900/60 border border-green-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="text-green-400" />
            <h2 className="text-2xl font-bold">AI Infrastructure Control</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ControlCard icon={<Power />} title="Restart APIs" />
            <ControlCard icon={<RefreshCcw />} title="Sync Servers" />
            <ControlCard icon={<Cloud />} title="Cloud Cluster" />
            <ControlCard icon={<Layers3 />} title="Edge AI Nodes" />
          </div>
        </div>
      </div>

      {/* DATABASE + AUDIT */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* DATABASE */}
        <div className="bg-slate-900/60 border border-purple-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <HardDrive className="text-purple-400" />
            <h2 className="text-2xl font-bold">Smart Database Center</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MiniCard icon={<Database className="text-cyan-400" />} title="Database Health" value="99%" />
            <MiniCard icon={<Shield className="text-green-400" />} title="Backup Status" value="ACTIVE" />
            <MiniCard icon={<Cpu className="text-yellow-400" />} title="AI Indexing" value="ONLINE" />
            <MiniCard icon={<Gauge className="text-red-400" />} title="Storage Usage" value="78%" />
          </div>
        </div>

        {/* AUDIT */}
        <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Terminal className="text-yellow-400" />
            <h2 className="text-2xl font-bold">AI Logs & Audit System</h2>
          </div>
          <div className="space-y-4">
            <AuditRow title="Admin login verified" />
            <AuditRow title="AI routing decision exported" />
            <AuditRow title="Security compliance scan completed" />
            <AuditRow title="Threat anomaly detected and isolated" />
          </div>
        </div>
      </div>

      {/* MAP */}
      <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6 overflow-hidden relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <MapPinned className="text-cyan-400" />
          <h2 className="text-2xl font-bold">Global Infrastructure Map</h2>
        </div>
        <div className="rounded-3xl overflow-hidden border border-slate-700 h-[500px]">
          <MapContainer 
            center={[20, 0] as [number, number]} 
            zoom={2} 
            scrollWheelZoom={true} 
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {serverNodes.map((node, index) => (
              <Marker key={index} position={[node.lat, node.lng] as [number, number]}>
                <Popup>
                  <div className="text-black">{node.title}</div>
                </Popup>
              </Marker>
            ))}
            <Circle
              center={[28.6139, 77.209] as [number, number]}
              radius={1500000}
              pathOptions={{ color: 'cyan', fillColor: 'cyan', fillOpacity: 0.15 }}
            />
          </MapContainer>
        </div>
      </div>

      {/* AUTOMATION + DEVOPS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* AUTOMATION */}
        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bot className="text-cyan-400" />
            <h2 className="text-2xl font-bold">AI Automation Engine</h2>
          </div>
          <div className="space-y-4">
            <AutomationCard title="Predictive Maintenance" value="ACTIVE" />
            <AutomationCard title="AI Policy Enforcement" value="ONLINE" />
            <AutomationCard title="Smart Auto Scaling" value="RUNNING" />
            <AutomationCard title="Infrastructure Healing" value="ENABLED" />
          </div>
        </div>

        {/* DEVOPS */}
        <div className="bg-slate-900/60 border border-green-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-green-400" />
            <h2 className="text-2xl font-bold">DevOps & Deployment Center</h2>
          </div>
          <div className="space-y-4">
            <AutomationCard title="Docker Containers" value="32 ACTIVE" />
            <AutomationCard title="Kubernetes Monitoring" value="HEALTHY" />
            <AutomationCard title="CI/CD Pipelines" value="RUNNING" />
            <AutomationCard title="Deployment Logs" value="LIVE" />
          </div>
        </div>
      </div>

      {/* GOVERNANCE + VOICE */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">
        {/* GOVERNANCE */}
        <div className="bg-slate-900/60 border border-yellow-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-yellow-400" />
            <h2 className="text-2xl font-bold">AI Governance & Compliance</h2>
          </div>
          <div className="space-y-4">
            <GovernanceRow title="GDPR Compliance" value="PASSED" />
            <GovernanceRow title="AI Ethics Monitoring" value="ACTIVE" />
            <GovernanceRow title="Data Protection" value="SECURE" />
            <GovernanceRow title="Privacy Analytics" value="NORMAL" />
          </div>
        </div>

        {/* VOICE */}
        <div className="bg-slate-900/60 border border-red-500/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Mic className="text-red-400 animate-pulse" />
            <h2 className="text-2xl font-bold">AI Voice Admin Assistant</h2>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
            <p className="text-cyan-400 text-lg font-semibold">{voiceAI}</p>
            <div className="mt-5 space-y-3 text-slate-300">
              <p>• Restart surveillance system</p>
              <p>• Enable emergency lockdown</p>
              <p>• Analyze security threats</p>
              <p>• Generate governance report</p>
            </div>
            <button className="mt-6 flex items-center gap-2 bg-red-500/20 border border-red-500/30 px-5 py-3 rounded-2xl text-red-400">
              <Mic size={18} />
              Voice Command Enabled
            </button>
          </div>
        </div>
      </div>

      {/* EMERGENCY MODE */}
      <div className="bg-red-500/10 border border-red-500/30 rounded-3xl p-6 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,0,0,0.1),transparent_70%)]" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <Siren className="text-red-400 animate-pulse" />
              <h2 className="text-3xl font-black text-red-400">Emergency Admin Mode</h2>
            </div>
            <p className="text-slate-300 mt-3">
              System lockdown, recovery mode & security isolation controls.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="bg-red-500/20 border border-red-500/40 px-6 py-3 rounded-2xl text-red-400 font-bold hover:scale-105 transition-all">
              SYSTEM LOCKDOWN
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
   COMPONENTS & INTERFACES
========================= */

interface StatCardProps {
  icon: ReactNode
  value: string | number
  label: string
  border: string
}

function StatCard({ icon, value, label, border }: StatCardProps) {
  return (
    <div className={`bg-slate-900/60 border ${border} rounded-3xl p-6 backdrop-blur-xl`}>
      {icon}
      <h2 className="text-5xl font-black mt-5">{value}</h2>
      <p className="text-slate-400 mt-3">{label}</p>
    </div>
  )
}

interface SecurityCardProps {
  icon: ReactNode
  title: string
  value: string
}

function SecurityCard({ icon, title, value }: SecurityCardProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
      <div className="flex items-center justify-between">
        {icon}
        <span className="text-red-400 font-bold text-sm">{value}</span>
      </div>
      <p className="text-slate-400 mt-4">{title}</p>
    </div>
  )
}

interface MiniCardProps {
  icon: ReactNode
  title: string
  value: string
}

function MiniCard({ icon, title, value }: MiniCardProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
      <div className="flex items-center justify-between">
        {icon}
        <span className="font-bold">{value}</span>
      </div>
      <p className="text-slate-400 mt-4 text-sm">{title}</p>
    </div>
  )
}

interface UserRowProps {
  name: string
  role: string
  status: string
}

function UserRow({ name, role, status }: UserRowProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-slate-400 text-sm mt-1">{role}</p>
      </div>
      <span className="text-green-400 text-sm">{status}</span>
    </div>
  )
}

interface ControlCardProps {
  icon: ReactNode
  title: string
}

function ControlCard({ icon, title }: ControlCardProps) {
  return (
    <button className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/30 hover:scale-[1.02] transition-all flex flex-col items-center justify-center gap-4">
      {icon}
      <span className="text-sm font-semibold">{title}</span>
    </button>
  )
}

interface AuditRowProps {
  title: string
}

function AuditRow({ title }: AuditRowProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
      <p className="text-slate-300">{title}</p>
    </div>
  )
}

interface AutomationCardProps {
  title: string
  value: string
}

function AutomationCard({ title, value }: AutomationCardProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">
      <h3 className="font-semibold">{title}</h3>
      <span className="text-cyan-400 font-bold">{value}</span>
    </div>
  )
}

interface GovernanceRowProps {
  title: string
  value: string
}

function GovernanceRow({ title, value }: GovernanceRowProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex items-center justify-between">
      <h3 className="font-semibold">{title}</h3>
      <span className="text-green-400 font-bold">{value}</span>
    </div>
  )
}
