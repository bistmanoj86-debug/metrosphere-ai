import { motion } from 'framer-motion'

import { MetroSphereLogo } from './MetroSphereLogo'

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#050816] flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated Rings */}
        <div className="relative w-32 h-32 flex items-center justify-center mb-10">
          {/* Glow */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute inset-0 rounded-full bg-cyan-500/10 blur-2xl"
          />

          {/* Ring 1 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 rounded-full border border-cyan-500/20"
          />

          {/* Ring 2 */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-3 rounded-full border-2 border-cyan-400/50 border-t-transparent"
          />

          {/* Ring 3 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-6 rounded-full border-2 border-purple-500/60 border-b-transparent"
          />

          {/* Center Logo */}
          <motion.div
            animate={{
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="relative"
          >
            <MetroSphereLogo
              animated={false}
              className="h-16 w-16 rounded-[1.35rem]"
            />
          </motion.div>
        </div>

        {/* Title */}
        <motion.h1
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-3xl md:text-4xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"
        >
          MetroSphere AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          animate={{
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0.2,
          }}
          className="mt-3 text-sm md:text-base text-gray-500 max-w-md"
        >
          Initializing Smart City Intelligence Systems...
        </motion.p>

        {/* Progress */}
        <div className="w-72 mt-8">
          <div className="relative h-2 overflow-hidden rounded-full bg-white/5 border border-white/10">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
            />
          </div>

          {/* Labels */}
          <div className="flex items-center justify-between mt-3 text-[11px] uppercase tracking-widest text-gray-600">
            <span>AI Core</span>
            <span>Traffic Grid</span>
            <span>Systems Online</span>
          </div>
        </div>

        {/* Status */}
        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-10 flex items-center gap-2 text-xs text-cyan-400"
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

          <span>
            Establishing secure neural connection...
          </span>
        </motion.div>
      </div>
    </div>
  )
}
