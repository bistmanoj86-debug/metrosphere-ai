import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

import {
  AlertTriangle,
  Building2,
  Bus,
  Camera,
  Droplets,
  Flame,
  Landmark,
  Layers,
  Lightbulb,
  Loader2,
  Map,
  ParkingSquare,
  RadioTower,
  Recycle,
  Shield,
  Siren,
  TrafficCone,
  Trash2,
  Users,
  Wind,
  Zap,
} from 'lucide-react'

import { signInWithPopup } from 'firebase/auth'

import { MetroSphereLogo } from '@/components/MetroSphereLogo'
import { auth, provider } from '@/firebase'

const features = [
  { title: 'Traffic Control', description: 'Real-time signal intelligence', icon: TrafficCone },
  { title: 'Smart Parking', description: 'AI parking allocation', icon: ParkingSquare },
  { title: 'CCTV Analytics', description: 'Security monitoring system', icon: Camera },
  { title: 'Emergency Alerts', description: 'Instant response network', icon: Siren },
  { title: 'Pollution Monitoring', description: 'Live AQI and emissions', icon: Wind },
  { title: 'Waste Management', description: 'Optimized collection routes', icon: Trash2 },
  { title: 'Water Management', description: 'Smart flow and pressure', icon: Droplets },
  { title: 'Energy Monitoring', description: 'Grid load intelligence', icon: Zap },
  { title: 'Smart Street Lighting', description: 'Adaptive lighting control', icon: Lightbulb },
  { title: 'AI Surveillance', description: 'Predictive safety insights', icon: Shield },
  { title: 'Public Transport Monitoring', description: 'Fleet and route visibility', icon: Bus },
  { title: 'Citizen Services', description: 'Connected public services', icon: Users },
  { title: 'Smart Governance', description: 'Unified civic operations', icon: Landmark },
  { title: 'Disaster Management', description: 'Rapid incident coordination', icon: Flame },
  { title: 'Environmental Monitoring', description: 'Urban climate intelligence', icon: Recycle },
  { title: 'Urban Intelligence', description: 'AI command analytics', icon: Map },
  { title: 'Smart Infrastructure', description: 'Asset health monitoring', icon: Building2 },
  { title: 'Emergency Response Center', description: 'Mission-critical dispatch', icon: RadioTower },
]

function GoogleLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 flex-shrink-0"
      viewBox="0 0 48 48"
    >
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303C33.655 32.657 29.195 36 24 36c-6.627 0-12-5.373-12-12S17.373 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.274 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.274 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.171 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.141 35.091 26.715 36 24 36c-5.174 0-9.624-3.329-11.286-7.946l-6.522 5.025C9.507 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.05 12.05 0 0 1-4.084 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  )
}

export default function Login() {
  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)
      setError('')

      const result = await signInWithPopup(
        auth,
        provider
      )

      localStorage.setItem(
        'isLoggedIn',
        'true'
      )

      localStorage.setItem(
        'userName',
        result.user.displayName || ''
      )

      localStorage.setItem(
        'userEmail',
        result.user.email || ''
      )

      localStorage.setItem(
        'userPhoto',
        result.user.photoURL || ''
      )

      navigate('/dashboard')
    } catch (err: any) {
      setError(
        err?.message ||
          'Google Login Failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="metro-aurora relative min-h-screen w-full overflow-x-hidden text-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(6,182,212,0.12),transparent_28%,rgba(139,92,246,0.10)_62%,transparent_88%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-400/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-blue-500/10 to-transparent" />
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-center border-b border-cyan-500/10 pb-5 sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <MetroSphereLogo />

            <div className="min-w-0">
              <h1 className="whitespace-nowrap text-xl font-bold tracking-wide text-cyan-100 drop-shadow-[0_0_14px_rgba(34,211,238,0.45)] sm:text-2xl">
                MetroSphere
              </h1>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_14px_rgba(74,222,128,0.8)]" />
                <p className="text-xs font-medium text-cyan-400 sm:text-sm">
                  AI Smart City Management Platform
                </p>
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-2xl border border-cyan-400/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.05)] backdrop-blur-xl md:flex">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            Systems Online
          </div>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.65fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 xl:gap-x-16">
          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.55,
            }}
            className="order-1 flex w-full max-w-5xl flex-col items-center text-center lg:col-start-1 lg:row-start-1 lg:items-start lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(6,182,212,0.10)] backdrop-blur-xl">
              <Layers className="h-4 w-4 text-cyan-300" />
              Next-Generation Smart City Platform
            </div>

            <h2 className="mt-6 whitespace-nowrap text-[clamp(2.2rem,11vw,4rem)] font-black leading-none tracking-normal text-cyan-100 drop-shadow-[0_0_34px_rgba(34,211,238,0.42)] sm:text-5xl md:text-6xl xl:text-7xl">
              MetroSphere-AI
            </h2>

            <p className="mt-6 max-w-4xl text-base leading-7 text-slate-300 md:text-lg">
              Advanced AI-powered Smart City Operations Platform integrating traffic,
              CCTV analytics, pollution detection, emergency response, smart parking,
              civic services, infrastructure intelligence and real-time urban command.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.14,
              duration: 0.55,
            }}
            className="order-3 lg:col-start-1 lg:row-start-2 lg:mt-8"
          >
            <div className="mb-5 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
                Smart City Operating System
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.title}
                    initial={{
                      opacity: 0,
                      y: 16,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.02 * index,
                      duration: 0.35,
                    }}
                    className="group relative h-full min-h-[104px] overflow-hidden rounded-2xl border border-cyan-400/10 bg-white/[0.035] p-4 shadow-[0_0_20px_rgba(6,182,212,0.03)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-cyan-400/[0.055] hover:shadow-[0_0_28px_rgba(6,182,212,0.10)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] to-transparent opacity-60" />

                    <div className="relative flex items-start gap-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(6,182,212,0.08)]">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-cyan-100">
                          {feature.title}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
              duration: 0.55,
            }}
            className="order-2 mx-auto flex h-full w-full max-w-[50rem] flex-col justify-end lg:sticky lg:top-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[calc(100vh-9rem)] lg:w-[140%] lg:max-w-none lg:translate-y-32 xl:translate-y-40"
          >
            <div className="glass-panel-strong rounded-3xl border border-cyan-300/30 bg-slate-950/75 p-8 shadow-[0_28px_90px_rgba(0,0,0,0.52),0_0_96px_rgba(6,182,212,0.20)] sm:p-11 lg:p-12">
              <div className="mb-9 flex flex-col items-center text-center">
                <MetroSphereLogo className="mb-6" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
                  Secure Gateway
                </p>

                <h3 className="mt-4 text-[2.8rem] font-black leading-none tracking-normal text-cyan-100 drop-shadow-[0_0_18px_rgba(34,211,238,0.32)] sm:text-[3.2rem] lg:text-[3.5rem]">
                  Google Sign In
                </h3>

                <p className="mt-4 max-w-md text-base leading-7 text-slate-400">
                  Access the MetroSphere AI command center securely with your Google account.
                </p>
              </div>

              {error && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3.5"
                >
                  <AlertTriangle
                    size={18}
                    className="mt-0.5 flex-shrink-0 text-red-400"
                  />

                  <p className="text-sm leading-6 text-red-200">
                    {error}
                  </p>
                </motion.div>
              )}

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogin}
                className="group relative flex h-[5.4rem] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white px-8 text-xl font-black text-slate-950 shadow-[0_18px_50px_rgba(0,0,0,0.32),0_0_26px_rgba(6,182,212,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-[0_22px_60px_rgba(0,0,0,0.38),0_0_38px_rgba(6,182,212,0.18)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-70"
              >
                <span className="absolute left-8 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                  {loading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-slate-950" />
                  ) : (
                    <GoogleLogo />
                  )}
                </span>

                <span className="px-16 text-center">
                  {loading ? 'Connecting...' : 'Continue with Google'}
                </span>
              </button>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex items-center justify-center gap-2 text-center text-xs font-medium text-slate-400">
                  <Shield className="h-3.5 w-3.5 text-cyan-300" />
                  <span>
                    Firebase Authentication - Secure Login
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {['Realtime', 'AI Secure', 'Cloud Ready'].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-cyan-400/10 bg-white/[0.035] px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200 backdrop-blur-xl"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
