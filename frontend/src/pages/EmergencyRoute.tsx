import { useNavigate } from "react-router-dom";

import {
  Route,
  ShieldCheck,
  AlertTriangle,
  Navigation,
  Activity,
  MapPinned,
} from "lucide-react";

export default function EmergencyRoute() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-[#020617] text-white p-8">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">

        <div>

          <h1 className="text-6xl font-bold text-green-400 mb-3">
            Emergency Route
          </h1>

          <p className="text-gray-400 text-lg">
            AI-powered emergency traffic corridor management
          </p>

        </div>

        <button
          onClick={() => navigate("/live-map")}
          className="px-6 py-3 rounded-2xl bg-green-500/10 border border-green-400 hover:bg-green-500 hover:scale-105 transition"
        >
          Open Live Map
        </button>

      </div>

      {/* STATUS CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl p-6 border border-green-500/20">

          <Route className="text-green-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-green-400">
            12
          </h2>

          <p className="text-gray-400 mt-2">
            Active Routes
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-red-500/20">

          <AlertTriangle className="text-red-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-red-400">
            3
          </h2>

          <p className="text-gray-400 mt-2">
            Emergency Alerts
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-cyan-500/20">

          <Navigation className="text-cyan-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-cyan-400">
            Live
          </h2>

          <p className="text-gray-400 mt-2">
            Route Tracking
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-purple-500/20">

          <ShieldCheck className="text-purple-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-purple-400">
            Safe
          </h2>

          <p className="text-gray-400 mt-2">
            AI Security Active
          </p>

        </div>

      </div>

      {/* MAIN ROUTE PANEL */}

      <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-10 mb-10">

        <div className="flex items-center gap-4 mb-8">

          <MapPinned className="text-green-400" size={40} />

          <h2 className="text-5xl font-bold text-green-400">
            Route Activated Successfully
          </h2>

        </div>

        <p className="text-gray-400 text-xl mb-10">
          Smart traffic diversion activated for emergency vehicles.
          AI has optimized all nearby traffic signals automatically.
        </p>

        {/* BUTTONS */}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

          <button
            onClick={() => navigate("/live-map")}
            className="py-4 rounded-2xl bg-green-500 hover:scale-105 transition"
          >
            Open Live Map
          </button>

          <button
            onClick={() => navigate("/traffic-optimization")}
            className="py-4 rounded-2xl bg-cyan-500 hover:scale-105 transition"
          >
            Optimize Traffic
          </button>

          <button
            onClick={() => navigate("/smart-signals")}
            className="py-4 rounded-2xl bg-yellow-500 hover:scale-105 transition"
          >
            Smart Signals
          </button>

          <button
            onClick={() => navigate("/public-alert")}
            className="py-4 rounded-2xl bg-red-500 hover:scale-105 transition"
          >
            Public Alert
          </button>

          <button
            onClick={() => navigate("/emergency-bus")}
            className="py-4 rounded-2xl bg-purple-500 hover:scale-105 transition"
          >
            Dispatch Bus
          </button>

        </div>

      </div>

      {/* LIVE ACTIVITY */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8">

        <div className="flex items-center gap-3 mb-8">

          <Activity className="text-cyan-400" />

          <h2 className="text-4xl font-bold text-cyan-400">
            Live Emergency Activity
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "Emergency corridor activated near MG Road",
            "Traffic rerouting completed successfully",
            "AI synchronized smart traffic signals",
            "Emergency vehicle reached priority lane",
          ].map((item, index) => (

            <div
              key={index}
              className="bg-[#0f172a] rounded-2xl border border-white/5 p-5"
            >

              <div className="flex items-center justify-between">

                <p className="text-lg text-gray-300">
                  {item}
                </p>

                <Activity className="text-green-400" />

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}