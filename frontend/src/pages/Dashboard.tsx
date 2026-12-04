import { useState, useEffect } from 'react'
import { socket } from "../services/socketService";
import { motion } from 'framer-motion'
import { useSocket } from '@/context/SocketContext'
import { useNotifications } from '@/context/NotificationContext'
import {
  TrafficCone,
  Wind,
  AlertTriangle,
  Bus,
  Zap,
  Droplets,
  Trash2,
  ParkingSquare,
  Users,
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  MapPin,
  Shield,
  Cpu,
  Eye,
  Car,
  Flame,
  HeartPulse,
  TreePine,
  Wifi,
  Server,
  Database,
  Brain,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

// Mock data generators
const generateTrafficData = () => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    vehicles: Math.floor(Math.random() * 5000) + 2000,
    congestion: Math.floor(Math.random() * 100),
    speed: Math.floor(Math.random() * 60) + 20,
  }))
}

const generatePollutionData = () => {
  return Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    aqi: Math.floor(Math.random() * 200) + 50,
    pm25: Math.floor(Math.random() * 100) + 20,
    co2: Math.floor(Math.random() * 500) + 300,
  }))
}

const generateEmergencyData = () => [
  { type: 'Medical', count: 12, color: '#ef4444' },
  { type: 'Fire', count: 5, color: '#f97316' },
  { type: 'Police', count: 8, color: '#3b82f6' },
  { type: 'Disaster', count: 2, color: '#8b5cf6' },
]

const generateTransportData = () => {
  return Array.from({ length: 12 }, (_, i) => ({
    hour: `${i * 2}:00`,
    buses: Math.floor(Math.random() * 200) + 100,
    metro: Math.floor(Math.random() * 150) + 80,
    passengers: Math.floor(Math.random() * 5000) + 2000,
  }))
}

const statCards = [
  { title: 'Active Vehicles', value: '24,583', change: '+12%', icon: Car, color: 'cyan', trend: 'up' },
  { title: 'Traffic Congestion', value: '34%', change: '-8%', icon: TrafficCone, color: 'orange', trend: 'down' },
  { title: 'AQI Index', value: '142', change: '+5%', icon: Wind, color: 'yellow', trend: 'up' },
  { title: 'Active Emergencies', value: '7', change: '-2', icon: AlertTriangle, color: 'red', trend: 'down' },
  { title: 'Energy Usage', value: '4.2 GW', change: '+3%', icon: Zap, color: 'green', trend: 'up' },
  { title: 'Water Flow', value: '12.5 ML', change: '-1%', icon: Droplets, color: 'blue', trend: 'down' },
  { title: 'Waste Collected', value: '8.3 Tons', change: '+15%', icon: Trash2, color: 'purple', trend: 'up' },
  { title: 'Parking Occupancy', value: '78%', change: '+4%', icon: ParkingSquare, color: 'pink', trend: 'up' },
]

const widgetColorClasses: Record<string, { bg: string; text: string }> = {
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-400' },
  cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400' },
  green: { bg: 'bg-green-500/10', text: 'text-green-400' },
  orange: { bg: 'bg-orange-500/10', text: 'text-orange-400' },
  pink: { bg: 'bg-pink-500/10', text: 'text-pink-400' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400' },
  red: { bg: 'bg-red-500/10', text: 'text-red-400' },
  yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-400' },
}

const systemStatus = [
  { name: 'Traffic AI', status: 'Operational', uptime: '99.9%', icon: TrafficCone, color: 'green' },
  { name: 'Emergency Response', status: 'Active', uptime: '100%', icon: HeartPulse, color: 'green' },
  { name: 'CCTV Network', status: 'Online', uptime: '98.5%', icon: Eye, color: 'green' },
  { name: 'Pollution Sensors', status: 'Active', uptime: '99.2%', icon: Wind, color: 'green' },
  { name: 'Power Grid', status: 'Stable', uptime: '99.8%', icon: Zap, color: 'green' },
  { name: 'Water System', status: 'Normal', uptime: '99.5%', icon: Droplets, color: 'green' },
  { name: 'Transport Network', status: 'Running', uptime: '98.9%', icon: Bus, color: 'green' },
  { name: 'AI Engine', status: 'Processing', uptime: '99.7%', icon: Brain, color: 'cyan' },
]

const recentAlerts = [
  { id: 1, type: 'emergency', title: 'Traffic Accident', location: 'MG Road Junction', time: '2 min ago', severity: 'high' },
  { id: 2, type: 'warning', title: 'High Pollution Alert', location: 'Industrial Zone', time: '5 min ago', severity: 'medium' },
  { id: 3, type: 'info', title: 'Signal Optimization Complete', location: 'City Center', time: '12 min ago', severity: 'low' },
  { id: 4, type: 'emergency', title: 'Fire Alert', location: 'Sector 7', time: '18 min ago', severity: 'critical' },
  { id: 5, type: 'warning', title: 'Water Pressure Drop', location: 'Zone B', time: '25 min ago', severity: 'medium' },
]

type LiveCityData = {
  vehicles: number
  traffic: number
  aqi: number
}

export default function Dashboard() {
  const [liveData, setLiveData] = useState<LiveCityData>({
    vehicles: 24583,
    traffic: 34,
    aqi: 142,
  });

  useEffect(() => {
    socket.on("city_update", (data: Partial<LiveCityData>) => {
      setLiveData((current) => ({
        vehicles: data.vehicles ?? current.vehicles,
        traffic: data.traffic ?? current.traffic,
        aqi: data.aqi ?? current.aqi,
      }));
    });

    return () => {
      socket.off("city_update");
    };
  }, []);
  const [trafficData] = useState(generateTrafficData())
  const [pollutionData] = useState(generatePollutionData())
  const [emergencyData] = useState(generateEmergencyData())
  const [transportData] = useState(generateTransportData())
  const [liveStats, setLiveStats] = useState(statCards)
  const { on } = useSocket()
  const { addNotification } = useNotifications()
  const displayStats = liveStats.map((stat) => {
    if (stat.title === 'Active Vehicles') {
      return { ...stat, value: liveData.vehicles.toLocaleString() }
    }

    if (stat.title === 'Traffic Congestion') {
      return { ...stat, value: `${liveData.traffic}%` }
    }

    if (stat.title === 'AQI Index') {
      return { ...stat, value: String(liveData.aqi) }
    }

    return stat
  })

  useEffect(() => {
    const handleLiveUpdate = (data: any) => {
      setLiveStats(prev => prev.map(stat => {
        if (stat.title === 'Active Vehicles') {
          return { ...stat, value: data.vehicleCount?.toLocaleString() || stat.value }
        }
        if (stat.title === 'Traffic Congestion') {
          return { ...stat, value: `${data.congestionLevel}%` || stat.value }
        }
        return stat
      }))
    }

    on('traffic_update', handleLiveUpdate)
    on('emergency_alert', (data) => {
      addNotification({
        type: 'emergency',
        title: data.title,
        message: data.message,
      })
    })
  }, [on, addNotification])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-white">City Command Center</h1>
          <p className="text-sm text-gray-500">Real-time urban intelligence dashboard</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-green-400 font-medium">All Systems Operational</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Wifi className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-cyan-400 font-medium">Live Data Stream</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayStats.map((stat, index) => {
          const Icon = stat.icon
          const isPositive = stat.trend === 'up'
          const colorClasses = widgetColorClasses[stat.color] ?? widgetColorClasses.cyan

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-panel p-4 card-hover"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${colorClasses.bg}`}>
                  <Icon className={`w-5 h-5 ${colorClasses.text}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <p className="text-xs text-gray-500 mt-1">{stat.title}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Traffic Flow Analysis</h3>
              <p className="text-xs text-gray-500">24-hour vehicle movement pattern</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-500" />
              <span className="text-xs text-gray-400">Vehicles</span>
              <span className="w-3 h-3 rounded-full bg-purple-500 ml-2" />
              <span className="text-xs text-gray-400">Congestion</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCongestion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a2e',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                    color: '#e2e8f0',
                  }}
                />
                <Area type="monotone" dataKey="vehicles" stroke="#06b6d4" fillOpacity={1} fill="url(#colorVehicles)" strokeWidth={2} />
                <Area type="monotone" dataKey="congestion" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorCongestion)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pollution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Environmental Monitoring</h3>
              <p className="text-xs text-gray-500">Weekly pollution trends</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-xs text-gray-400">AQI</span>
              <span className="w-3 h-3 rounded-full bg-red-500 ml-2" />
              <span className="text-xs text-gray-400">PM2.5</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pollutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a2e',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                    color: '#e2e8f0',
                  }}
                />
                <Bar dataKey="aqi" fill="#eab308" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pm25" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Emergency Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Emergency Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emergencyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {emergencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a2e',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                    color: '#e2e8f0',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {emergencyData.map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-400">{item.type}: {item.count}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
          <div className="space-y-3">
            {systemStatus.map((system) => {
              const Icon = system.icon
              const colorClasses = widgetColorClasses[system.color] ?? widgetColorClasses.green
              return (
                <div key={system.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${colorClasses.bg}`}>
                      <Icon className={`w-4 h-4 ${colorClasses.text}`} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-300">{system.name}</p>
                      <p className="text-xs text-gray-500">{system.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-green-400 font-medium">{system.uptime}</p>
                    <p className="text-xs text-gray-600">Uptime</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Alerts</h3>
            <span className="text-xs text-cyan-400 cursor-pointer hover:text-cyan-300">View All</span>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border-l-2 ${
                  alert.severity === 'critical'
                    ? 'border-red-500 bg-red-500/5'
                    : alert.severity === 'high'
                    ? 'border-orange-500 bg-orange-500/5'
                    : alert.severity === 'medium'
                    ? 'border-yellow-500 bg-yellow-500/5'
                    : 'border-cyan-500 bg-cyan-500/5'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-300 font-medium">{alert.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-500">{alert.location}</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-600">{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Transport Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-panel p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Public Transport Analytics</h3>
            <p className="text-xs text-gray-500">Real-time passenger flow and vehicle tracking</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Bus className="w-4 h-4 text-cyan-400" />
              <span className="text-xs text-gray-400">Buses: 245 Active</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-gray-400">Metro: 18 Lines</span>
            </div>
          </div>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={transportData}>
              <defs>
                <linearGradient id="colorBuses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorMetro" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" stroke="#475569" fontSize={12} />
              <YAxis stroke="#475569" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a2e',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  borderRadius: '8px',
                  color: '#e2e8f0',
                }}
              />
              <Area type="monotone" dataKey="buses" stroke="#06b6d4" fill="url(#colorBuses)" strokeWidth={2} />
              <Area type="monotone" dataKey="metro" stroke="#8b5cf6" fill="url(#colorMetro)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}
