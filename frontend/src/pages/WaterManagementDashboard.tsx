import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  Droplets,
  Gauge,
  AlertTriangle,
  Activity,
  Cpu,
  Waves,
  Radar,
  ShieldAlert,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const usageData = [
  { time: "6AM", usage: 500 },
  { time: "9AM", usage: 900 },
  { time: "12PM", usage: 1300 },
  { time: "3PM", usage: 1600 },
  { time: "6PM", usage: 2200 },
];

const reservoirData = [
  { time: "Mon", level: 82 },
  { time: "Tue", level: 79 },
  { time: "Wed", level: 76 },
  { time: "Thu", level: 91 },
  { time: "Fri", level: 87 },
];

const leakData = [
  { name: "Healthy", value: 70 },
  { name: "Low Pressure", value: 20 },
  { name: "Leakage", value: 10 },
];

const COLORS = ["#00F5FF", "#FFD600", "#FF3D71"];

export default function WaterManagementDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 overflow-hidden">

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-7xl font-bold text-cyan-400 mb-3"
      >
        Water Management System
      </motion.h1>

      <p className="text-cyan-200 text-xl mb-10">
        AI-powered smart water infrastructure & monitoring
      </p>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        {[
          {
            title: "Water Saved",
            value: "1.8M L",
            icon: <Droplets size={40} />,
          },
          {
            title: "AI Efficiency",
            value: "96%",
            icon: <Cpu size={40} />,
          },
          {
            title: "Leak Alerts",
            value: "12",
            icon: <AlertTriangle size={40} />,
          },
          {
            title: "Pressure Stable",
            value: "92%",
            icon: <Gauge size={40} />,
          },
        ].map((item, i) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={i}
            className="bg-white/5 border border-cyan-500 rounded-3xl p-6 backdrop-blur-lg shadow-[0_0_20px_#00F5FF22]"
          >
            <div className="text-cyan-400 mb-4">{item.icon}</div>

            <h2 className="text-5xl font-bold">{item.value}</h2>

            <p className="text-cyan-200 mt-2 text-xl">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>

      {/* LIVE WATER TANKS */}
      <div className="mb-10">
        <h2 className="text-5xl text-cyan-400 font-bold mb-6">
          Live Water Tank Monitoring
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              id: "Tank A1",
              level: "82%",
              temp: "26°C",
              pressure: "Stable",
              quality: "SAFE",
            },
            {
              id: "Tank B4",
              level: "61%",
              temp: "28°C",
              pressure: "Moderate",
              quality: "MODERATE",
            },
            {
              id: "Tank C7",
              level: "91%",
              temp: "24°C",
              pressure: "Optimal",
              quality: "SAFE",
            },
          ].map((tank, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white/5 border border-cyan-500 rounded-3xl p-6 backdrop-blur-lg"
            >
              <h3 className="text-4xl font-bold text-cyan-300 mb-4">
                {tank.id}
              </h3>

              <div className="space-y-2 text-xl">
                <p>Water Level: {tank.level}</p>
                <p>Temperature: {tank.temp}</p>
                <p>Pressure: {tank.pressure}</p>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-bold ${
                    tank.quality === "SAFE"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {tank.quality}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI WATER OPTIMIZATION */}
      <div className="mb-10">
        <h2 className="text-5xl text-cyan-400 font-bold mb-6">
          AI Water Optimization
        </h2>

        <div className="grid md:grid-cols-4 gap-5">

          <button
            onClick={() => navigate("/ai-water-optimize")}
            className="bg-cyan-500 hover:scale-105 transition-all py-5 rounded-2xl text-2xl font-bold"
          >
            AI Optimize
          </button>

          <button
            onClick={() => navigate("/emergency-water")}
            className="bg-red-500 hover:scale-105 transition-all py-5 rounded-2xl text-2xl font-bold"
          >
            Emergency Supply
          </button>

          <button
            onClick={() => navigate("/auto-distribution")}
            className="bg-green-500 hover:scale-105 transition-all py-5 rounded-2xl text-2xl font-bold"
          >
            Auto Distribution
          </button>

          <button
            onClick={() => navigate("/pressure-stabilize")}
            className="bg-yellow-500 text-black hover:scale-105 transition-all py-5 rounded-2xl text-2xl font-bold"
          >
            Pressure Stabilize
          </button>

        </div>
      </div>

      {/* SENSOR DASHBOARD */}
      <div className="mb-10">
        <h2 className="text-5xl text-cyan-400 font-bold mb-6">
          Real-Time Sensor Dashboard
        </h2>

        <div className="grid md:grid-cols-5 gap-4">

          {[
            "Flow Sensors",
            "Pressure Sensors",
            "Quality Sensors",
            "Smart Valves",
            "AI Pumps",
          ].map((sensor, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="bg-white/5 border border-cyan-500 rounded-2xl p-6 text-center"
            >
              <Radar
                className="mx-auto text-cyan-400 mb-3"
                size={40}
              />

              <p className="text-xl">{sensor}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LEAKAGE ALERTS */}
      <div className="mb-10">
        <h2 className="text-5xl text-red-400 font-bold mb-6">
          Leakage Detection System
        </h2>

        <div className="grid md:grid-cols-4 gap-5">

          {[
            "Leakage Detected",
            "Low Pressure Zone",
            "Pipeline Crack",
            "Overflow Warning",
          ].map((item, i) => (
            <motion.div
              key={i}
              animate={{
                boxShadow: [
                  "0 0 10px red",
                  "0 0 40px red",
                  "0 0 10px red",
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
              className="bg-red-500/10 border border-red-500 rounded-3xl p-6"
            >
              <ShieldAlert
                size={40}
                className="text-red-400 mb-4"
              />

              <p className="text-2xl">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-8 mb-10">

        <div className="bg-white/5 border border-cyan-500 rounded-3xl p-6">

          <h2 className="text-4xl text-cyan-400 mb-6">
            Hourly Consumption
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={usageData}>
              <defs>
                <linearGradient id="usage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00F5FF" stopOpacity={0} />
                </linearGradient>
              </defs>

              <XAxis dataKey="time" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip />
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />

              <Area
                type="monotone"
                dataKey="usage"
                stroke="#00F5FF"
                fillOpacity={1}
                fill="url(#usage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/5 border border-cyan-500 rounded-3xl p-6">

          <h2 className="text-4xl text-cyan-400 mb-6">
            Leakage Statistics
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leakData}
                outerRadius={100}
                dataKey="value"
                label
              >
                {leakData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* RESERVOIR LEVELS */}
      <div className="bg-white/5 border border-cyan-500 rounded-3xl p-6 mb-10">

        <h2 className="text-4xl text-cyan-400 mb-6">
          Reservoir Levels
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={reservoirData}>
            <XAxis dataKey="time" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <CartesianGrid stroke="#333" />

            <Line
              type="monotone"
              dataKey="level"
              stroke="#00F5FF"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* RAINWATER */}
      <div className="grid md:grid-cols-2 gap-8 mb-10">

        <div className="bg-white/5 border border-cyan-500 rounded-3xl p-6">
          <h2 className="text-4xl text-cyan-400 mb-4">
            Rainwater Harvesting AI
          </h2>

          <div className="space-y-3 text-xl">
            <p>Rainwater Collected: 18,000L</p>
            <p>Storage Capacity: 82%</p>
            <p>Groundwater Recharge: Active</p>
            <p>Rain Prediction AI: Moderate Rainfall</p>
          </div>
        </div>

        <div className="bg-white/5 border border-cyan-500 rounded-3xl p-6">
          <h2 className="text-4xl text-cyan-400 mb-4">
            AI Consumption Prediction
          </h2>

          <div className="space-y-3 text-xl">
            <p>Tomorrow Demand: HIGH</p>
            <p>Shortage Risk: LOW</p>
            <p>Overload Zones: Sector 9</p>
          </div>
        </div>

      </div>

      {/* WATER QUALITY */}
      <div className="mb-10">

        <h2 className="text-5xl text-cyan-400 font-bold mb-6">
          Water Quality Monitoring
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "SAFE",
              color: "green",
            },
            {
              title: "MODERATE",
              color: "yellow",
            },
            {
              title: "DANGEROUS",
              color: "red",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`border rounded-3xl p-8 ${
                item.color === "green"
                  ? "border-green-500"
                  : item.color === "yellow"
                  ? "border-yellow-500"
                  : "border-red-500"
              }`}
            >
              <h3 className="text-4xl font-bold mb-4">
                {item.title}
              </h3>

              <div className="space-y-2 text-xl">
                <p>pH Level: Stable</p>
                <p>Turbidity: Normal</p>
                <p>Bacteria Risk: Low</p>
                <p>Chlorine Level: Balanced</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* SUSTAINABILITY */}
      <div className="mb-10">

        <h2 className="text-5xl text-cyan-400 font-bold mb-6">
          Sustainability Dashboard
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {[
            "Water Saved Today",
            "AI Efficiency",
            "Recycled Water",
            "Carbon Reduction",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/5 border border-cyan-500 rounded-3xl p-6"
            >
              <Activity
                className="text-cyan-400 mb-4"
                size={40}
              />

              <h3 className="text-3xl font-bold mb-2">
                {i === 0
                  ? "1.8 Million Liters"
                  : i === 1
                  ? "96%"
                  : i === 2
                  ? "72%"
                  : "2.3 Tons"}
              </h3>

              <p className="text-cyan-200">{item}</p>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}