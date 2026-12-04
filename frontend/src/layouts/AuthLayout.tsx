import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const particles = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  drift: ((index * 29) % 42) - 21,
  duration: 6 + (index % 7),
}))

export function AuthLayout() {
  const location = useLocation()
  const isFullWidthAuthRoute = location.pathname === '/login'

  return (
    <div className="metro-aurora min-h-screen w-full relative overflow-x-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 cyber-grid opacity-25" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,182,212,0.14),transparent_36%,rgba(139,92,246,0.12)_68%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-blue-500/10 to-transparent" />

        {/* Floating particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            initial={{
              y: 0,
            }}
            animate={{
              x: [0, particle.drift, 0],
              y: [0, -36, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div
        className={
          isFullWidthAuthRoute
            ? 'relative z-10 min-h-screen w-full'
            : 'relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-10'
        }
      >
        <div className={isFullWidthAuthRoute ? 'w-full' : 'w-full max-w-md px-4'}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
