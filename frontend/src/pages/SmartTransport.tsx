import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bus,
  Train,
  Users,
  Cpu,
  Bell,
  MapPinned,
  Activity,
  Radar,
  Navigation,
  AlertTriangle,
  ShieldCheck,
  Brain,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function SmartTransport() {

  const navigate = useNavigate();

  const [trafficLevel, setTrafficLevel] = useState("Moderate");
  const [alerts, setAlerts] = useState(12);

  useEffect(() => {

    const interval = setInterval(() => {

      const levels = ["Low", "Moderate", "High"];

      setTrafficLevel(
        levels[Math.floor(Math.random() * levels.length)]
      );

      setAlerts(Math.floor(Math.random() * 20));

    }, 4000);

    return () => clearInterval(interval);

  }, []);

  const routes = [
    {
      name: "Metro Line A",
      passengers: 12840,
      status: "Operational",
      nextStop: "MG Road",
      emergency: "Normal",
      position: [12.9756, 77.6050],
    },
    {
      name: "Airport Express",
      passengers: 3120,
      status: "On Schedule",
      nextStop: "Terminal 2",
      emergency: "Standby",
      position: [13.1986, 77.7066],
    },
  ];

  const pathPositions = [
    [12.9716, 77.5946],
    [12.9756, 77.6050],
    [12.9900, 77.6200],
    [13.0350, 77.5970],
  ];

  return (

    <div className="min-h-screen bg-[#020617] text-white p-8">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">

        <div>

          <h1 className="text-6xl font-bold text-cyan-400 mb-3">
            Smart Transport System
          </h1>

          <p className="text-gray-400 text-lg">
            AI-powered intelligent mobility & transport analytics
          </p>

        </div>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={() => navigate("/notifications")}
            className="px-6 py-3 rounded-2xl bg-green-500/10 border border-green-400 hover:bg-green-500 hover:scale-105 transition"
          >
            Live Notifications
          </button>

          <button
            onClick={() => navigate("/live-map")}
            className="px-6 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-400 hover:bg-cyan-500 hover:scale-105 transition"
          >
            Open Live Map
          </button>

        </div>

      </div>

      {/* STATUS CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-10">

        <div className="bg-slate-900 rounded-3xl p-6 border border-cyan-500/20">

          <Bus className="text-cyan-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-cyan-400">
            245
          </h2>

          <p className="text-gray-400 mt-2">
            Active Buses
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-purple-500/20">

          <Train className="text-purple-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-purple-400">
            18
          </h2>

          <p className="text-gray-400 mt-2">
            Metro Lines
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-green-500/20">

          <Users className="text-green-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-green-400">
            52K
          </h2>

          <p className="text-gray-400 mt-2">
            Daily Passengers
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-yellow-500/20">

          <Cpu className="text-yellow-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-yellow-400">
            96%
          </h2>

          <p className="text-gray-400 mt-2">
            AI Efficiency
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-red-500/20">

          <Radar className="text-red-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-red-400">
            {alerts}
          </h2>

          <p className="text-gray-400 mt-2">
            Live Incidents
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-pink-500/20">

          <ShieldCheck className="text-pink-400 mb-4" size={35} />

          <h2 className="text-5xl font-bold text-pink-400">
            Safe
          </h2>

          <p className="text-gray-400 mt-2">
            AI Security Active
          </p>

        </div>

      </div>

      {/* LIVE MAP */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8 mb-10">

        <div className="flex items-center gap-3 mb-6">

          <Navigation className="text-cyan-400" />

          <h2 className="text-4xl font-bold">
            Real-Time AI Transport Map
          </h2>

        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10">

          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={11}
            scrollWheelZoom={true}
            className="h-[500px] w-full z-0"
          >

            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {routes.map((route, index) => (

              <Marker
                key={index}
                position={route.position as [number, number]}
              >

                <Popup>

                  <div className="text-black">

                    <h2 className="font-bold text-lg">
                      {route.name}
                    </h2>

                    <p>Status: {route.status}</p>

                    <p>Passengers: {route.passengers}</p>

                    <p>Next Stop: {route.nextStop}</p>

                  </div>

                </Popup>

              </Marker>

            ))}

            <Polyline
              positions={pathPositions as any}
              color="cyan"
              weight={5}
            />

          </MapContainer>

        </div>

      </div>

      {/* ROUTES */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8 mb-10">

        <div className="flex items-center gap-3 mb-8">

          <MapPinned className="text-cyan-400" />

          <h2 className="text-4xl font-bold">
            Live Transport Routes
          </h2>

        </div>

        <div className="space-y-6">

          {routes.map((route, index) => (

            <div
              key={index}
              className="bg-[#0f172a] border border-white/5 rounded-3xl p-6"
            >

              <div className="flex flex-col lg:flex-row justify-between gap-6">

                <div>

                  <h3 className="text-3xl font-bold mb-3">
                    {route.name}
                  </h3>

                  <p className="text-gray-400">
                    Passengers: {route.passengers}
                  </p>

                  <p className="text-gray-400 mt-2">
                    Next Stop: {route.nextStop}
                  </p>

                  <p className="text-gray-400 mt-2">
                    Emergency: {route.emergency}
                  </p>

                </div>

                <div className="flex flex-wrap gap-4">

                  <button
                    onClick={() => navigate("/traffic-optimization")}
                    className="bg-cyan-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    Open
                  </button>

                  <button
                    onClick={() => navigate("/drone-patrol")}
                    className="bg-purple-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    Track
                  </button>

                  <button
                    onClick={() => navigate("/ai-scan")}
                    className="bg-red-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    CCTV
                  </button>

                  <button
                    onClick={() => navigate("/traffic-predictions")}
                    className="bg-yellow-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    AI Scan
                  </button>

                  <button
                    onClick={() => navigate("/smart-signals")}
                    className="bg-green-500 px-6 py-3 rounded-2xl hover:scale-105 transition"
                  >
                    Optimize
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* AI TRANSPORT UPDATES */}

      <div className="bg-slate-900 rounded-3xl border border-green-500/20 p-8 mb-10">

        <div className="flex items-center gap-3 mb-8">

          <Activity className="text-green-400" />

          <h2 className="text-4xl font-bold text-green-400">
            AI Transport Updates
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            "AI optimized bus scheduling during peak hours",
            "Traffic-aware smart rerouting activated",
            "Passenger density increased near downtown",
            "Metro synchronization efficiency improved",
            "Emergency transport corridor activated",
            "AI drone monitoring enabled",
          ].map((item, index) => (

            <div
              key={index}
              className="bg-[#0f172a] rounded-2xl border border-white/5 p-5 hover:scale-[1.02] transition"
            >

              <div className="flex items-center justify-between">

                <p className="text-lg text-gray-300">
                  {item}
                </p>

                <Bell className="text-green-400" />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* AI COMMAND CENTER */}

      <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 p-8">

        <div className="flex items-center gap-3 mb-8">

          <Brain className="text-cyan-400" />

          <h2 className="text-5xl font-bold text-cyan-400">
            AI Command Center
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

          <button
            onClick={() => navigate("/traffic-optimization")}
            className="py-4 rounded-2xl bg-cyan-500/10 border border-cyan-400 hover:bg-cyan-500 hover:scale-105 transition"
          >
            Optimize Traffic
          </button>

          <button
            onClick={() => navigate("/emergency-bus")}
            className="py-4 rounded-2xl bg-red-500/10 border border-red-400 hover:bg-red-500 hover:scale-105 transition"
          >
            Dispatch Emergency Bus
          </button>

          <button
            onClick={() => navigate("/metro-priority")}
            className="py-4 rounded-2xl bg-purple-500/10 border border-purple-400 hover:bg-purple-500 hover:scale-105 transition"
          >
            Activate Metro Priority
          </button>

          <button
            onClick={() => navigate("/ai-scan")}
            className="py-4 rounded-2xl bg-yellow-500/10 border border-yellow-400 hover:bg-yellow-500 hover:scale-105 transition"
          >
            Start AI Scan
          </button>

          <button
            onClick={() => navigate("/emergency-route")}
            className="py-4 rounded-2xl bg-green-500/10 border border-green-400 hover:bg-green-500 hover:scale-105 transition"
          >
            Open Emergency Route
          </button>

          <button
            onClick={() => navigate("/smart-signals")}
            className="py-4 rounded-2xl bg-cyan-500/10 border border-cyan-400 hover:bg-cyan-500 hover:scale-105 transition"
          >
            Enable Smart Signals
          </button>

          <button
            onClick={() => navigate("/drone-patrol")}
            className="py-4 rounded-2xl bg-purple-500/10 border border-purple-400 hover:bg-purple-500 hover:scale-105 transition"
          >
            Activate Drone Patrol
          </button>

          <button
            onClick={() => navigate("/traffic-lockdown")}
            className="py-4 rounded-2xl bg-red-500/10 border border-red-400 hover:bg-red-500 hover:scale-105 transition"
          >
            Lock Traffic Zone
          </button>

          <button
            onClick={() => navigate("/public-alert")}
            className="py-4 rounded-2xl bg-orange-500/10 border border-orange-400 hover:bg-orange-500 hover:scale-105 transition"
          >
            Broadcast Public Alert
          </button>

          <button
            onClick={() => navigate("/crowd-analysis")}
            className="py-4 rounded-2xl bg-pink-500/10 border border-pink-400 hover:bg-pink-500 hover:scale-105 transition"
          >
            Start Crowd Analysis
          </button>

        </div>

      </div>

    </div>

  );
}