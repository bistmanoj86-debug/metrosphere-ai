import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import {
  LayoutDashboard,
  TrafficCone,
  Map,
  Brain,
  AlertTriangle,
  Wind,
  Camera,
  Bus,
  Zap,
  Droplets,
  Trash2,
  ParkingSquare,
  Plane,
  Box,
  Users,
  Shield,
  Settings,
  Command,
  Activity,
  Lightbulb,
} from 'lucide-react'

import { MetroSphereLogo } from '@/components/MetroSphereLogo'

interface SidebarProps {
  collapsed: boolean
}

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },

  { path: '/command-center', label: 'AI Command Center', icon: Command, badge: 'LIVE' },

  { path: '/traffic', label: 'Traffic Management', icon: TrafficCone, badge: null },

  { path: '/map', label: 'Live Map & GIS', icon: Map, badge: 'LIVE' },

  { path: '/analytics', label: 'AI Analytics', icon: Brain, badge: null },

  { path: '/emergency', label: 'Emergency Management', icon: AlertTriangle, badge: null },

  { path: '/pollution', label: 'Pollution Monitoring', icon: Wind, badge: null },

  { path: '/cctv', label: 'CCTV Analytics', icon: Camera, badge: null },

  { path: '/transport', label: 'Smart Transport', icon: Bus, badge: null },

  { path: '/energy', label: 'Energy Management', icon: Zap, badge: null },

  { path: '/street-lighting', label: 'Street Lighting', icon: Lightbulb, badge: null },

  { path: '/water', label: 'Water Management', icon: Droplets, badge: null },

  { path: '/waste', label: 'Waste Management', icon: Trash2, badge: null },

  { path: '/parking', label: 'Smart Parking', icon: ParkingSquare, badge: null },

  { path: '/drones', label: 'Drone Surveillance', icon: Plane, badge: null },

  { path: '/digital-twin', label: 'Digital Twin', icon: Box, badge: '3D' },

  { path: '/citizen', label: 'Citizen Portal', icon: Users, badge: null },

  { path: '/admin', label: 'Admin Panel', icon: Shield, badge: null },

  { path: '/settings', label: 'Settings', icon: Settings, badge: null },
]

export function Sidebar({ collapsed }: SidebarProps) {

  const location = useLocation()

  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (

    <div
      className="
        h-full
        flex
        flex-col
        overflow-hidden
        bg-[#0b1020]/95
        backdrop-blur-2xl
        border-r
        border-cyan-500/10
        shadow-[0_0_30px_rgba(0,255,255,0.05)]
      "
    >

      {/* ================= LOGO ================= */}

      <div className="relative p-4 border-b border-cyan-500/10">

        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.03] to-purple-500/[0.03]" />

        <div className="relative flex items-center gap-3">

          <MetroSphereLogo />

          <AnimatePresence>

            {!collapsed && (

              <motion.div
                initial={{
                  opacity: 0,
                  x: -15,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -15,
                }}
                className="overflow-hidden"
              >

                <h1 className="text-lg font-bold tracking-wide text-white whitespace-nowrap">
                  MetroSphere
                </h1>

                <div className="flex items-center gap-2">

                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                  <p className="text-xs text-cyan-400 font-medium whitespace-nowrap">
                    AI Smart City
                  </p>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

      {/* ================= MENU ================= */}

      <nav
        className="
          flex-1
          overflow-y-auto
          py-5
          px-2
          scrollbar-thin
          scrollbar-thumb-cyan-500/10
          scrollbar-track-transparent
        "
      >

        <div className="space-y-2">

          {menuItems.map((item) => {

            const isActive = location.pathname === item.path

            const Icon = item.icon

            return (

              <NavLink
                key={item.path}
                to={item.path}
                className="relative block group"
                onMouseEnter={() => setHoveredItem(item.path)}
                onMouseLeave={() => setHoveredItem(null)}
              >

                {/* ACTIVE TAB */}
                {isActive && (

                  <motion.div
                    layoutId="active-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                    }}
                    className="
                      absolute
                      inset-0
                      rounded-2xl
                      bg-cyan-500/10
                      border
                      border-cyan-400/20
                      shadow-[0_0_25px_rgba(0,255,255,0.12)]
                    "
                  />

                )}

                <div
                  className={`
                    relative
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3.5
                    rounded-2xl
                    transition-all
                    duration-300
                    overflow-hidden
                    ${
                      isActive
                        ? 'text-cyan-300'
                        : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                    }
                  `}
                >

                  {/* Hover Glow */}
                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      transition-opacity
                      duration-300
                      bg-gradient-to-r
                      from-cyan-500/[0.04]
                      to-purple-500/[0.04]
                    "
                  />

                  {/* Icon */}
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                    }}
                    className="relative z-10"
                  >

                    <Icon
                      className={`
                        w-5
                        h-5
                        flex-shrink-0
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? 'text-cyan-300 drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]'
                            : ''
                        }
                      `}
                    />

                  </motion.div>

                  {/* Label */}
                  <AnimatePresence>

                    {!collapsed && (

                      <motion.span
                        initial={{
                          opacity: 0,
                          width: 0,
                        }}
                        animate={{
                          opacity: 1,
                          width: 'auto',
                        }}
                        exit={{
                          opacity: 0,
                          width: 0,
                        }}
                        className="
                          relative
                          z-10
                          text-sm
                          font-medium
                          whitespace-nowrap
                          overflow-hidden
                        "
                      >

                        {item.label}

                      </motion.span>

                    )}

                  </AnimatePresence>

                  {/* Badge */}
                  {item.badge && !collapsed && (

                    <motion.span
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      className={`
                        relative
                        z-10
                        ml-auto
                        px-2.5
                        py-1
                        text-[10px]
                        rounded-full
                        font-semibold
                        tracking-wide
                        ${
                          item.badge === 'LIVE'
                            ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                            : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/20'
                        }
                      `}
                    >

                      {item.badge}

                    </motion.span>

                  )}

                </div>

                {/* TOOLTIP */}
                {collapsed && hoveredItem === item.path && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      x: -10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    className="
                      absolute
                      left-full
                      top-1/2
                      -translate-y-1/2
                      ml-3
                      px-4
                      py-2.5
                      rounded-xl
                      bg-[#111827]
                      border
                      border-white/10
                      shadow-[0_0_20px_rgba(0,0,0,0.4)]
                      backdrop-blur-xl
                      whitespace-nowrap
                      z-[999]
                    "
                  >

                    <div className="flex items-center gap-2">

                      <span className="text-sm text-white font-medium">
                        {item.label}
                      </span>

                      {item.badge && (

                        <span className="px-2 py-0.5 text-[10px] rounded-full bg-red-500/20 text-red-400">

                          {item.badge}

                        </span>

                      )}

                    </div>

                  </motion.div>

                )}

              </NavLink>

            )

          })}

        </div>

      </nav>

      {/* ================= FOOTER STATUS ================= */}

      <div className="relative p-4 border-t border-cyan-500/10">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.02] to-purple-500/[0.02]" />

        <div className="relative flex items-center gap-3">

          <div className="relative">

            <Activity className="w-4 h-4 text-green-400" />

            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-green-400 animate-ping" />

          </div>

          <AnimatePresence>

            {!collapsed && (

              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                className="flex flex-col"
              >

                <span className="text-xs text-white font-medium">
                  Systems Online
                </span>

                <span className="text-[10px] text-gray-500">
                  All AI services active
                </span>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

    </div>

  )

}
