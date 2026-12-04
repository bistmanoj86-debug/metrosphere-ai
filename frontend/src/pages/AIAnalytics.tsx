import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Cpu,
  Zap,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useSocket } from '@/context/SocketContext'
import { aiService } from '@/services/aiService'

type TrafficPoint = {
  time: string
  predicted_congestion: number
  predicted_speed: number
  confidence: number
}

type AqiPoint = {
  date: string
  predicted_aqi: number
  predicted_pm25: number
  category: string
  confidence: number
}

type TrendPoint = {
  period: string
  value: number
}

type HeatmapZone = {
  id: string
  label: string
  risk: number
  color: string
}

type SmartAlert = {
  id: string
  title: string
  detail: string
  severity: 'low' | 'medium' | 'high'
  confidence: number
}

type Recommendation = {
  id: string
  category: string
  priority: string
  action: string
  impact: string
}

type AccidentRisk = {
  zone: string
  riskScore: number
  category: string
  predictedIncidents: number
  confidence: number
  advice: string
}

type EmergencyProbability = {
  zone: string
  probability: number
  category: string
  confidence: number
  recommendation: string
}

type LiveMetrics = {
  traffic: number
  aqi: number
  emergencies: number
  energy: number
  crowdDensity: number
  confidence: number
}

type CrowdPoint = {
  zone: string
  density: number
  confidence: number
}

type EnergyPoint = {
  time: string
  predicted_mw: number
  optimization_saving: number
}

const defaultTraffic: TrafficPoint[] = [
  { time: '00:00', predicted_congestion: 38, predicted_speed: 54, confidence: 0.91 },
  { time: '04:00', predicted_congestion: 24, predicted_speed: 68, confidence: 0.93 },
  { time: '08:00', predicted_congestion: 75, predicted_speed: 33, confidence: 0.88 },
  { time: '12:00', predicted_congestion: 69, predicted_speed: 40, confidence: 0.89 },
  { time: '18:00', predicted_congestion: 87, predicted_speed: 28, confidence: 0.84 },
]

const defaultAqi: AqiPoint[] = [
  { date: 'Today', predicted_aqi: 132, predicted_pm25: 55.2, category: 'Moderate', confidence: 0.92 },
  { date: 'Tomorrow', predicted_aqi: 146, predicted_pm25: 62.4, category: 'Unhealthy', confidence: 0.88 },
  { date: 'Day 3', predicted_aqi: 138, predicted_pm25: 58.1, category: 'Moderate', confidence: 0.87 },
  { date: 'Day 4', predicted_aqi: 124, predicted_pm25: 52.3, category: 'Moderate', confidence: 0.90 },
  { date: 'Day 5', predicted_aqi: 118, predicted_pm25: 48.7, category: 'Moderate', confidence: 0.91 },
]

const defaultTrends: TrendPoint[] = [
  { period: 'Day 1', value: 72 },
  { period: 'Day 2', value: 78 },
  { period: 'Day 3', value: 83 },
  { period: 'Day 4', value: 89 },
  { period: 'Day 5', value: 95 },
  { period: 'Day 6', value: 92 },
  { period: 'Day 7', value: 96 },
]

const defaultHeatmap: HeatmapZone[] = [
  { id: 'zone-a', label: 'Downtown', risk: 0.88, color: '#ef4444' },
  { id: 'zone-b', label: 'Northern Grid', risk: 0.72, color: '#f59e0b' },
  { id: 'zone-c', label: 'Harbor District', risk: 0.54, color: '#facc15' },
  { id: 'zone-d', label: 'Green Loop', risk: 0.38, color: '#22c55e' },
  { id: 'zone-e', label: 'Tech Corridor', risk: 0.63, color: '#fb7185' },
]

const defaultAlerts: SmartAlert[] = [
  { id: 'SA-101', title: 'Traffic Surge Predicted', detail: 'AI recommends detour activation at Outer Ring Road.', severity: 'high', confidence: 0.94 },
  { id: 'SA-102', title: 'AQI Alert', detail: 'AQI forecast above 140 in Sector 6 tomorrow.', severity: 'medium', confidence: 0.89 },
  { id: 'SA-103', title: 'Emergency Readiness', detail: 'Standby rapid response units near the stadium.', severity: 'low', confidence: 0.91 },
]

const defaultRecommendations: Recommendation[] = [
  { id: 'R001', category: 'traffic', priority: 'high', action: 'Activate smart routing for peak flows', impact: 'Reduce congestion by 18%' },
  { id: 'R002', category: 'energy', priority: 'medium', action: 'Enable adaptive LED dimming', impact: 'Save 12% grid load' },
  { id: 'R003', category: 'pollution', priority: 'medium', action: 'Deploy air quality sprayers in Sector 2', impact: 'Lower PM2.5 by 9%' },
]

const defaultAccidentRisk: AccidentRisk = {
  zone: 'Central Corridor',
  riskScore: 0.72,
  category: 'Medium',
  predictedIncidents: 4,
  confidence: 0.88,
  advice: 'Boost patrols and adjust signal timing near schools.',
}

const defaultEmergency: EmergencyProbability = {
  zone: 'Core Command',
  probability: 0.18,
  category: 'Low',
  confidence: 0.91,
  recommendation: 'Maintain readiness and monitor crowd clusters.',
}

const defaultLiveMetrics: LiveMetrics = {
  traffic: 58,
  aqi: 126,
  emergencies: 3,
  energy: 4.1,
  crowdDensity: 68,
  confidence: 0.91,
}

const defaultCrowdForecast: CrowdPoint[] = [
  { zone: 'Downtown', density: 78, confidence: 0.9 },
  { zone: 'Metro Hub', density: 66, confidence: 0.88 },
  { zone: 'Stadium', density: 82, confidence: 0.86 },
  { zone: 'Tech Park', density: 54, confidence: 0.91 },
  { zone: 'Market', density: 72, confidence: 0.87 },
]

const defaultEnergyForecast: EnergyPoint[] = [
  { time: '00:00', predicted_mw: 3.2, optimization_saving: 14 },
  { time: '04:00', predicted_mw: 2.9, optimization_saving: 18 },
  { time: '08:00', predicted_mw: 4.3, optimization_saving: 9 },
  { time: '12:00', predicted_mw: 4.8, optimization_saving: 11 },
  { time: '18:00', predicted_mw: 5.1, optimization_saving: 13 },
]

export default function AIAnalytics() {
  const [trafficForecast, setTrafficForecast] = useState<TrafficPoint[]>(defaultTraffic)
  const [aqiForecast, setAqiForecast] = useState<AqiPoint[]>(defaultAqi)
  const [futureTrends, setFutureTrends] = useState<TrendPoint[]>(defaultTrends)
  const [heatmapData, setHeatmapData] = useState<HeatmapZone[]>(defaultHeatmap)
  const [smartAlerts, setSmartAlerts] = useState<SmartAlert[]>(defaultAlerts)
  const [recommendations, setRecommendations] = useState<Recommendation[]>(defaultRecommendations)
  const [accidentRisk, setAccidentRisk] = useState<AccidentRisk>(defaultAccidentRisk)
  const [emergencyProbability, setEmergencyProbability] = useState<EmergencyProbability>(defaultEmergency)
  const [liveMetrics, setLiveMetrics] = useState<LiveMetrics>(defaultLiveMetrics)
  const [crowdForecast, setCrowdForecast] = useState<CrowdPoint[]>(defaultCrowdForecast)
  const [energyForecast, setEnergyForecast] = useState<EnergyPoint[]>(defaultEnergyForecast)
  const [loading, setLoading] = useState(true)
  const { socket, joinRoom, leaveRoom, on, off, isConnected } = useSocket()

  const metricCards = [
    { label: 'Traffic Congestion', value: `${liveMetrics.traffic}%`, icon: TrendingUp, classes: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300' },
    { label: 'AQI Forecast', value: `${liveMetrics.aqi}`, icon: Sparkles, classes: 'border-amber-500/20 bg-amber-500/10 text-amber-300' },
    { label: 'Accident Risk', value: `${Math.round(accidentRisk.riskScore * 100)}%`, icon: AlertTriangle, classes: 'border-rose-500/20 bg-rose-500/10 text-rose-300' },
    { label: 'Crowd Density', value: `${liveMetrics.crowdDensity}%`, icon: Users, classes: 'border-violet-500/20 bg-violet-500/10 text-violet-300' },
    { label: 'Energy Demand', value: `${liveMetrics.energy} MW`, icon: Cpu, classes: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300' },
    { label: 'Emergency Probability', value: `${Math.round(emergencyProbability.probability * 100)}%`, icon: Bell, classes: 'border-orange-500/20 bg-orange-500/10 text-orange-300' },
    { label: 'AI Confidence', value: `${Math.round(liveMetrics.confidence * 100)}%`, icon: ShieldCheck, classes: 'border-sky-500/20 bg-sky-500/10 text-sky-300' },
  ]

  const loadDashboard = async () => {
    setLoading(true)
    try {
      const [insightRes, trafficRes, aqiRes, riskRes, emergencyRes, trendRes, heatmapRes, alertRes, recoRes, crowdRes, energyRes] = await Promise.all([
        aiService.getAIInsights(),
        aiService.getTrafficPrediction(),
        aiService.getAqiForecast(),
        aiService.getAccidentRiskPrediction(),
        aiService.getEmergencyProbability(),
        aiService.getFutureTrendAnalytics(),
        aiService.getPredictiveHeatmap(),
        aiService.getSmartAlerts(),
        aiService.getRecommendations(),
        aiService.getCrowdDensityForecast(),
        aiService.getEnergyConsumptionForecast(),
      ])

      if (insightRes?.data?.recommendations) {
        setRecommendations(insightRes.data.recommendations)
      }

      if (trafficRes?.data) {
        setTrafficForecast(trafficRes.data)
      }
      if (aqiRes?.data) {
        setAqiForecast(aqiRes.data)
      }
      if (riskRes?.data) {
        setAccidentRisk(riskRes.data)
      }
      if (emergencyRes?.data) {
        setEmergencyProbability(emergencyRes.data)
      }
      if (trendRes?.data) {
        setFutureTrends(trendRes.data)
      }
      if (heatmapRes?.data) {
        setHeatmapData(heatmapRes.data)
      }
      if (alertRes?.data) {
        setSmartAlerts(alertRes.data)
      }
      if (recoRes?.data) {
        setRecommendations(recoRes.data)
      }
      if (crowdRes?.data) {
        setCrowdForecast(crowdRes.data)
      }
      if (energyRes?.data) {
        setEnergyForecast(energyRes.data)
      }
    } catch (error) {
      console.error('AI dashboard load failed:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  useEffect(() => {
    if (!socket) return
    joinRoom('analytics')

    const handlePredictionUpdate = (data: Partial<LiveMetrics>) => {
      setLiveMetrics((prev) => ({
        ...prev,
        traffic: data.traffic ?? prev.traffic,
        aqi: data.aqi ?? prev.aqi,
        emergencies: data.emergencies ?? prev.emergencies,
        energy: data.energy ?? prev.energy,
        crowdDensity: data.crowdDensity ?? prev.crowdDensity,
        confidence: data.confidence ?? prev.confidence,
      }))
    }

    const handleSmartAlert = (alert: SmartAlert) => {
      setSmartAlerts((prev) => [{ ...alert, id: alert.id || `SA-${Date.now()}` }, ...prev].slice(0, 6))
    }

    on('ai_prediction_update', handlePredictionUpdate)
    on('ai_alert', handleSmartAlert)

    return () => {
      off('ai_prediction_update', handlePredictionUpdate)
      off('ai_alert', handleSmartAlert)
      leaveRoom('analytics')
    }
  }, [socket, joinRoom, leaveRoom, on, off])

  const confidenceScore = useMemo(() => Math.round(liveMetrics.confidence * 100), [liveMetrics.confidence])

  return (
    <div className="p-6 space-y-6 text-white">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Command Center</p>
          <h1 className="text-4xl font-bold text-cyan-200">AI Prediction & Analytics</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Enterprise AI prediction center for congestion, pollution, emergencies, energy, crowd and trend forecasting.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-cyan-500/30 bg-slate-900/80 px-4 py-2 text-sm text-cyan-200">React 18 Ready</span>
          <span className={`rounded-full px-4 py-2 text-sm ${isConnected ? 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-300' : 'bg-rose-500/15 border border-rose-500/25 text-rose-300'}`}>
            {isConnected ? 'Realtime Connected' : 'Realtime Offline'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-7 gap-5">
        {metricCards.map((item) => {
          const Icon = item.icon
          return (
            <motion.div key={item.label} layout whileHover={{ y: -6 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5 shadow-[0_0_40px_rgba(14,165,233,0.08)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                </div>
                <div className={`rounded-2xl border ${item.classes} p-3`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2 rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Prediction timeline</p>
              <h2 className="text-2xl font-semibold text-white">Traffic congestion forecast</h2>
            </div>
            <div className="rounded-full border border-slate-700 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-400">Next 24 hours</div>
          </div>

          <div className="mt-6 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trafficForecast} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" unit="%" />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                <Legend verticalAlign="top" wrapperStyle={{ color: '#cbd5e1' }} />
                <Line type="monotone" dataKey="predicted_congestion" stroke="#38bdf8" strokeWidth={3} dot={{ r: 3, fill: '#38bdf8' }} name="Congestion" />
                <Line type="monotone" dataKey="predicted_speed" stroke="#f472b6" strokeWidth={3} dot={{ r: 3, fill: '#f472b6' }} name="Speed" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Peak congestion</p>
              <p className="mt-2 text-xl font-semibold text-white">{Math.max(...trafficForecast.map((item) => item.predicted_congestion))}%</p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Average confidence</p>
              <p className="mt-2 text-xl font-semibold text-white">{Math.round((trafficForecast.reduce((sum, item) => sum + item.confidence, 0) / trafficForecast.length) * 100)}%</p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Model</p>
              <p className="mt-2 text-xl font-semibold text-white">LSTM Ensemble</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Population heatmap</p>
              <h2 className="text-2xl font-semibold text-white">Predictive risk zones</h2>
            </div>
            <Sparkles className="h-6 w-6 text-cyan-300" />
          </div>

          <div className="mt-6 grid gap-4">
            {heatmapData.map((zone) => (
              <div key={zone.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{zone.label}</p>
                    <p className="text-slate-500 text-sm">Predicted risk zone</p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{Math.round(zone.risk * 100)}%</span>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full" style={{ width: `${Math.round(zone.risk * 100)}%`, background: zone.color }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2 rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Forecast trend</p>
              <h2 className="text-2xl font-semibold text-white">AQI & predictive confidence</h2>
            </div>
            <div className="rounded-3xl border border-slate-700 px-3 py-2 text-sm text-slate-400">Confidence {confidenceScore}%</div>
          </div>

          <div className="mt-6 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aqiForecast} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                <Area type="monotone" dataKey="predicted_aqi" stroke="#f59e0b" fill="url(#aqiGradient)" name="AQI" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Highest AQI</p>
              <p className="mt-2 text-xl font-semibold text-white">{Math.max(...aqiForecast.map((item) => item.predicted_aqi))}</p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Predicted PM2.5</p>
              <p className="mt-2 text-xl font-semibold text-white">{aqiForecast[0]?.predicted_pm25 ?? 0} ug/m3</p>
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
              <p className="text-sm text-slate-400">Air quality outlook</p>
              <p className="mt-2 text-xl font-semibold text-white">{aqiForecast[0]?.category || 'Moderate'}</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Smart alerts</p>
              <h2 className="text-2xl font-semibold text-white">AI alert stream</h2>
            </div>
            <Zap className="h-6 w-6 text-amber-300" />
          </div>

          <div className="mt-6 space-y-4">
            {smartAlerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{alert.title}</p>
                    <p className="mt-2 text-sm text-slate-400">{alert.detail}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${alert.severity === 'high' ? 'bg-rose-500/15 text-rose-300' : alert.severity === 'medium' ? 'bg-amber-500/15 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'}`}>{alert.severity}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-slate-400 text-sm">
                  <span>Confidence {Math.round(alert.confidence * 100)}%</span>
                  <span>{alert.id}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-3 rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Future trend analytics</p>
              <h2 className="text-2xl font-semibold text-white">Predictive trend score</h2>
            </div>
            <div className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">AI Ensemble Model</div>
          </div>

          <div className="mt-6 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={futureTrends} margin={{ top: 14, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="period" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="value" fill="#38bdf8" radius={[8, 8, 0, 0]} name="Trend Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Action engine</p>
              <h2 className="text-2xl font-semibold text-white">AI recommendations</h2>
            </div>
            <BarChart3 className="h-6 w-6 text-cyan-300" />
          </div>

          <div className="mt-6 space-y-4">
            {recommendations.slice(0, 5).map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{item.action}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.impact}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.category}</p>
                    <p className="mt-1 text-xs text-slate-300">{item.priority}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Crowd intelligence</p>
              <h2 className="text-2xl font-semibold text-white">Density forecast by zone</h2>
            </div>
            <Users className="h-6 w-6 text-violet-300" />
          </div>

          <div className="mt-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crowdForecast} margin={{ top: 14, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="zone" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" unit="%" />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="density" fill="#a78bfa" radius={[8, 8, 0, 0]} name="Density" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Resource optimization</p>
              <h2 className="text-2xl font-semibold text-white">Energy demand prediction</h2>
            </div>
            <Activity className="h-6 w-6 text-emerald-300" />
          </div>

          <div className="mt-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energyForecast} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                <Legend verticalAlign="top" wrapperStyle={{ color: '#cbd5e1' }} />
                <Line type="monotone" dataKey="predicted_mw" stroke="#34d399" strokeWidth={3} dot={{ r: 3, fill: '#34d399' }} name="Demand MW" />
                <Line type="monotone" dataKey="optimization_saving" stroke="#38bdf8" strokeWidth={3} dot={{ r: 3, fill: '#38bdf8' }} name="Savings %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Risk summary</p>
            <h2 className="text-2xl font-semibold text-white">Accident + emergency analysis</h2>
          </div>
          <div className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">Updated live</div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">Accident risk zone</p>
                <p className="mt-2 text-lg font-semibold text-white">{accidentRisk.zone}</p>
              </div>
              <div className="rounded-2xl bg-rose-500/10 px-3 py-1 text-sm text-rose-200">{accidentRisk.category}</div>
            </div>
            <div className="mt-5 space-y-2 text-slate-400 text-sm">
              <p>Predicted incidents: {accidentRisk.predictedIncidents}</p>
              <p>Confidence: {Math.round(accidentRisk.confidence * 100)}%</p>
              <p>{accidentRisk.advice}</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">Emergency probability</p>
                <p className="mt-2 text-lg font-semibold text-white">{emergencyProbability.zone}</p>
              </div>
              <div className="rounded-2xl bg-amber-500/10 px-3 py-1 text-sm text-amber-200">{emergencyProbability.category}</div>
            </div>
            <div className="mt-5 space-y-2 text-slate-400 text-sm">
              <p>Probability: {Math.round(emergencyProbability.probability * 100)}%</p>
              <p>Confidence: {Math.round(emergencyProbability.confidence * 100)}%</p>
              <p>{emergencyProbability.recommendation}</p>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="rounded-3xl border border-cyan-500/20 bg-black/30 p-6 text-center text-slate-300">Loading AI prediction center...</div>
      )}
    </div>
  )
}