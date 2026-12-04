import { useNavigate } from "react-router-dom";

import {
  Radar,
  Camera,
  Plane,
  ShieldAlert,
  MapPinned,
  Activity,
} from "lucide-react";

export default function DronePatrol() {

  const navigate = useNavigate();

  const drones = [
    {
      id: "Drone A",
      status: "AI Surveillance Active",
      battery: "92%",
      zone: "MG Road",
    },
    {
      id: "Drone B",
      status: "Traffic Monitoring Active",
      battery: "81%",
      zone: "Airport Highway",
    },
    {
      id: "Drone C",
      status: "Crowd Detection Active",
      battery: "74%",
      zone: "City Center",
    },
  ];

  return (

    <div className="min-h-screen bg-[#020617] text-white p-8">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">

        <div>

          <h1 className="text-6xl font-bold text-cyan-400 mb-3">
            Drone Patrol
          </h1>

          <p className="text-gray-400 text-lg">
            AI-powered live drone surveillance & smart monitoring
          </p>

        </div>

        <button
          onClick={() => navigate("/live-map")}
          className="px-6 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-400 hover:bg-cyan-500 hover:scale-105 transition"
        >
          Open Live Map
        </button>

      </div>

      {/* STATUS CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl p-6 border border-cyan-500/20">

          <Plane className="text-cyan-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-cyan-400">
            12
          </h2>

          <p className="text-gray-400 mt-2">
            Active Drones
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-red-500/20">

          <ShieldAlert className="text-red-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-red-400">
            4
          </h2>

          <p className="text-gray-400 mt-2">
            Threat Alerts
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-yellow-500/20">

          <Camera className="text-yellow-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-yellow-400">
            28
          </h2>

          <p className="text-gray-400 mt-2">
            CCTV Linked
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-green-500/20">

          <Radar className="text-green-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-green-400">
            Online
          </h2>

          <p className="text-gray-400 mt-2">
            AI Tracking
          </p>

        </div>

      </div>

      {/* DRONE CARDS */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">

        {drones.map((drone, index) => (

          <div
            key={index}
            className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8"
          >

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="text-4xl font-bold mb-2">
                  {drone.id}
                </h2>

                <p className="text-gray-400">
                  {drone.status}
                </p>

              </div>

              <Plane className="text-cyan-400" size={40} />

            </div>

            <div className="space-y-3 mb-8">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Battery
                </span>

                <span className="text-green-400 font-bold">
                  {drone.battery}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Patrol Zone
                </span>

                <span className="text-cyan-400 font-bold">
                  {drone.zone}
                </span>

              </div>

            </div>

            {/* BUTTONS */}

            <div className="grid grid-cols-2 gap-4">

              <button
                onClick={() => navigate("/live-map")}
                className="bg-cyan-500 py-3 rounded-2xl hover:scale-105 transition"
              >
                Open Feed
              </button>

              <button
                onClick={() => navigate("/ai-scan")}
                className="bg-yellow-500 py-3 rounded-2xl hover:scale-105 transition"
              >
                AI Scan
              </button>

              <button
                onClick={() => navigate("/traffic-optimization")}
                className="bg-green-500 py-3 rounded-2xl hover:scale-105 transition"
              >
                Optimize
              </button>

              <button
                onClick={() => navigate("/public-alert")}
                className="bg-red-500 py-3 rounded-2xl hover:scale-105 transition"
              >
                Alert
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* LIVE DRONE ACTIVITY */}

      <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-8 mb-10">

        <div className="flex items-center gap-3 mb-8">

          <Activity className="text-green-400" />

          <h2 className="text-4xl font-bold text-green-400">
            Live Drone Activity
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "Drone A detected abnormal traffic density",
            "Drone B rerouted emergency vehicles",
            "Drone C activated crowd monitoring",
            "AI threat scan completed successfully",
          ].map((activity, index) => (

            <div
              key={index}
              className="bg-[#0f172a] rounded-2xl border border-white/5 p-5"
            >

              <div className="flex items-center justify-between">

                <p className="text-lg text-gray-300">
                  {activity}
                </p>

                <Radar className="text-green-400" />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* COMMAND CENTER */}

      <div className="bg-slate-900 rounded-3xl border border-purple-500/20 p-8">

        <div className="flex items-center gap-3 mb-8">

          <MapPinned className="text-purple-400" />

          <h2 className="text-5xl font-bold text-purple-400">
            Drone AI Commands
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

          <button
            onClick={() => navigate("/live-map")}
            className="py-4 rounded-2xl bg-cyan-500/10 border border-cyan-400 hover:bg-cyan-500 hover:scale-105 transition"
          >
            Open Live Feed
          </button>

          <button
            onClick={() => navigate("/ai-scan")}
            className="py-4 rounded-2xl bg-yellow-500/10 border border-yellow-400 hover:bg-yellow-500 hover:scale-105 transition"
          >
            Start AI Scan
          </button>

          <button
            onClick={() => navigate("/traffic-lockdown")}
            className="py-4 rounded-2xl bg-red-500/10 border border-red-400 hover:bg-red-500 hover:scale-105 transition"
          >
            Lock Zone
          </button>

          <button
            onClick={() => navigate("/crowd-analysis")}
            className="py-4 rounded-2xl bg-pink-500/10 border border-pink-400 hover:bg-pink-500 hover:scale-105 transition"
          >
            Crowd Analysis
          </button>

          <button
            onClick={() => navigate("/public-alert")}
            className="py-4 rounded-2xl bg-green-500/10 border border-green-400 hover:bg-green-500 hover:scale-105 transition"
          >
            Public Alert
          </button>

        </div>

      </div>

    </div>

  );
}