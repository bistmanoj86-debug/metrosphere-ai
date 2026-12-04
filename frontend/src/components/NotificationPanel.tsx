import { motion, AnimatePresence } from 'framer-motion'

import { useNotifications } from '@/context/NotificationContext'

import {
  X,
  Bell,
  Check,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Trash2,
  ExternalLink,
} from 'lucide-react'

interface NotificationPanelProps {
  onClose: () => void
}

const typeConfig = {
  info: {
    icon: Info,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },

  success: {
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },

  warning: {
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },

  error: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
  },

  emergency: {
    icon: AlertTriangle,
    color: 'text-red-500',
    bg: 'bg-red-500/20',
    border: 'border-red-500/30',
  },
}

export function NotificationPanel({
  onClose,
}: NotificationPanelProps) {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
  } = useNotifications()

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full w-full bg-[#0b1120]/95 backdrop-blur-2xl border-l border-cyan-500/20 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_25px_rgba(6,182,212,0.25)]">
                <Bell className="w-5 h-5 text-white" />
              </div>

              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Notifications
              </h2>

              <p className="text-xs text-gray-500">
                {unreadCount} unread messages
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={markAllAsRead}
              title="Mark all as read"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <Check className="w-4 h-4" />
            </button>

            <button
              onClick={clearAll}
              title="Clear all"
              className="p-2 rounded-xl bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 flex gap-2 border-b border-white/5 overflow-x-auto scrollbar-none">
        {[
          'All',
          'Unread',
          'Emergency',
          'System',
        ].map((filter) => (
          <button
            key={filter}
            className="px-4 py-1.5 text-xs rounded-full bg-white/5 border border-white/5 text-gray-400 hover:bg-cyan-500/10 hover:border-cyan-500/20 hover:text-cyan-300 transition-all whitespace-nowrap"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin scrollbar-thumb-cyan-500/20">
        {notifications.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-5">
              <Bell className="w-10 h-10 text-gray-600" />
            </div>

            <h3 className="text-white font-medium">
              No Notifications
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              You're all caught up.
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {notifications.map(
              (notification, index) => {
                const config =
                  typeConfig[
                    notification.type as keyof typeof typeConfig
                  ] || typeConfig.info

                const Icon = config.icon

                return (
                  <motion.div
                    key={notification.id}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95,
                    }}
                    transition={{
                      delay: index * 0.03,
                    }}
                    onClick={() =>
                      markAsRead(notification.id)
                    }
                    className={`group relative p-4 rounded-2xl border backdrop-blur-sm transition-all cursor-pointer hover:scale-[1.01] ${
                      notification.read
                        ? 'bg-white/[0.03] border-white/5'
                        : `${config.bg} ${config.border}`
                    }`}
                  >
                    {/* Unread Dot */}
                    {!notification.read && (
                      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    )}

                    <div className="flex gap-3">
                      {/* Icon */}
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${config.bg} border border-white/5 flex-shrink-0`}
                      >
                        <Icon
                          className={`w-5 h-5 ${config.color}`}
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3
                              className={`text-sm font-semibold ${
                                notification.read
                                  ? 'text-gray-400'
                                  : 'text-white'
                              }`}
                            >
                              {notification.title}
                            </h3>

                            <p className="mt-1 text-xs leading-relaxed text-gray-500">
                              {notification.message}
                            </p>
                          </div>

                          <span className="text-[10px] text-gray-600 whitespace-nowrap">
                            {new Date(
                              notification.timestamp
                            ).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>

                        {/* Action */}
                        {notification.action && (
                          <button className="mt-3 flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                            <ExternalLink className="w-3 h-3" />

                            {notification.action.label}
                          </button>
                        )}
                      </div>

                      {/* Delete */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          removeNotification(
                            notification.id
                          )
                        }}
                        className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-white/10 text-gray-500 hover:text-red-400 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )
              }
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  )
}