import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

import {
  Shield,
  AlertTriangle,
  Loader2
} from 'lucide-react'

import {
  signInWithPopup
} from 'firebase/auth'

import {
  auth,
  provider
} from '@/firebase'
import { MetroSphereLogo } from '@/components/MetroSphereLogo'

export default function Login() {

  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGoogleLogin = async () => {

    try {

      setLoading(true)
      setError('')

      await signInWithPopup(
        auth,
        provider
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

    <motion.div
      initial={{
        opacity: 0,
        y: 30
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.6
      }}
      className="w-full"
    >

      {/* LOGO */}

      <div className="text-center mb-10">

        <motion.div
          whileHover={{
            scale: 1.08,
            rotate: 5
          }}
          whileTap={{
            scale: 0.95
          }}
          className="mx-auto mb-5 flex items-center justify-center"
        >

          <MetroSphereLogo
            animated={false}
            className="h-20 w-20 rounded-3xl"
          />

        </motion.div>

        <h1
          className="
            text-4xl
            font-extrabold
            bg-gradient-to-r
            from-cyan-400
            to-blue-500
            bg-clip-text
            text-transparent
          "
        >
          MetroSphere AI
        </h1>

        <p className="mt-2 text-gray-400 text-sm tracking-wide">
          Intelligent Smart City Command Center
        </p>

      </div>

      {/* LOGIN CARD */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.2
        }}
        className="
          glass-panel-strong
          p-8
          rounded-3xl
          border
          border-white/10
          backdrop-blur-xl
          shadow-2xl
        "
      >

        <div className="flex items-center gap-3 mb-8">

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-cyan-500/10
              flex
              items-center
              justify-center
            "
          >
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>

          <div>

            <h2 className="text-xl font-semibold text-white">
              Secure Authentication
            </h2>

            <p className="text-xs text-gray-500">
              Sign in with your Google account
            </p>

          </div>

        </div>

        {/* ERROR */}

        {error && (

          <motion.div
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="
              mb-5
              p-4
              rounded-xl
              border
              border-red-500/20
              bg-red-500/10
              flex
              items-center
              gap-3
            "
          >

            <AlertTriangle
              className="
                w-5
                h-5
                text-red-400
                flex-shrink-0
              "
            />

            <p className="text-sm text-red-300">
              {error}
            </p>

          </motion.div>

        )}

        {/* GOOGLE BUTTON */}

        <motion.button
          whileHover={{
            scale: 1.02
          }}
          whileTap={{
            scale: 0.98
          }}
          disabled={loading}
          onClick={handleGoogleLogin}
          className="
            w-full
            h-14
            rounded-2xl
            bg-white
            text-black
            font-semibold
            text-base
            transition-all
            duration-300
            hover:bg-gray-100
            hover:shadow-xl
            disabled:opacity-70
            disabled:cursor-not-allowed
            flex
            items-center
            justify-center
            gap-3
          "
        >

          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing In...
            </>
          ) : (
            <>
              <svg
                width="20"
                height="20"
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
                  d="M43.611 20.083H42V20H24v8h11.303a12.05 12.05 0 01-4.084 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
                />
              </svg>

              Continue with Google
            </>
          )}

        </motion.button>

        {/* FOOTER */}

        <div
          className="
            mt-8
            pt-5
            border-t
            border-white/10
            text-center
          "
        >

          <div
            className="
              flex
              items-center
              justify-center
              gap-2
              text-xs
              text-gray-500
            "
          >

            <Shield className="w-3 h-3" />

            <span>
              256-bit Encryption • JWT Secured • Firebase Auth
            </span>

          </div>

        </div>

      </motion.div>

    </motion.div>
  )
}
