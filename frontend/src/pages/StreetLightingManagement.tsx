import { useNavigate } from "react-router-dom";

import {
  Zap,
  AlertTriangle,
  Moon,
  Sun,
  Battery,
  Activity,
  Wifi,
  Camera,
  Lightbulb,
  Car,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import "leaflet/dist/leaflet.css";

export default function StreetLightingManagement() {

  const navigate = useNavigate();

  // =========================
  // CHART DATA
  // =========================

  const powerData = [
    { time: "6PM", usage: 20 },
    { time: "7PM", usage: 40 },
    { time: "8PM", usage: 60 },
    { time: "9PM", usage: 90 },
    { time: "10PM", usage: 70 },
    { time: "11PM", usage: 55 },
  ];

  const motionData = [
    { area: "Sector 1", motion: 20 },
    { area: "Sector 2", motion: 80 },
    { area: "Sector 3", motion: 45 },
    { area: "Sector 4", motion: 110 },
  ];

  // =========================
  // SMART POLES
  // =========================

  const poles = [
    {
      id: "Pole A12",
      status: "ON",
      brightness: "82%",
      power: "2.1 KW",
      motion: "Detected",
      ai: "ACTIVE",
      color: "#22c55e",
      lat: 28.6139,
      lng: 77.2090,
    },

    {
      id: "Pole B44",
      status: "DIMMED",
      brightness: "45%",
      power: "1.4 KW",
      motion: "None",
      ai: "ECO",
      color: "#eab308",
      lat: 28.6150,
      lng: 77.2120,
    },

    {
      id: "Pole C88",
      status: "FAULT",
      brightness: "0%",
      power: "0 KW",
      motion: "Offline",
      ai: "ERROR",
      color: "#ef4444",
      lat: 28.6170,
      lng: 77.2140,
    },
  ];

  return (

    <div className="min-h-screen bg-[#020617] text-white p-8 overflow-hidden relative">

      {/* TOP GLOW */}
      <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 animate-pulse"></div>

      {/* ===================================== */}
      {/* HEADER */}
      {/* ===================================== */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-6xl font-bold text-yellow-400 mb-3">
            Street Lighting Management
          </h1>

          <p className="text-gray-400 text-xl">
            AI Smart Street Infrastructure
          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() => navigate("/night-mode")}
            className="bg-purple-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
          >
            Night Mode
          </button>

          <button
            onClick={() => navigate("/eco-mode")}
            className="bg-green-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
          >
            Eco Mode
          </button>

          <button
            onClick={() => navigate("/emergency-brightness")}
            className="bg-red-500 px-6 py-3 rounded-2xl hover:scale-105 transition animate-pulse"
          >
            Emergency
          </button>

        </div>

      </div>

      {/* ===================================== */}
      {/* TOP STATUS CARDS */}
      {/* ===================================== */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8">

          <Zap className="text-yellow-400 mb-4" size={40} />

          <h2 className="text-5xl font-bold">
            842
          </h2>

          <p className="text-gray-400 mt-2">
            Smart Lights
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-8">

          <Activity className="text-green-400 mb-4" size={40} />

          <h2 className="text-5xl font-bold">
            94%
          </h2>

          <p className="text-gray-400 mt-2">
            AI Efficiency
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-8 animate-pulse">

          <AlertTriangle className="text-red-400 mb-4" size={40} />

          <h2 className="text-5xl font-bold">
            3
          </h2>

          <p className="text-gray-400 mt-2">
            Fault Alerts
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-purple-500/20 p-8">

          <Battery className="text-purple-400 mb-4" size={40} />

          <h2 className="text-5xl font-bold">
            87%
          </h2>

          <p className="text-gray-400 mt-2">
            Battery Health
          </p>

        </div>

      </div>

      {/* ===================================== */}
      {/* SMART LIGHT GRID */}
      {/* ===================================== */}

      <div className="mb-12">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Live Smart Light Status Grid
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {poles.map((pole, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-6 hover:scale-105 transition-all"
            >

              <div className="flex justify-between mb-4">

                <h2 className="text-3xl font-bold">
                  {pole.id}
                </h2>

                <div
                  className="w-4 h-4 rounded-full animate-ping"
                  style={{ background: pole.color }}
                ></div>

              </div>

              <div className="space-y-2 text-lg">

                <p>Status: {pole.status}</p>

                <p>Brightness: {pole.brightness}</p>

                <p>Power Usage: {pole.power}</p>

                <p>Motion: {pole.motion}</p>

                <p>AI Mode: {pole.ai}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* ===================================== */}
      {/* ACTIVITY FEED */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-red-500/20 p-8 mb-12">

        <h2 className="text-4xl font-bold text-red-400 mb-8">
          Real-Time Activity Feed
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-800 p-4 rounded-xl animate-pulse">
            ⚡ Pole A17 brightness auto increased
          </div>

          <div className="bg-slate-800 p-4 rounded-xl animate-pulse">
            🚶 Motion detected at Sector 4
          </div>

          <div className="bg-slate-800 p-4 rounded-xl animate-pulse">
            ⚠ Light fault detected at MG Road
          </div>

          <div className="bg-slate-800 p-4 rounded-xl animate-pulse">
            🌙 Auto dimming activated
          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* SMART NIGHT MODE */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-purple-500/20 p-8 mb-12">

        <div className="flex items-center gap-4 mb-8">

          <Moon className="text-purple-400" size={40} />

          <h2 className="text-4xl font-bold">
            Smart Night Mode
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <button
            onClick={() => navigate("/night-mode")}
            className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-2xl text-2xl font-bold hover:scale-105"
          >
            Enable Night Mode
          </button>

          <button
            onClick={() => navigate("/eco-mode")}
            className="bg-green-500 p-6 rounded-2xl text-2xl font-bold hover:scale-105"
          >
            Eco Mode
          </button>

          <button
            onClick={() => navigate("/emergency-brightness")}
            className="bg-red-500 p-6 rounded-2xl text-2xl font-bold hover:scale-105 animate-pulse"
          >
            Emergency Brightness
          </button>

        </div>

      </div>

      {/* ===================================== */}
      {/* AI OPTIMIZATION */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8 mb-12">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          AI Optimization Panel
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <button
            onClick={() => navigate("/ai-optimize")}
            className="bg-cyan-500 p-6 rounded-2xl text-xl hover:scale-105 transition"
          >
            AI Optimize
          </button>

          <button
            onClick={() => navigate("/auto-repair")}
            className="bg-yellow-500 p-6 rounded-2xl text-xl hover:scale-105 transition"
          >
            Auto Repair Scan
          </button>

          <button
            onClick={() => navigate("/reduce-consumption")}
            className="bg-green-500 p-6 rounded-2xl text-xl hover:scale-105 transition"
          >
            Reduce Consumption
          </button>

          <button
            onClick={() => navigate("/smart-dimming")}
            className="bg-purple-500 p-6 rounded-2xl text-xl hover:scale-105 transition"
          >
            Smart Dimming
          </button>

        </div>

      </div>

      {/* ===================================== */}
      {/* ANALYTICS */}
      {/* ===================================== */}

      <div className="grid md:grid-cols-2 gap-8 mb-12">

        <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8">

          <h2 className="text-3xl font-bold mb-6">
            Hourly Power Usage
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={powerData}>

              <XAxis dataKey="time" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="usage"
                stroke="#06b6d4"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-8">

          <h2 className="text-3xl font-bold mb-6">
            Motion Events
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={motionData}>

              <XAxis dataKey="area" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="motion" fill="#22c55e" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ===================================== */}
      {/* MAP */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8 mb-12">

        <h2 className="text-4xl font-bold text-green-400 mb-8">
          Interactive Smart Map
        </h2>

        <MapContainer
          center={[28.6139, 77.2090]}
          zoom={13}
          style={{
            height: "500px",
            borderRadius: "20px",
          }}
        >

          <TileLayer
            attribution="OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {poles.map((pole, index) => (

            <CircleMarker
              key={index}
              center={[pole.lat, pole.lng]}
              radius={15}
              pathOptions={{ color: pole.color }}
            >

              <Popup>

                <div className="text-black">

                  <h2 className="font-bold">
                    {pole.id}
                  </h2>

                  <p>Status: {pole.status}</p>

                  <p>Brightness: {pole.brightness}</p>

                  <p>Power Usage: {pole.power}</p>

                  <p>Last Maintenance: 2 Days Ago</p>

                </div>

              </Popup>

            </CircleMarker>

          ))}

        </MapContainer>

      </div>

      {/* ===================================== */}
      {/* ENERGY SAVING */}
      {/* ===================================== */}

      <div className="grid md:grid-cols-4 gap-6 mb-12">

        <div className="bg-slate-900 p-8 rounded-3xl border border-green-500/20">
          <h2 className="text-4xl font-bold text-green-400">2.4 MW</h2>
          <p className="text-gray-400 mt-2">Energy Saved</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-cyan-500/20">
          <h2 className="text-4xl font-bold text-cyan-400">94%</h2>
          <p className="text-gray-400 mt-2">AI Efficiency</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-yellow-500/20">
          <h2 className="text-4xl font-bold text-yellow-400">1.8T</h2>
          <p className="text-gray-400 mt-2">Carbon Reduced</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-purple-500/20">
          <h2 className="text-4xl font-bold text-purple-400">87%</h2>
          <p className="text-gray-400 mt-2">Smart Dimming</p>
        </div>

      </div>

      {/* ===================================== */}
      {/* SOLAR LIGHTS */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-orange-500/20 p-8 mb-12">

        <h2 className="text-4xl font-bold text-orange-400 mb-8">
          Solar Street Lights
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 rounded-2xl p-6">
            Solar Efficiency: 87%
          </div>

          <div className="bg-slate-800 rounded-2xl p-6">
            Battery Health: Good
          </div>

          <div className="bg-slate-800 rounded-2xl p-6">
            Charging Active
          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* TRAFFIC AI */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-blue-500/20 p-8 mb-12">

        <div className="flex items-center gap-4 mb-8">

          <Car className="text-cyan-400" size={40} />

          <h2 className="text-4xl font-bold">
            Traffic Adaptive Lighting
          </h2>

        </div>

        <p className="text-xl text-gray-300">
          AI automatically adjusts brightness based on traffic density.
        </p>

      </div>

      {/* ===================================== */}
      {/* IOT DEVICES */}
      {/* ===================================== */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8">

        <h2 className="text-4xl font-bold mb-8">
          IoT Device Monitoring
        </h2>

        <div className="grid md:grid-cols-5 gap-6">

          <button
            onClick={() => navigate("/sensors")}
            className="bg-slate-800 p-8 rounded-2xl hover:scale-105"
          >
            <Wifi className="mx-auto mb-4 text-cyan-400" />
            Sensors
          </button>

          <button
            onClick={() => navigate("/cameras")}
            className="bg-slate-800 p-8 rounded-2xl hover:scale-105"
          >
            <Camera className="mx-auto mb-4 text-green-400" />
            Cameras
          </button>

          <button
            onClick={() => navigate("/smart-poles")}
            className="bg-slate-800 p-8 rounded-2xl hover:scale-105"
          >
            <Lightbulb className="mx-auto mb-4 text-yellow-400" />
            Smart Poles
          </button>

          <button
            onClick={() => navigate("/batteries")}
            className="bg-slate-800 p-8 rounded-2xl hover:scale-105"
          >
            <Battery className="mx-auto mb-4 text-purple-400" />
            Batteries
          </button>

          <button
            onClick={() => navigate("/solar-lights")}
            className="bg-slate-800 p-8 rounded-2xl hover:scale-105"
          >
            <Sun className="mx-auto mb-4 text-orange-400" />
            Solar Lights
          </button>

        </div>

      </div>

    </div>
  );
}