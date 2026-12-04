import { ReactNode, useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import {
  Map,
  Activity,
  AlertTriangle,
  Car,
  Camera,
  Plane,
  CloudRain,
  ParkingCircle,
  Siren,
  Download,
  Cpu,
  Radio,
  Waves,
  Shield,
  Zap,
  Bell,
  Search,
  Globe,
  Mic,
  ScanLine,
  Navigation,
  BatteryCharging,
} from 'lucide-react'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  Polyline,
} from 'react-leaflet'

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const redIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [34, 34],
})

const greenIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/149/149060.png',
  iconSize: [34, 34],
})

const yellowIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/252/252025.png',
  iconSize: [34, 34],
})

const droneIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/744/744465.png',
  iconSize: [36, 36],
})

export default function LiveMap() {
  const navigate = useNavigate()
  const [activeLayer, setActiveLayer] = useState('traffic')
  const [theme, setTheme] = useState('dark')
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [showVehicles, setShowVehicles] = useState(true)
  const [showAlerts, setShowAlerts] = useState(true)
  const [aiHealth, setAiHealth] = useState(98)

  useEffect(() => {
    const interval = setInterval(() => {
      setAiHealth(prev =>
        prev > 99 ? 96 : prev + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const triggerAction = (action: string) => {
    alert(`${action} Activated`)
  }

  return (
    <div className={`min-h-screen p-6 transition-all duration-500 ${
      theme === 'dark'
        ? 'bg-[#020817] text-white'
        : 'bg-slate-100 text-black'
    }`}>

      {/* HEADER */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-5xl font-black text-cyan-400">
            MetroSphere LIVE GIS
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Enterprise AI Smart-City Realtime Command Network
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="bg-cyan-500/20 border border-cyan-500/30 px-5 py-3 rounded-2xl"
          >
            Toggle Theme
          </button>

          <button
            onClick={() => triggerAction('Analytics Export')}
            className="bg-green-500/20 border border-green-500/30 px-5 py-3 rounded-2xl flex items-center gap-2"
          >
            <Download />
            Export
          </button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-8">
        <div className="bg-slate-900/50 border border-cyan-500/20 rounded-2xl px-5 py-4 flex items-center gap-4">
          <Search className="text-cyan-400" />
          <input
            placeholder="Search live city systems..."
            className="bg-transparent outline-none w-full"
          />
          <Mic className="text-cyan-400" />
        </div>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 mb-8">
        <StatCard icon={<Radio />} title="GPS Accuracy" value="98%" onClick={() => navigate("/network")} />
        <StatCard icon={<Activity />} title="AI Sensors" value="182" onClick={() => navigate("/ai-health")} />
        <StatCard icon={<Plane />} title="Drone Fleet" value="24" onClick={() => navigate("/drone-surveillance")} />
        <StatCard icon={<AlertTriangle />} title="Critical Alerts" value="7" onClick={() => navigate("/alerts")} />
        <StatCard icon={<ParkingCircle />} title="Parking Slots" value="348" onClick={() => navigate("/smart-parking")} />
        <StatCard icon={<Cpu />} title="AI Health" value={`${aiHealth}%`} onClick={() => navigate("/ai-health")} />
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-8">
        <FilterButton
          active={activeLayer === 'traffic'}
          onClick={() => setActiveLayer('traffic')}
          text="Traffic"
        />
        <FilterButton
          active={activeLayer === 'pollution'}
          onClick={() => setActiveLayer('pollution')}
          text="Pollution"
        />
        <FilterButton
          active={activeLayer === 'drones'}
          onClick={() => setActiveLayer('drones')}
          text="Drones"
        />
        <FilterButton
          active={activeLayer === 'cctv'}
          onClick={() => setActiveLayer('cctv')}
          text="CCTV"
        />
        <FilterButton
          active={activeLayer === 'emergency'}
          onClick={() => setActiveLayer('emergency')}
          text="Emergency"
        />
        <FilterButton
          active={showHeatmap}
          onClick={() => setShowHeatmap(!showHeatmap)}
          text="Heatmap"
        />
        <FilterButton
          active={showVehicles}
          onClick={() => setShowVehicles(!showVehicles)}
          text="Vehicles"
        />
        <FilterButton
          active={showAlerts}
          onClick={() => setShowAlerts(!showAlerts)}
          text="Alerts"
        />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* MAP */}
        <div className="xl:col-span-3 bg-slate-900/40 border border-cyan-500/20 rounded-3xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Globe className="text-cyan-400" />
              Live AI City Map
            </h2>
            <div className="flex items-center gap-2 text-green-400">
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>
              LIVE
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-cyan-500/20">
            <MapContainer
              center={[12.9716, 77.5946]}
              zoom={12}
              style={{
                height: '750px',
                width: '100%',
              }}
            >
              <TileLayer
                attribution='OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* TRAFFIC */}
              {activeLayer === 'traffic' && (
                <>
                  <Marker
                    position={[12.9716, 77.5946]}
                    icon={redIcon}
                  >
                    <Popup>
                      Heavy Traffic Zone
                    </Popup>
                  </Marker>
                  <Polyline
                    positions={[
                      [12.9716,77.5946],
                      [12.9616,77.6046],
                    ]}
                    pathOptions={{
                      color:'red',
                    }}
                  />
                </>
              )}

              {/* POLLUTION */}
              {activeLayer === 'pollution' && (
                <>
                  <Circle
                    center={[12.976,77.61]}
                    radius={1000}
                    pathOptions={{
                      color:'yellow',
                      fillColor:'yellow',
                      fillOpacity:0.4,
                    }}
                  />
                  <Marker
                    position={[12.976,77.61]}
                    icon={yellowIcon}
                  >
                    <Popup>
                      AQI Critical
                    </Popup>
                  </Marker>
                </>
              )}

              {/* DRONES */}
              {activeLayer === 'drones' && (
                <>
                  <Marker
                    position={[12.961,77.61]}
                    icon={droneIcon}
                  >
                    <Popup>
                      Drone Surveillance Active
                    </Popup>
                  </Marker>
                  <Marker
                    position={[12.951,77.62]}
                    icon={droneIcon}
                  >
                    <Popup>
                      AI Drone Patrol
                    </Popup>
                  </Marker>
                </>
              )}

              {/* CCTV */}
              {activeLayer === 'cctv' && (
                <>
                  <Marker
                    position={[12.95,77.58]}
                    icon={greenIcon}
                  >
                    <Popup>
                      AI CCTV Camera
                    </Popup>
                  </Marker>
                  <Marker
                    position={[12.94,77.57]}
                    icon={greenIcon}
                  >
                    <Popup>
                      Face Recognition
                    </Popup>
                  </Marker>
                </>
              )}

              {/* EMERGENCY */}
              {activeLayer === 'emergency' && (
                <>
                  <Marker
                    position={[12.965,77.59]}
                    icon={redIcon}
                  >
                    <Popup>
                      Ambulance Tracking
                    </Popup>
                  </Marker>
                  <Polyline
                    positions={[
                      [12.965,77.59],
                      [12.955,77.61],
                    ]}
                    pathOptions={{
                      color:'cyan',
                    }}
                  />
                </>
              )}

              {/* HEATMAP */}
              {showHeatmap && (
                <>
                  <Circle
                    center={[12.956,77.58]}
                    radius={1200}
                    pathOptions={{
                      color:'red',
                      fillColor:'red',
                      fillOpacity:0.2,
                    }}
                  />
                  <Circle
                    center={[12.986,77.62]}
                    radius={900}
                    pathOptions={{
                      color:'orange',
                      fillColor:'orange',
                      fillOpacity:0.2,
                    }}
                  />
                </>
              )}

              {/* VEHICLES */}
              {showVehicles && (
                <>
                  <Marker
                    position={[12.968,77.59]}
                    icon={yellowIcon}
                  >
                    <Popup>
                      Emergency Vehicle
                    </Popup>
                  </Marker>
                  <Marker
                    position={[12.959,77.57]}
                    icon={greenIcon}
                  >
                    <Popup>
                      Police Patrol
                    </Popup>
                  </Marker>
                </>
              )}
            </MapContainer>
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="space-y-6">

          {/* ALERTS */}
          <Panel title="Realtime AI Alerts">
            <AlertBox
              text="Accident detected near MG Road"
              color="red"
            />
            <AlertBox
              text="VIP Route Activated"
              color="yellow"
            />
            <AlertBox
              text="Drone anomaly detected"
              color="green"
            />
            <AlertBox
              text="AQI Critical in Industrial Zone"
              color="cyan"
            />
          </Panel>

          {/* PREDICTIONS */}
          <Panel title="AI Predictions">
            <Prediction title="Traffic Growth" value="+18%" />
            <Prediction title="Rain Impact" value="Moderate" />
            <Prediction title="Accident Probability" value="72%" />
            <Prediction title="Fuel Waste" value="11%" />
          </Panel>

          {/* DRONE STATUS */}
          <Panel title="Drone Surveillance">
            <DroneStat title="Drone Alpha" value="Battery 82%" />
            <DroneStat title="Drone Beta" value="Scanning Active" />
            <DroneStat title="Drone Gamma" value="Route Monitoring" />
          </Panel>

          {/* COMMANDS */}
          <Panel title="AI Command Center">
            <button 
              onClick={() => navigate("/traffic-optimization")}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-2xl py-4 transition-all"
            >
              Optimize Traffic
            </button>
            <button 
              onClick={() => navigate("/emergency-route")}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-2xl py-4 transition-all"
            >
              Activate Emergency Route
            </button>
            <button 
              onClick={() => navigate("/drone-surveillance")}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-2xl py-4 transition-all"
            >
              Start Drone Scan
            </button>
            <button 
              onClick={() => navigate("/route-optimization")}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-2xl py-4 transition-all"
            >
              Enable AI Rerouting
            </button>
            <button 
              onClick={() => navigate("/security-ai")}
              className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-2xl py-4 transition-all"
            >
              Lock VIP Route
            </button>
          </Panel>

        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

  <div
    onClick={() => navigate("/vehicles")}
    className="cursor-pointer hover:scale-105 transition-all duration-300"
  >
    <BottomCard
      icon={<Car />}
      title="Tracked Vehicles"
      value="24,582"
    />
  </div>

  <div
    onClick={() => navigate("/emergency-route")}
    className="cursor-pointer hover:scale-105 transition-all duration-300"
  >
    <BottomCard
      icon={<Siren />}
      title="Emergency Units"
      value="38 Active"
    />
  </div>

  <div
    onClick={() => navigate("/security-ai")}
    className="cursor-pointer hover:scale-105 transition-all duration-300"
  >
    <BottomCard
      icon={<Shield />}
      title="Network Security"
      value="Secure"
    />
  </div>

  <div
    onClick={() => navigate("/ai-health")}
    className="cursor-pointer hover:scale-105 transition-all duration-300"
  >
    <BottomCard
      icon={<BatteryCharging />}
      title="Sensor Health"
      value="99.1%"
    />
  </div>

</div>

    </div>
  )
}

/* COMPONENTS */

interface StatCardProps {
  icon: ReactNode
  title: string
  value: string
  onClick: () => void
}

function StatCard({ icon, title, value, onClick }: StatCardProps) {
  return (
    <div 
      onClick={onClick} 
      className="bg-slate-900/40 border border-cyan-500/20 rounded-3xl p-5 cursor-pointer hover:scale-105 transition-all duration-300"
    >
      <div className="text-cyan-400 mb-4">
        {icon}
      </div>
      <h2 className="text-3xl font-bold">
        {value}
      </h2>
      <p className="text-slate-400 mt-2">
        {title}
      </p>
    </div>
  )
}

interface FilterButtonProps {
  active: boolean
  onClick: () => void
  text: string
}

function FilterButton({ active, onClick, text }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 rounded-2xl transition-all ${
        active
          ? 'bg-cyan-500 text-black'
          : 'bg-slate-900/40 border border-cyan-500/20'
      }`}
    >
      {text}
    </button>
  )
}

interface PanelProps {
  title: string
  children: ReactNode
}

function Panel({ title, children }: PanelProps) {
  return (
    <div className="bg-slate-900/40 border border-cyan-500/20 rounded-3xl p-5">
      <h2 className="text-2xl font-bold mb-5">
        {title}
      </h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  )
}

const alertColorClasses = {
  red: 'bg-red-500/20 border-red-500/30',
  yellow: 'bg-yellow-500/20 border-yellow-500/30',
  green: 'bg-green-500/20 border-green-500/30',
  cyan: 'bg-cyan-500/20 border-cyan-500/30',
}

type AlertColor = keyof typeof alertColorClasses

interface AlertBoxProps {
  text: string
  color: AlertColor
}

function AlertBox({ text, color }: AlertBoxProps) {
  return (
    <div className={`border rounded-2xl p-4 ${alertColorClasses[color]}`}>
      {text}
    </div>
  )
}

interface TextValueProps {
  title: string
  value: string
}

function Prediction({ title, value }: TextValueProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4 flex justify-between">
      <span>{title}</span>
      <span className="text-cyan-400 font-bold">
        {value}
      </span>
    </div>
  )
}

function DroneStat({ title, value }: TextValueProps) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <span>{title}</span>
        <span className="text-green-400">
          {value}
        </span>
      </div>
    </div>
  )
}

interface BottomCardProps {
  icon: ReactNode
  title: string
  value: string
}

function BottomCard({ icon, title, value }: BottomCardProps) {
  return (
    <div className="bg-slate-900/40 border border-cyan-500/20 rounded-3xl p-6">
      <div className="text-cyan-400 mb-4">
        {icon}
      </div>
      <h2 className="text-3xl font-bold">
        {value}
      </h2>
      <p className="text-slate-400 mt-2">
        {title}
      </p>
    </div>
  )
}
