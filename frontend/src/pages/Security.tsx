import { Shield, Lock, AlertTriangle } from 'lucide-react'

export default function Security() {

  return (
    <div className="min-h-screen bg-[#070b1a] text-white p-8">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-5xl font-bold text-cyan-400 mb-3">
          Security Center
        </h1>

        <p className="text-gray-400 text-lg">
          Advanced MetroSphere AI cyber defense & protection system
        </p>

      </div>

      {/* SECURITY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* FIREWALL */}
        <div className="bg-[#111827] border border-cyan-500/20 rounded-3xl p-6 hover:border-cyan-400 transition-all">

          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-4">
            <Shield className="w-7 h-7 text-cyan-400" />
          </div>

          <h2 className="text-2xl font-semibold mb-2">
            Firewall Status
          </h2>

          <p className="text-green-400 text-lg">
            Active & Protected
          </p>

        </div>

        {/* THREAT DETECTION */}
        <div className="bg-[#111827] border border-yellow-500/20 rounded-3xl p-6 hover:border-yellow-400 transition-all">

          <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center mb-4">
            <AlertTriangle className="w-7 h-7 text-yellow-400" />
          </div>

          <h2 className="text-2xl font-semibold mb-2">
            Threat Detection
          </h2>

          <p className="text-yellow-400 text-lg">
            14 AI Threats Blocked
          </p>

        </div>

        {/* ENCRYPTION */}
        <div className="bg-[#111827] border border-purple-500/20 rounded-3xl p-6 hover:border-purple-400 transition-all">

          <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-4">
            <Lock className="w-7 h-7 text-purple-400" />
          </div>

          <h2 className="text-2xl font-semibold mb-2">
            System Encryption
          </h2>

          <p className="text-purple-400 text-lg">
            AES-256 Enabled
          </p>

        </div>

      </div>

      {/* SECURITY LOGS */}
      <div className="mt-10 bg-[#111827] border border-cyan-500/20 rounded-3xl p-6">

        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          Live Security Logs
        </h2>

        <div className="space-y-4">

          <div className="flex items-center justify-between bg-[#0f172a] rounded-xl p-4">
            <span className="text-gray-300">
              Unauthorized login attempt blocked
            </span>

            <span className="text-red-400">
              HIGH
            </span>
          </div>

          <div className="flex items-center justify-between bg-[#0f172a] rounded-xl p-4">
            <span className="text-gray-300">
              AI malware scanner completed
            </span>

            <span className="text-green-400">
              SAFE
            </span>
          </div>

          <div className="flex items-center justify-between bg-[#0f172a] rounded-xl p-4">
            <span className="text-gray-300">
              CCTV security encryption verified
            </span>

            <span className="text-cyan-400">
              VERIFIED
            </span>
          </div>

        </div>

      </div>

    </div>
  )
}