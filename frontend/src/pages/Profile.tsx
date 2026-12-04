import React from 'react'
import {
  User,
  Shield,
  Mail,
  Phone,
  MapPinned,
  Activity,
  Lock,
  Brain,
} from 'lucide-react'

const recentActivities = [
  'Logged into AI Command Center',
  'Accessed Traffic Management analytics',
  'Updated security preferences',
  'Reviewed emergency response dashboard',
]

export default function Profile() {
  return (
    <div className="p-6 space-y-6 text-white">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold text-cyan-400">
            User Profile
          </h1>

          <p className="text-slate-400 mt-2">
            MetroSphere AI identity, permissions & account intelligence
          </p>
        </div>

        <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-xl">
          <Shield className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-semibold">
            Verified Account
          </span>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-6">

          <div className="flex flex-col items-center text-center">

            <div className="w-28 h-28 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
              <User className="w-14 h-14 text-cyan-400" />
            </div>

            <h2 className="text-2xl font-bold">
              MetroSphere Admin
            </h2>

            <p className="text-slate-400 mt-1">
              Smart City System Administrator
            </p>

            <div className="mt-6 space-y-3 w-full">

              <div className="flex items-center gap-3 bg-slate-800/50 rounded-xl p-3">
                <Mail className="text-cyan-400 w-5 h-5" />
                <span className="text-sm">
                  admin@metrosphere.ai
                </span>
              </div>

              <div className="flex items-center gap-3 bg-slate-800/50 rounded-xl p-3">
                <Phone className="text-green-400 w-5 h-5" />
                <span className="text-sm">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-center gap-3 bg-slate-800/50 rounded-xl p-3">
                <MapPinned className="text-yellow-400 w-5 h-5" />
                <span className="text-sm">
                  MetroSphere HQ
                </span>
              </div>

            </div>

          </div>

        </div>

        <div className="lg:col-span-2 space-y-6">

          <div className="bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-6">
              <Brain className="text-cyan-400" />
              <h2 className="text-2xl font-bold">
                AI Access Permissions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  Traffic Intelligence
                </h3>

                <p className="text-green-400 text-sm">
                  Full Access Granted
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  Emergency Systems
                </h3>

                <p className="text-green-400 text-sm">
                  Administrative Access
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  AI Analytics Engine
                </h3>

                <p className="text-green-400 text-sm">
                  Prediction Controls Enabled
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  Security Governance
                </h3>

                <p className="text-green-400 text-sm">
                  Core Access Active
                </p>
              </div>

            </div>

          </div>

          <div className="bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-green-400" />
              <h2 className="text-2xl font-bold">
                Recent Activity
              </h2>
            </div>

            <div className="space-y-4">

              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-4"
                >
                  <p className="text-slate-300">
                    {activity}
                  </p>
                </div>
              ))}

            </div>

          </div>

          <div className="bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-6">

            <div className="flex items-center gap-3 mb-6">
              <Lock className="text-yellow-400" />
              <h2 className="text-2xl font-bold">
                Security Intelligence
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  MFA Protection
                </h3>

                <p className="text-slate-400 text-sm">
                  Multi-factor authentication enabled.
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  AI Threat Monitor
                </h3>

                <p className="text-slate-400 text-sm">
                  Real-time AI security monitoring active.
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-semibold mb-2">
                  Secure Access Logs
                </h3>

                <p className="text-slate-400 text-sm">
                  System access tracking synchronized successfully.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}