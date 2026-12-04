import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Cpu,
  Gauge,
  RadioTower,
  ShieldAlert,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

type Accent = 'cyan' | 'purple' | 'green' | 'red' | 'amber' | 'pink' | 'blue'

const accentMap: Record<Accent, { text: string; border: string; bg: string; shadow: string }> = {
  cyan: {
    text: 'text-cyan-200',
    border: 'border-cyan-300/20',
    bg: 'bg-cyan-300/10',
    shadow: 'shadow-[0_0_32px_rgba(34,211,238,0.12)]',
  },
  purple: {
    text: 'text-violet-200',
    border: 'border-violet-300/20',
    bg: 'bg-violet-300/10',
    shadow: 'shadow-[0_0_32px_rgba(167,139,250,0.12)]',
  },
  green: {
    text: 'text-emerald-200',
    border: 'border-emerald-300/20',
    bg: 'bg-emerald-300/10',
    shadow: 'shadow-[0_0_32px_rgba(52,211,153,0.12)]',
  },
  red: {
    text: 'text-rose-200',
    border: 'border-rose-300/20',
    bg: 'bg-rose-300/10',
    shadow: 'shadow-[0_0_32px_rgba(251,113,133,0.12)]',
  },
  amber: {
    text: 'text-amber-200',
    border: 'border-amber-300/20',
    bg: 'bg-amber-300/10',
    shadow: 'shadow-[0_0_32px_rgba(251,191,36,0.12)]',
  },
  pink: {
    text: 'text-pink-200',
    border: 'border-pink-300/20',
    bg: 'bg-pink-300/10',
    shadow: 'shadow-[0_0_32px_rgba(244,114,182,0.12)]',
  },
  blue: {
    text: 'text-blue-200',
    border: 'border-blue-300/20',
    bg: 'bg-blue-300/10',
    shadow: 'shadow-[0_0_32px_rgba(96,165,250,0.12)]',
  },
}

type PanelProps = {
  children: ReactNode
  className?: string
  accent?: Accent
}

export function GlassCard({ children, className = '', accent = 'cyan' }: PanelProps) {
  const tone = accentMap[accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25 }}
      className={`relative overflow-hidden rounded-2xl border ${tone.border} bg-white/[0.045] p-5 backdrop-blur-2xl ${tone.shadow} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.10),transparent_28%),linear-gradient(315deg,rgba(34,211,238,0.06),transparent_35%)]" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

export function HolographicPanel({ children, className = '', accent = 'cyan' }: PanelProps) {
  const tone = accentMap[accent]

  return (
    <div className={`relative overflow-hidden rounded-2xl border ${tone.border} bg-slate-950/60 p-6 backdrop-blur-2xl ${className}`}>
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <motion.div
          animate={{ x: ['-35%', '135%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className={`absolute top-0 h-full w-1/3 -skew-x-12 ${tone.bg} blur-2xl`}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function NeuralWidget({ title, value, icon: Icon = Brain, accent = 'cyan' }: {
  title: string
  value: string
  icon?: LucideIcon
  accent?: Accent
}) {
  const tone = accentMap[accent]

  return (
    <GlassCard accent={accent}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-black text-white">{value}</p>
        </div>
        <div className={`rounded-2xl border ${tone.border} ${tone.bg} p-3 ${tone.text}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs text-emerald-300">
        <Activity className="h-4 w-4" />
        Neural stream stable
      </div>
    </GlassCard>
  )
}

export function MetricCard({ label, value, delta, icon: Icon = Gauge, accent = 'cyan' }: {
  label: string
  value: string
  delta: string
  icon?: LucideIcon
  accent?: Accent
}) {
  const tone = accentMap[accent]

  return (
    <GlassCard accent={accent} className="min-h-[148px]">
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
        <Icon className={`h-5 w-5 ${tone.text}`} />
      </div>
      <p className="mt-4 text-3xl font-black text-white">{value}</p>
      <p className="mt-2 text-xs font-semibold text-emerald-300">{delta}</p>
    </GlassCard>
  )
}

export function AIChartCard({ title, icon, children, accent = 'cyan', className = '' }: {
  title: string
  icon?: ReactNode
  children: ReactNode
  accent?: Accent
  className?: string
}) {
  return (
    <GlassCard accent={accent} className={`p-6 ${className}`}>
      <div className="mb-5 flex items-center gap-3">
        {icon ?? <Activity className="h-5 w-5 text-cyan-200" />}
        <h2 className="text-lg font-bold text-white">{title}</h2>
      </div>
      {children}
    </GlassCard>
  )
}

export function CyberButton({ href, children, accent = 'cyan' }: {
  href: string
  children: ReactNode
  accent?: Accent
}) {
  const tone = accentMap[accent]

  return (
    <Link
      to={href}
      className={`inline-flex min-h-11 items-center justify-between gap-3 rounded-2xl border ${tone.border} ${tone.bg} px-4 py-3 text-sm font-semibold ${tone.text} transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  )
}

export function MonitoringGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-4 ${className}`}>{children}</div>
}

export function AIStatusPanel({ items, accent = 'cyan' }: {
  items: Array<{ label: string; value: number }>
  accent?: Accent
}) {
  const tone = accentMap[accent]

  return (
    <GlassCard accent={accent} className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <Cpu className={`h-5 w-5 ${tone.text}`} />
        <h2 className="text-lg font-bold text-white">AI Decision Core</h2>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-slate-300">{item.label}</span>
              <span className={`text-xs font-bold ${tone.text}`}>{item.value}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${item.value}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full ${tone.bg}`}
              />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}

export function PredictionWidget({ title, copy, confidence, accent = 'cyan' }: {
  title: string
  copy: string
  confidence: string
  accent?: Accent
}) {
  const tone = accentMap[accent]

  return (
    <GlassCard accent={accent}>
      <Sparkles className={`mb-4 h-6 w-6 ${tone.text}`} />
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p>
      <div className={`mt-4 inline-flex rounded-full border ${tone.border} ${tone.bg} px-3 py-1 text-xs font-bold ${tone.text}`}>
        {confidence}
      </div>
    </GlassCard>
  )
}

export function ThreatCard({ label, status, severity = 'Watch' }: {
  label: string
  status: string
  severity?: string
}) {
  return (
    <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 text-rose-200" />
          <div>
            <p className="text-sm font-semibold text-white">{label}</p>
            <p className="text-xs text-rose-100/70">{severity}</p>
          </div>
        </div>
        <span className="text-xs font-bold text-rose-100">{status}</span>
      </div>
    </div>
  )
}

export function AIPageTemplate({ children }: { children: ReactNode }) {
  return <div className="relative min-h-full w-full text-slate-100">{children}</div>
}

export const AdminTemplate = AIPageTemplate
export const MonitoringTemplate = AIPageTemplate
export const AnalyticsTemplate = AIPageTemplate
export const SmartCityTemplate = AIPageTemplate
export const SecurityTemplate = AIPageTemplate

export const defaultStatusItems = [
  { label: 'Predictive routing active', value: 96 },
  { label: 'Sensor anomaly filter online', value: 92 },
  { label: 'Autonomous incident triage', value: 88 },
  { label: 'Operator escalation ready', value: 84 },
]

export const defaultThreats = [
  { label: 'CCTV anomaly net', status: 'ACTIVE', severity: 'Computer vision' },
  { label: 'Traffic incident forecast', status: 'SCANNING', severity: 'Urban mobility' },
  { label: 'Cyber perimeter drift', status: 'LOCKED', severity: 'Infrastructure' },
]

export const statusIcons = {
  healthy: CheckCircle2,
  warning: AlertTriangle,
  tower: RadioTower,
}
