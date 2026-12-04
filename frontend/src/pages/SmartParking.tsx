import React from 'react'

import {
  ParkingSquare,
  Car,
  AlertTriangle,
  Cpu,
  Activity,
  Camera,
  Bell,
  ShieldAlert,
  MapPinned,
  Navigation,
  CreditCard,
  BatteryCharging,
  Trees,
  Radio,
  Mic,
  CloudRain,
  ScanFace,
} from 'lucide-react'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

import 'leaflet/dist/leaflet.css'

const occupancyData = [
  { hour: '6AM', cars: 20 },
  { hour: '9AM', cars: 70 },
  { hour: '12PM', cars: 95 },
  { hour: '3PM', cars: 78 },
  { hour: '6PM', cars: 110 },
]

const revenueData = [
  { zone: 'Mall', revenue: 4200 },
  { zone: 'Airport', revenue: 6200 },
  { zone: 'City', revenue: 5100 },
]

const parkingDistribution = [
  { name: 'Available', value: 40 },
  { name: 'Occupied', value: 45 },
  { name: 'Reserved', value: 15 },
]

const COLORS = ['#22c55e', '#ef4444', '#facc15']

const parkingSlots = [
  {
    slot: 'A-22',
    status: 'Available',
    color: 'bg-green-500',
  },
  {
    slot: 'B-18',
    status: 'Reserved',
    color: 'bg-yellow-500',
  },
  {
    slot: 'C-10',
    status: 'Occupied',
    color: 'bg-red-500',
  },
  {
    slot: 'E-4',
    status: 'EV Charging',
    color: 'bg-cyan-500',
  },
]

const alerts = [
  'Illegal parking detected',
  'Parking zone full',
  'VIP arrival alert',
  'Emergency vehicle route enabled',
  'Sensor failure detected',
]

const aiRecommendations = [
  'Open additional parking in Zone C',
  'Redirect vehicles to Mall Parking',
  'Enable overflow parking',
  'Activate dynamic pricing',
]

export default function SmartParkingSystem() {

  return (

    <div className="min-h-screen bg-[#020617] text-white p-6">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex items-center justify-between mb-10">

        <div>

          <h1 className="text-6xl font-bold text-cyan-400">
            Smart Parking System
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            AI-powered intelligent parking & vehicle space optimization
          </p>

        </div>

        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-5 py-3 rounded-2xl">

          <Radio className="text-green-400 animate-pulse" />

          <span className="text-green-400 font-semibold">
            Parking Network Active
          </span>

        </div>

      </div>

      {/* ================================================= */}
      {/* TOP CARDS */}
      {/* ================================================= */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <ParkingSquare className="w-12 h-12 text-cyan-400 mb-5" />

          <h2 className="text-5xl font-bold">
            4,820
          </h2>

          <p className="text-slate-400 mt-3">
            Total Parking Slots
          </p>

        </div>

        <div className="bg-slate-900 border border-green-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <Car className="w-12 h-12 text-green-400 mb-5" />

          <h2 className="text-5xl font-bold">
            1,240
          </h2>

          <p className="text-slate-400 mt-3">
            Available Slots
          </p>

        </div>

        <div className="bg-slate-900 border border-red-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <AlertTriangle className="w-12 h-12 text-red-400 mb-5 animate-pulse" />

          <h2 className="text-5xl font-bold">
            7
          </h2>

          <p className="text-slate-400 mt-3">
            Congestion Alerts
          </p>

        </div>

        <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-6 hover:scale-105 transition">

          <Cpu className="w-12 h-12 text-yellow-400 mb-5" />

          <h2 className="text-5xl font-bold">
            96%
          </h2>

          <p className="text-slate-400 mt-3">
            AI Allocation Accuracy
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* LIVE PARKING SLOT MONITORING */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-8">

          <ParkingSquare className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Live Parking Slot Monitoring
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-6">

          {parkingSlots.map((slot, index) => (

            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-5 border border-slate-700"
            >

              <div className={`w-5 h-5 rounded-full ${slot.color} mb-4`} />

              <h2 className="text-2xl font-bold">
                Slot {slot.slot}
              </h2>

              <p className="text-slate-400 mt-3">
                {slot.status}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* ================================================= */}
      {/* AI PARKING ANALYTICS */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-slate-900 border border-green-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Activity className="text-green-400" />

            <h2 className="text-3xl font-bold">
              AI Parking Analytics
            </h2>

          </div>

          <div className="space-y-4">

            <div className="bg-slate-800 rounded-2xl p-4">
              Peak parking hours detected
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Congestion prediction active
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Revenue prediction optimized
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Mall Zone congestion probability: 82%
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              AI suggests opening overflow parking
            </div>

          </div>

        </div>

        {/* VEHICLE DETECTION */}

        <div className="bg-slate-900 border border-red-500/20 rounded-3xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <Camera className="text-red-400" />

            <h2 className="text-3xl font-bold">
              Smart Vehicle Detection
            </h2>

          </div>

          <div className="space-y-4">

            <div className="bg-slate-800 rounded-2xl p-4">
              Number plate recognition active
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Illegal parking detection enabled
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Wrong-side parking alert detected
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              VIP vehicle tracking active
            </div>

            <div className="bg-slate-800 rounded-2xl p-4">
              Stolen vehicle alert enabled
            </div>

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* LIVE MAP */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <MapPinned className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            Live Parking Map
          </h2>

        </div>

        <div className="rounded-3xl overflow-hidden">

          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={13}
            className="h-[600px] w-full"
          >

            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[12.9716, 77.5946]}>
              <Popup>Available Parking Slots</Popup>
            </Marker>

            <Marker position={[12.9816, 77.6046]}>
              <Popup>EV Charging Station</Popup>
            </Marker>

            <Marker position={[12.9616, 77.5846]}>
              <Popup>Congestion Hotspot</Popup>
            </Marker>

          </MapContainer>

        </div>

      </div>

      {/* ================================================= */}
      {/* SMART NAVIGATION */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-green-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Navigation className="text-green-400" />

          <h2 className="text-3xl font-bold">
            Smart Navigation System
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">
            Nearest Slot → B-22
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Cheapest Slot → A-14
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            EV Slot → E-4
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Distance → 120m
          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* RESERVATION SYSTEM */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <CreditCard className="text-yellow-400" />

          <h2 className="text-3xl font-bold">
            Parking Reservation System
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">
            Online Booking Enabled
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Digital QR Ticket Generated
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Auto Entry System Active
          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* CHARTS */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* LINE */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-cyan-500/20">

          <h2 className="text-2xl font-bold mb-6">
            Parking Occupancy
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={occupancyData}>

              <XAxis dataKey="hour" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="cars"
                stroke="#22c55e"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* PIE */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-green-500/20">

          <h2 className="text-2xl font-bold mb-6">
            Parking Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={parkingDistribution}
                dataKey="value"
                outerRadius={100}
              >

                {parkingDistribution.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* BAR */}

        <div className="bg-slate-900 rounded-3xl p-6 border border-yellow-500/20">

          <h2 className="text-2xl font-bold mb-6">
            Revenue Analytics
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={revenueData}>

              <XAxis dataKey="zone" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="revenue"
                fill="#22c55e"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ================================================= */}
      {/* EV CHARGING */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <BatteryCharging className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            EV Charging Management
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">
            EV Station → E-22
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Battery Status → 72%
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Charging Time → 18 mins
          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* ALERTS */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-red-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Bell className="text-red-400" />

          <h2 className="text-3xl font-bold">
            Parking Alerts & Notifications
          </h2>

        </div>

        <div className="space-y-4">

          {alerts.map((alert, index) => (

            <div
              key={index}
              className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 animate-pulse"
            >

              {alert}

            </div>

          ))}

        </div>

      </div>

      {/* ================================================= */}
      {/* SECURITY */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-red-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <ShieldAlert className="text-red-400" />

          <h2 className="text-3xl font-bold">
            Smart Security System
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">
            CCTV Monitoring
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Face Detection
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Vehicle Tracking
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Suspicious Activity Alerts
          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* PAYMENTS */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-green-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <CreditCard className="text-green-400" />

          <h2 className="text-3xl font-bold">
            Parking Payment System
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">
            UPI Payments
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            QR Scan
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Digital Receipt
          </div>

          <div className="bg-slate-800 rounded-2xl p-5">
            Subscription Parking
          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* SUSTAINABILITY */}
      {/* ================================================= */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Trees className="mx-auto text-green-400 mb-4" />

          <h2 className="text-3xl font-bold">
            2.4 Tons
          </h2>

          <p className="text-slate-400 mt-2">
            CO₂ Saved
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Trees className="mx-auto text-green-400 mb-4" />

          <h2 className="text-3xl font-bold">
            32%
          </h2>

          <p className="text-slate-400 mt-2">
            Fuel Savings
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Activity className="mx-auto text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">
            18%
          </h2>

          <p className="text-slate-400 mt-2">
            Reduced Traffic
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-6 text-center">

          <Cpu className="mx-auto text-yellow-400 mb-4" />

          <h2 className="text-3xl font-bold">
            94%
          </h2>

          <p className="text-slate-400 mt-2">
            Green Mobility Score
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* AI RECOMMENDATIONS */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-6 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Cpu className="text-cyan-400" />

          <h2 className="text-3xl font-bold">
            AI Recommendation Panel
          </h2>

        </div>

        <div className="space-y-4">

          {aiRecommendations.map((item, index) => (

            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-4"
            >

              {item}

            </div>

          ))}

        </div>

      </div>

      {/* ================================================= */}
      {/* EXTRA FEATURES */}
      {/* ================================================= */}

      <div className="bg-slate-900 border border-yellow-500/20 rounded-3xl p-6">

        <div className="flex items-center gap-3 mb-8">

          <Cpu className="text-yellow-400" />

          <h2 className="text-3xl font-bold">
            Advanced Smart Features
          </h2>

        </div>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-800 rounded-2xl p-5">

            <Car className="text-cyan-400 mb-4" />

            <h2 className="text-xl font-bold mb-2">
              Autonomous Parking
            </h2>

            <p className="text-slate-400">
              AI automatically parks vehicles.
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-5">

            <Mic className="text-green-400 mb-4" />

            <h2 className="text-xl font-bold mb-2">
              Voice Assistant
            </h2>

            <p className="text-slate-400">
              “Find nearest available parking”
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-5">

            <CloudRain className="text-blue-400 mb-4" />

            <h2 className="text-xl font-bold mb-2">
              Weather Integration
            </h2>

            <p className="text-slate-400">
              Indoor parking suggested during rain.
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-5">

            <ShieldAlert className="text-red-400 mb-4" />

            <h2 className="text-xl font-bold mb-2">
              Emergency Mode
            </h2>

            <p className="text-slate-400">
              Instant reserved route for emergency vehicles.
            </p>

          </div>

        </div>

      </div>

    </div>

  )

}