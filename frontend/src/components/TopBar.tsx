import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

import { useAuthStore } from '@/context/AuthContext'
import { useNotifications } from '@/context/NotificationContext'
import { useSocket } from '@/context/SocketContext'
import { MetroSphereLogo } from '@/components/MetroSphereLogo'

import {
  Bell,
  Search,
  Menu,
  MessageSquare,
  User,
  LogOut,
  Settings,
  ChevronDown,
  Wifi,
  WifiOff,
  Shield,
} from 'lucide-react'

interface TopBarProps {
  onToggleSidebar: () => void
  onToggleNotifications: () => void
  onToggleAIChat: () => void
  sidebarCollapsed: boolean
}

export function TopBar({
  onToggleSidebar,
  onToggleNotifications,
  onToggleAIChat,
}: TopBarProps) {

  const { user, logout } = useAuthStore()

  const { unreadCount } = useNotifications()

  const { isConnected } = useSocket()

  const [showProfile, setShowProfile] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (

    <header
      className="
        relative
        z-[99999]
        h-20
        flex
        items-center
        justify-between
        px-4
        md:px-6
        overflow-visible
      "
    >

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.03] via-transparent to-purple-500/[0.03]" />

      {/* LEFT SECTION */}
      <div className="relative z-10 flex items-center gap-4">

        {/* Sidebar Toggle */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onToggleSidebar}
          className="
            p-3
            rounded-2xl
            bg-white/[0.04]
            border
            border-white/10
            text-gray-400
            hover:text-white
            hover:bg-cyan-500/10
            hover:border-cyan-500/20
            transition-all
            duration-300
            shadow-[0_0_15px_rgba(0,255,255,0.03)]
          "
        >

          <Menu className="w-5 h-5" />

        </motion.button>

        <MetroSphereLogo className="h-10 w-10 md:hidden" />

        {/* Breadcrumb */}
        <div className="hidden md:flex flex-col">

          <div className="flex items-center gap-2 text-sm">

            <span className="text-cyan-400 font-semibold tracking-wide">
              MetroSphere AI
            </span>

            <span className="text-gray-600">
              /
            </span>

            <span className="text-gray-400">
              Smart Command Center
            </span>

          </div>

          <span className="text-xs text-gray-600 mt-0.5">
            Real-time AI Urban Intelligence Platform
          </span>

        </div>

      </div>

      {/* CENTER SEARCH */}
      <div className="relative z-10 flex-1 max-w-2xl mx-6 hidden md:block">

        <div className="relative group">

          {/* Glow */}
          <div className="absolute inset-0 rounded-2xl bg-cyan-500/0 group-hover:bg-cyan-500/[0.03] blur-xl transition-all duration-300" />

          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400 z-10" />

          <input
            type="text"
            placeholder="Search AI systems, analytics, maps, alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="
              relative
              w-full
              h-12
              pl-12
              pr-5
              rounded-2xl
              bg-white/[0.04]
              border
              border-white/10
              text-sm
              text-white
              placeholder-gray-500
              outline-none
              backdrop-blur-xl
              focus:border-cyan-500/30
              focus:bg-cyan-500/[0.02]
              transition-all
              duration-300
              shadow-[0_0_20px_rgba(0,255,255,0.03)]
            "
          />

        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="relative z-10 flex items-center gap-3">

        {/* Connection Status */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="
            hidden
            lg:flex
            relative
            z-0
            items-center
            gap-2
            px-4
            py-2
            rounded-2xl
            bg-white/[0.04]
            border
            border-white/10
            backdrop-blur-xl
          "
        >

          {isConnected ? (
            <>
              <span className="relative flex">

                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />

                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />

              </span>

              <Wifi className="w-4 h-4 text-green-400" />

              <span className="text-xs font-medium text-green-400">
                System Online
              </span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4 text-red-400" />

              <span className="text-xs font-medium text-red-400">
                Offline
              </span>
            </>
          )}

        </motion.div>

        {/* Time */}
        <div className="hidden xl:flex flex-col text-right px-3">

          <span className="text-sm font-mono text-cyan-300 tracking-wide">
            {currentTime}
          </span>

          <span className="text-[11px] text-gray-500">
            {currentDate}
          </span>

        </div>

        {/* AI Chat */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onToggleAIChat}
          className="
            relative
            p-3
            rounded-2xl
            bg-white/[0.04]
            border
            border-white/10
            text-gray-400
            hover:text-cyan-300
            hover:bg-cyan-500/[0.06]
            transition-all
            duration-300
          "
        >

          <MessageSquare className="w-5 h-5" />

          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

        </motion.button>

        {/* Notifications */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onToggleNotifications}
          className="
            relative
            p-3
            rounded-2xl
            bg-white/[0.04]
            border
            border-white/10
            text-gray-400
            hover:text-white
            hover:bg-white/[0.06]
            transition-all
            duration-300
          "
        >

          <Bell className="w-5 h-5" />

          {unreadCount > 0 && (

            <motion.span
              initial={{
                scale: 0,
              }}
              animate={{
                scale: 1,
              }}
              className="
                absolute
                -top-1
                -right-1
                min-w-[20px]
                h-5
                px-1
                flex
                items-center
                justify-center
                rounded-full
                bg-red-500
                text-[10px]
                font-bold
                text-white
                shadow-[0_0_10px_rgba(239,68,68,0.5)]
              "
            >

              {unreadCount > 9 ? '9+' : unreadCount}

            </motion.span>

          )}

        </motion.button>

        {/* PROFILE */}
        <div className="relative z-[9999999]">

          <motion.button
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() => setShowProfile(!showProfile)}
            className="
              flex
              items-center
              gap-3
              p-2
              rounded-2xl
              bg-white/[0.04]
              border
              border-white/10
              hover:bg-white/[0.06]
              transition-all
              duration-300
            "
          >

            {/* Avatar */}
            <div
              className="
                relative
                w-10
                h-10
                rounded-2xl
                bg-gradient-to-br
                from-cyan-400
                to-blue-600
                flex
                items-center
                justify-center
                shadow-[0_0_20px_rgba(0,255,255,0.25)]
              "
            >

              <User className="w-5 h-5 text-white" />

              <div className="absolute inset-0 rounded-2xl border border-white/20" />

            </div>

            {/* User Info */}
            <div className="hidden md:flex flex-col text-left">

              <span className="text-sm text-white font-medium">
                {user?.name || 'Admin'}
              </span>

              <span className="text-xs text-gray-500">
                {user?.role || 'Super Admin'}
              </span>

            </div>

            <ChevronDown className="w-4 h-4 text-gray-500" />

          </motion.button>

          {/* PROFILE DROPDOWN */}
          <AnimatePresence>

            {showProfile && (

              <motion.div
                style={{
                  zIndex: 9999999,
                }}
                initial={{
                  opacity: 0,
                  y: 10,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="
  fixed
  right-6
  top-24
  w-64
  rounded-3xl
  bg-[#0f172a]
  border
  border-cyan-500/20
  shadow-2xl
  z-[99999999]
"
              >

                {/* User Info */}
                <div className="p-5 border-b border-white/10">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">

                      <User className="w-6 h-6 text-white" />

                    </div>

                    <div>

                      <p className="text-sm font-semibold text-white">
                        {user?.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {user?.email}
                      </p>

                    </div>

                  </div>

                </div>

                {/* Menu */}
                <div className="p-2 flex flex-col gap-1">

                  <Link
                    to="/profile"
                    className="
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      text-sm
                      text-gray-400
                      hover:text-white
                      hover:bg-white/[0.05]
                      transition-all
                    "
                  >

                    <User className="w-4 h-4" />

                    Profile

                  </Link>

                  <Link
                    to="/settings"
                    className="
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      text-sm
                      text-gray-400
                      hover:text-white
                      hover:bg-white/[0.05]
                      transition-all
                    "
                  >

                    <Settings className="w-4 h-4" />

                    Settings

                  </Link>

                  <Link
                    to="/security"
                    className="
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      text-sm
                      text-gray-400
                      hover:text-white
                      hover:bg-white/[0.05]
                      transition-all
                    "
                  >

                    <Shield className="w-4 h-4" />

                    Security

                  </Link>

                </div>

                {/* Logout */}
                <div className="p-2 border-t border-white/10">

                  <button
                    onClick={logout}
                    className="
                      w-full
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      text-sm
                      text-red-400
                      hover:text-red-300
                      hover:bg-red-500/10
                      transition-all
                    "
                  >

                    <LogOut className="w-4 h-4" />

                    Logout

                  </button>

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

    </header>

  )

}
