import { useId } from 'react'
import { motion } from 'framer-motion'

type MetroSphereLogoProps = {
  className?: string
  animated?: boolean
}

export function MetroSphereLogo({
  className = '',
  animated = true,
}: MetroSphereLogoProps) {
  const logoId = useId().replace(/:/g, '')
  const badgeId = `${logoId}-badge`
  const depthId = `${logoId}-depth`
  const markId = `${logoId}-mark`
  const glowId = `${logoId}-glow`

  return (
    <motion.div
      whileHover={animated ? {
        scale: 1.06,
        rotate: 1,
      } : undefined}
      whileTap={animated ? {
        scale: 0.96,
      } : undefined}
      className={`
        relative
        h-11
        w-11
        overflow-hidden
        rounded-[1rem]
        flex
        items-center
        justify-center
        flex-shrink-0
        bg-slate-950
        shadow-[0_0_28px_rgba(6,182,212,0.34),inset_0_1px_0_rgba(255,255,255,0.18)]
        ${className}
      `}
      aria-label="MetroSphere AI"
    >
      <svg
        aria-hidden="true"
        className="h-full w-full"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={badgeId} x1="9" y1="7" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#67E8F9" />
            <stop offset="0.46" stopColor="#0EA5E9" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id={depthId} x1="18" y1="10" x2="50" y2="55" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0F172A" stopOpacity="0.2" />
            <stop offset="1" stopColor="#020617" stopOpacity="0.72" />
          </linearGradient>

          <linearGradient id={markId} x1="15" y1="14" x2="49" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8FAFC" />
            <stop offset="0.34" stopColor="#CFFAFE" />
            <stop offset="0.72" stopColor="#38BDF8" />
            <stop offset="1" stopColor="#DBEAFE" />
          </linearGradient>

          <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="0 0 0 0 0.15 0 0 0 0 0.82 0 0 0 0 1 0 0 0 0.6 0"
              result="cyanGlow"
            />
            <feMerge>
              <feMergeNode in="cyanGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="5" y="5" width="54" height="54" rx="16" fill={`url(#${badgeId})`} />
        <rect x="7" y="7" width="50" height="50" rx="14" fill={`url(#${depthId})`} />
        <rect x="5.75" y="5.75" width="52.5" height="52.5" rx="15.25" stroke="white" strokeOpacity="0.26" strokeWidth="1.5" />
        <rect x="12" y="12" width="40" height="40" rx="11" stroke="#7DD3FC" strokeOpacity="0.16" />

        <path d="M15 21H25" stroke="#BAE6FD" strokeOpacity="0.38" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M39 43H49" stroke="#BAE6FD" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M16 45H23V38" stroke="#67E8F9" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M48 19H41V26" stroke="#67E8F9" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

        <circle cx="15" cy="21" r="1.7" fill="#A5F3FC" fillOpacity="0.88" />
        <circle cx="49" cy="43" r="1.7" fill="#A5F3FC" fillOpacity="0.78" />
        <circle cx="23" cy="38" r="1.35" fill="#38BDF8" fillOpacity="0.76" />
        <circle cx="41" cy="26" r="1.35" fill="#38BDF8" fillOpacity="0.72" />

        <path d="M18 16.5H46" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
        <path d="M18 47.5H46" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
        <path d="M16.5 18V46" stroke="white" strokeOpacity="0.08" strokeWidth="1" />
        <path d="M47.5 18V46" stroke="white" strokeOpacity="0.08" strokeWidth="1" />

        <path
          d="M17 46V19C17 17.9 17.9 17 19 17H24.5C25.25 17 25.94 17.42 26.28 18.09L32 29.45L37.72 18.09C38.06 17.42 38.75 17 39.5 17H45C46.1 17 47 17.9 47 19V46H38.7V31.95L33.8 41.02C33.45 41.67 32.76 42.08 32 42.08C31.24 42.08 30.55 41.67 30.2 41.02L25.3 31.95V46H17Z"
          fill={`url(#${markId})`}
          filter={`url(#${glowId})`}
        />
        <path
          d="M20.2 42.8V20.6H23.55L30.28 33.9C30.63 34.58 31.28 35 32 35C32.72 35 33.37 34.58 33.72 33.9L40.45 20.6H43.8V42.8H41.9V25.42L34.68 39.02C34.14 40.04 33.13 40.68 32 40.68C30.87 40.68 29.86 40.04 29.32 39.02L22.1 25.42V42.8H20.2Z"
          fill="#020617"
          fillOpacity="0.16"
        />
        <path d="M19 17H24.5C25.25 17 25.94 17.42 26.28 18.09L32 29.45L37.72 18.09C38.06 17.42 38.75 17 39.5 17H45" stroke="white" strokeOpacity="0.36" strokeWidth="1" strokeLinecap="round" />
        <path d="M10 11.5C19.5 7.2 35.8 6.6 50.5 15" stroke="white" strokeOpacity="0.16" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </motion.div>
  )
}
