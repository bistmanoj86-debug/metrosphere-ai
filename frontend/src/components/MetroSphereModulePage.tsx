import {
  Activity,
  AlertTriangle,
  AreaChart as AreaChartIcon,
  CheckCircle2,
  Cpu,
  Database,
  Gauge,
  RadioTower,
  Satellite,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AIChartCard,
  AIPageTemplate,
  AIStatusPanel,
  CyberButton,
  HolographicPanel,
  MetricCard,
  MonitoringGrid,
  PredictionWidget,
  ThreatCard,
  defaultStatusItems,
  defaultThreats,
} from '@/components/ai/EnterpriseAIPrimitives'

type ModuleTheme =
  | 'cyan'
  | 'purple'
  | 'green'
  | 'red'
  | 'amber'
  | 'pink'
  | 'blue'

type Metric = {
  label: string
  value: string
  delta: string
}

type ActionLink = {
  label: string
  href: string
}

export type MetroSphereModulePageProps = {
  title: string
  subtitle: string
  module: string
  theme?: ModuleTheme
  variant?: 'command' | 'grid' | 'map' | 'response' | 'intelligence'
  metrics?: Metric[]
  actions?: ActionLink[]
}

const themeMap: Record<ModuleTheme, { accent: string; soft: string; glow: string }> = {
  cyan: {
    accent: '#22d3ee',
    soft: 'rgba(34, 211, 238, 0.12)',
    glow: 'rgba(34, 211, 238, 0.24)',
  },
  purple: {
    accent: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.12)',
    glow: 'rgba(167, 139, 250, 0.24)',
  },
  green: {
    accent: '#34d399',
    soft: 'rgba(52, 211, 153, 0.12)',
    glow: 'rgba(52, 211, 153, 0.22)',
  },
  red: {
    accent: '#fb7185',
    soft: 'rgba(251, 113, 133, 0.12)',
    glow: 'rgba(251, 113, 133, 0.22)',
  },
  amber: {
    accent: '#fbbf24',
    soft: 'rgba(251, 191, 36, 0.12)',
    glow: 'rgba(251, 191, 36, 0.22)',
  },
  pink: {
    accent: '#f472b6',
    soft: 'rgba(244, 114, 182, 0.12)',
    glow: 'rgba(244, 114, 182, 0.22)',
  },
  blue: {
    accent: '#60a5fa',
    soft: 'rgba(96, 165, 250, 0.12)',
    glow: 'rgba(96, 165, 250, 0.22)',
  },
}

const defaultActions = [
  { label: 'Open Grid', href: '/live-grid-map' },
  { label: 'AI Scan', href: '/ai-scan-center' },
  { label: 'Command', href: '/command-center' },
]

const pieColors = ['#22d3ee', '#a78bfa', '#34d399', '#fb7185']

const insightPanels: Array<[string, string, LucideIcon]> = [
  ['AI Recommendation', 'Prioritize high-confidence routes and keep manual override armed.', Sparkles],
  ['Risk Watch', 'Two micro-anomalies are being held for correlation before escalation.', AlertTriangle],
  ['Governance', 'Audit trail, sensor provenance, and operator actions are synchronized.', ShieldCheck],
]

function hashText(value: string) {
  return value.split('').reduce((total, char) => total + char.charCodeAt(0), 0)
}

function buildSeries(seed: number) {
  const labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00']

  return labels.map((time, index) => ({
    time,
    load: 42 + ((seed + index * 17) % 46),
    risk: 18 + ((seed + index * 11) % 68),
    ai: 62 + ((seed + index * 7) % 32),
  }))
}

function buildDistribution(seed: number) {
  return [
    { name: 'Stable', value: 38 + (seed % 18) },
    { name: 'Watch', value: 22 + (seed % 12) },
    { name: 'AI Action', value: 16 + (seed % 10) },
    { name: 'Critical', value: 8 + (seed % 9) },
  ]
}

function buildMetrics(seed: number): Metric[] {
  return [
    { label: 'Live Nodes', value: `${840 + (seed % 390)}`, delta: '+12.4%' },
    { label: 'AI Confidence', value: `${91 + (seed % 8)}%`, delta: '+3.1%' },
    { label: 'Response SLA', value: `${2 + (seed % 4)}.${seed % 9}m`, delta: '-18%' },
    { label: 'Risk Index', value: `${24 + (seed % 61)}%`, delta: 'adaptive' },
  ]
}

function buildZones(seed: number, title: string) {
  const zones = ['North Arc', 'Central Core', 'Harbor Ring', 'Metro East']

  return zones.map((zone, index) => ({
    zone,
    label: `${title.split(' ')[0]} ${index + 1}`,
    score: 54 + ((seed + index * 13) % 42),
  }))
}

function safeId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function MetroSphereModulePage({
  title,
  subtitle,
  module,
  theme = 'cyan',
  variant = 'command',
  metrics,
  actions = defaultActions,
}: MetroSphereModulePageProps) {
  const seed = hashText(title)
  const colors = themeMap[theme]
  const liveMetrics = metrics ?? buildMetrics(seed)
  const series = buildSeries(seed)
  const distribution = buildDistribution(seed)
  const zones = buildZones(seed, title)
  const gradientId = `${safeId(module)}-${safeId(title)}-load`

  return (
    <AIPageTemplate>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.16),transparent_34%),radial-gradient(ellipse_at_bottom_right,rgba(167,139,250,0.14),transparent_38%),linear-gradient(135deg,#05070f,#080b16_45%,#05070f)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(34,211,238,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(167,139,250,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <section className="mb-6 grid gap-5 xl:grid-cols-[1.5fr_0.8fr]">
        <HolographicPanel accent={theme} className="p-6">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ borderColor: colors.glow, background: colors.soft, color: colors.accent }}
              >
                <Satellite className="h-4 w-4" />
                {module}
              </div>
              <h1 className="max-w-4xl text-3xl font-black text-white sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 sm:text-base">
                {subtitle}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                Live AI Sync
              </div>
              <p className="mt-1 text-xs text-emerald-100/70">Neural loop refreshed 8s ago</p>
            </div>
          </div>

          <MonitoringGrid>
            {liveMetrics.map((metric, index) => (
              <MetricCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                delta={metric.delta}
                icon={index === 0 ? Activity : Gauge}
                accent={theme}
              />
            ))}
          </MonitoringGrid>
        </HolographicPanel>

        <AIStatusPanel items={defaultStatusItems} accent={theme} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <AIChartCard accent={theme} icon={<AreaChartIcon className="h-5 w-5" style={{ color: colors.accent }} />} title={`${variantLabel(variant)} Telemetry`}>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors.accent} stopOpacity={0.45} />
                    <stop offset="95%" stopColor={colors.accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="load" stroke={colors.accent} strokeWidth={3} fill={`url(#${gradientId})`} />
                <Area type="monotone" dataKey="ai" stroke="#a78bfa" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AIChartCard>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-1">
          <AIChartCard accent={theme} icon={<Gauge className="h-5 w-5" style={{ color: colors.accent }} />} title="Signal Distribution">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={distribution} dataKey="value" innerRadius={56} outerRadius={88} paddingAngle={4}>
                    {distribution.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </AIChartCard>

          <AIChartCard accent={theme} icon={<RadioTower className="h-5 w-5" style={{ color: colors.accent }} />} title="Field Zones">
            <div className="space-y-3">
              {zones.map((zone) => (
                <div key={zone.zone} className="rounded-2xl border border-white/10 bg-white/[0.035] p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{zone.zone}</p>
                      <p className="text-xs text-slate-500">{zone.label}</p>
                    </div>
                    <span className="text-sm font-bold" style={{ color: colors.accent }}>{zone.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </AIChartCard>
        </div>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <AIChartCard accent={theme} icon={<Cpu className="h-5 w-5" style={{ color: colors.accent }} />} title="Autonomous Playbooks">
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            {actions.map((action) => (
              <CyberButton
                key={action.label}
                href={action.href}
                accent={theme}
              >
                {action.label}
              </CyberButton>
            ))}
          </div>
        </AIChartCard>

        <AIChartCard accent={theme} icon={<Database className="h-5 w-5" style={{ color: colors.accent }} />} title="Zone Load Matrix">
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zones}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="zone" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="score" fill={colors.accent} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AIChartCard>
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-3">
        {insightPanels.map(([heading, copy, PanelIcon]) => {
          return (
            <PredictionWidget
              key={heading}
              title={heading}
              copy={copy}
              confidence={PanelIcon === AlertTriangle ? 'Correlation watch' : 'AI confidence 97%'}
              accent={theme}
            />
          )
        })}
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-3">
        {defaultThreats.map((threat) => (
          <ThreatCard key={threat.label} {...threat} />
        ))}
      </section>
    </AIPageTemplate>
  )
}

const tooltipStyle = {
  backgroundColor: '#0f172a',
  border: '1px solid rgba(34, 211, 238, 0.22)',
  borderRadius: '8px',
  color: '#e2e8f0',
}

function variantLabel(variant: MetroSphereModulePageProps['variant']) {
  if (variant === 'map') return 'Spatial'
  if (variant === 'response') return 'Response'
  if (variant === 'grid') return 'Infrastructure'
  if (variant === 'intelligence') return 'Neural'
  return 'Command'
}
