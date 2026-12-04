import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Shield,
  AlertTriangle,
  Camera,
  Scan,
  Siren,
  Users,
  Activity,
  MapPinned,
  Bell,
  Search,
  Eye,
  Maximize,
  PlayCircle,
  ShieldAlert,
  Cpu,
  Radar,
} from "lucide-react";

export default function CCTVAnalytics() {

  const [tab, setTab] = useState("overview");

  const navigate = useNavigate();

  const cameras = [
    {
      id: 1,
      name: "MG Road Junction",
      type: "Traffic",
      status: "LIVE",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    },

    {
      id: 2,
      name: "Airport Highway",
      type: "Security",
      status: "ALERT",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
    },

    {
      id: 3,
      name: "Metro Station",
      type: "Crowd",
      status: "LIVE",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    },

    {
      id: 4,
      name: "City Center",
      type: "AI Scan",
      status: "THERMAL",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    },
  ];

  const alerts = [
    "Weapon detected near Metro Station",
    "Crowd violence detected",
    "Unknown suspect identified",
    "Traffic violation recorded",
    "AI thermal scan active",
  ];

  return (

    <div className="min-h-screen bg-[#020817] text-white p-6">

      {/* HEADER */}

      <div className="flex items-center justify-between mb-10">

        <div>

          <h1 className="text-5xl font-bold text-cyan-400 mb-3">
            CCTV Analytics
          </h1>

          <p className="text-gray-400 text-lg">
            AI-powered surveillance & real-time monitoring
          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() => setTab("overview")}
            className={`px-6 py-3 rounded-2xl border transition-all ${
              tab === "overview"
                ? "bg-cyan-500 text-black border-cyan-500"
                : "bg-[#0f172a] border-white/10"
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setTab("face")}
            className={`px-6 py-3 rounded-2xl border transition-all ${
              tab === "face"
                ? "bg-purple-500 text-white border-purple-500"
                : "bg-[#0f172a] border-white/10"
            }`}
          >
            Face Recognition
          </button>

        </div>

      </div>

      {/* LIVE CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-10">

        <Card
          icon={<Camera />}
          title="Active Cameras"
          value="148"
          color="cyan"
        />

        <Card
          icon={<Shield />}
          title="AI Accuracy"
          value="98%"
          color="green"
        />

        <Card
          icon={<AlertTriangle />}
          title="Threat Alerts"
          value="12"
          color="red"
        />

        <Card
          icon={<Cpu />}
          title="Processing Load"
          value="76%"
          color="yellow"
        />

        <Card
          icon={<Radar />}
          title="AI Confidence"
          value="99%"
          color="purple"
        />

      </div>

      {/* OVERVIEW */}

      {tab === "overview" && (

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* LEFT */}

          <div className="xl:col-span-2 space-y-6">

            {/* CCTV GRID */}

            <div className="bg-[#081028] rounded-3xl p-6 border border-cyan-500/20">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-4xl font-bold text-cyan-400">
                  Live CCTV Grid
                </h2>

                <button
                  onClick={() => navigate("/live-camera")}
                  className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500"
                >
                  <Maximize />
                </button>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {cameras.map((camera) => (

                  <div
                    key={camera.id}
                    className="relative rounded-3xl overflow-hidden border border-cyan-500/20 group"
                  >

                    <img
                      src={camera.image}
                      alt={camera.name}
                      className="w-full h-[260px] object-cover group-hover:scale-105 transition-all duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    <div className="absolute top-4 left-4 flex items-center gap-2">

                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />

                      <span className="font-bold">
                        {camera.status}
                      </span>

                    </div>

                    <div className="absolute top-4 right-4 flex gap-3">

                      <button
                        onClick={() =>
                          navigate("/live-camera")
                        }
                      >
                        <Eye />
                      </button>

                      <button
                        onClick={() =>
                          navigate("/live-camera")
                        }
                      >
                        <Maximize />
                      </button>

                    </div>

                    <div className="absolute bottom-5 left-5">

                      <h3 className="text-4xl font-bold">
                        {camera.name}
                      </h3>

                      <p className="text-xl text-gray-300 mt-1">
                        {camera.type}
                      </p>

                      <div className="flex gap-3 mt-4">

                        <button
                          onClick={() =>
                            navigate("/live-camera")
                          }
                          className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-bold"
                        >
                          Stream
                        </button>

                        <button
                          onClick={() =>
                            navigate("/ai-risk-score")
                          }
                          className="px-4 py-2 rounded-xl bg-red-500"
                        >
                          AI Scan
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* COMMAND CENTER */}

            <div className="bg-[#081028] rounded-3xl p-6 border border-red-500/20">

              <h2 className="text-3xl font-bold text-red-400 mb-6">
                AI Command Center
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

                <button
                  onClick={() => navigate("/drone-monitoring")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Start AI Scan
                </button>

                <button
                  onClick={() => navigate("/dispatch-unit")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Dispatch Police
                </button>

                <button
                  onClick={() => navigate("/lockdown")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Activate Lockdown
                </button>

                <button
                  onClick={() => navigate("/public-alerts")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Trigger Alarm
                </button>

                <button
                  onClick={() => navigate("/drone-scan")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Drone Patrol
                </button>

                <button
                  onClick={() => navigate("/thermal-drone")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Thermal Scan
                </button>

                <button
                  onClick={() => navigate("/emergency-route")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Open Route
                </button>

                <button
                  onClick={() => navigate("/incidents")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Track Suspect
                </button>

                <button
                  onClick={() => navigate("/public-warning")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Broadcast Alert
                </button>

                <button
                  onClick={() => navigate("/ai-risk-score")}
                  className="bg-[#0f172a] hover:bg-red-500 transition-all rounded-2xl p-4 border border-white/10 hover:scale-105"
                >
                  Face Scan
                </button>

              </div>

            </div>

          </div>

          {/* RIGHT PANEL */}

          <div className="space-y-6">

            {/* ALERTS */}

            <div className="bg-[#081028] rounded-3xl p-6 border border-red-500/20">

              <h2 className="text-3xl font-bold text-red-400 mb-6">
                Live AI Alerts
              </h2>

              <div className="space-y-4">

                {alerts.map((alert, i) => (

                  <button
                    key={i}
                    onClick={() => navigate("/public-alerts")}
                    className="w-full text-left bg-[#111827] hover:bg-red-500/20 transition-all rounded-2xl p-5 border border-white/5"
                  >
                    🚨 {alert}
                  </button>

                ))}

              </div>

            </div>

            {/* DETECTION HISTORY */}

            <div className="bg-[#081028] rounded-3xl p-6 border border-purple-500/20">

              <h2 className="text-3xl font-bold text-purple-400 mb-6">
                Detection History
              </h2>

              <div className="space-y-4">

                {[
                  "Unknown Face Detected",
                  "Vehicle Speed Violation",
                  "Crowd Density Alert",
                  "Fire Smoke Detection",
                ].map((item, i) => (

                  <button
                    key={i}
                    onClick={() =>
                      navigate("/incidents")
                    }
                    className="w-full bg-[#111827] rounded-2xl p-4 text-left hover:bg-cyan-500/10"
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

          </div>

        </div>

      )}

      {/* FACE RECOGNITION */}

      {tab === "face" && <FaceRecognitionSection />}

    </div>

  );
}

/* FACE RECOGNITION */

function FaceRecognitionSection() {

  const faces = [
    {
      id: 1,
      name: "Arjun Mehra",
      status: "Verified",
      confidence: "99%",
      location: "MG Road Bengaluru",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200",
    },

    {
      id: 2,
      name: "Riya Sharma",
      status: "Tracked",
      confidence: "96%",
      location: "Airport Highway",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
    },

    {
      id: 3,
      name: "Aditya Singh",
      status: "Alert",
      confidence: "91%",
      location: "Metro Station",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=1200",
    },
  ];

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {faces.map((face) => (

        <div
          key={face.id}
          className="bg-[#081028] rounded-3xl overflow-hidden border border-cyan-500/20"
        >

          <img
            src={face.image}
            alt={face.name}
            className="w-full h-[300px] object-cover"
          />

          <div className="p-6">

            <h2 className="text-3xl font-bold">
              {face.name}
            </h2>

            <p className="text-gray-400 mt-2">
              {face.location}
            </p>

            <p className="text-cyan-400 mt-2">
              Confidence: {face.confidence}
            </p>

            <div className="mt-5 flex gap-3">

              <button className="bg-cyan-500 text-black px-4 py-2 rounded-xl font-bold">
                Open Profile
              </button>

              <button className="bg-red-500 px-4 py-2 rounded-xl">
                Track
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>

  );
}

/* CARD */

function Card({
  icon,
  title,
  value,
  color,
}: any) {

  return (

    <div
      className={`bg-[#081028] rounded-3xl p-6 border border-${color}-500/20 hover:scale-105 transition-all`}
    >

      <div className={`text-${color}-400 mb-4`}>
        {icon}
      </div>

      <h2 className={`text-5xl font-bold text-${color}-400`}>
        {value}
      </h2>

      <p className="text-gray-400 mt-3">
        {title}
      </p>

    </div>

  );
}