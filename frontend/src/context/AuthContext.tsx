import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from 'react'

import {
  onAuthStateChanged,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth'

import { auth } from '@/firebase'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  permissions: string[]
  lastLogin: string
  twoFactorEnabled: boolean
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  token: string | null
  refreshToken: string | null
}

interface AuthContextType extends AuthState {

  login: (
    email: string,
    password: string,
    otp?: string
  ) => Promise<void>

  logout: () => Promise<void>
}

const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  )

const STORAGE_USER_KEY = 'metrosphere_user'

const createDemoUser = (
  id: string,
  name: string,
  email: string,
  role: 'admin' | 'user'
): User => ({
  id,
  name,
  email,
  role,
  permissions: [],
  lastLogin: new Date().toISOString(),
  twoFactorEnabled: false,
})

const readStoredAuthState = (): AuthState => {
  const token = localStorage.getItem('token')
  const refreshToken = localStorage.getItem('refreshToken')
  const rawUser = localStorage.getItem(STORAGE_USER_KEY)

  if (!token || !rawUser) {
    return {
      user: null,
      isAuthenticated: false,
      isLoading: true,
      token: null,
      refreshToken: null,
    }
  }

  try {
    const user = JSON.parse(rawUser) as User

    return {
      user,
      isAuthenticated: true,
      isLoading: false,
      token,
      refreshToken,
    }
  } catch {
    localStorage.removeItem(STORAGE_USER_KEY)
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')

    return {
      user: null,
      isAuthenticated: false,
      isLoading: true,
      token: null,
      refreshToken: null,
    }
  }
}

const persistAuthState = (user: User, token: string, refreshToken: string | null = null) => {
  localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user))
  localStorage.setItem('token', token)

  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken)
  } else {
    localStorage.removeItem('refreshToken')
  }
}

const clearStoredAuthState = () => {
  localStorage.removeItem(STORAGE_USER_KEY)
  localStorage.removeItem('token')
  localStorage.removeItem('refreshToken')
}

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {

  const [state, setState] =
    useState<AuthState>(() => readStoredAuthState())

  // =====================================
  // FIREBASE AUTH LISTENER
  // =====================================

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (firebaseUser: FirebaseUser | null) => {

          if (firebaseUser) {

            const appUser: User = {

              id: firebaseUser.uid,

              name:
                firebaseUser.displayName ||
                'Metro User',

              email:
                firebaseUser.email || '',

              role:
                firebaseUser.email ===
                'admin@gmail.com'
                  ? 'admin'
                  : 'user',

              permissions: [],

              lastLogin:
                new Date().toISOString(),

              twoFactorEnabled: false,
            }

            const nextState = {

              user: appUser,

              isAuthenticated: true,

              isLoading: false,

              token: 'firebase-auth-token',

              refreshToken: null,
            }

            persistAuthState(appUser, nextState.token)
            setState(nextState)

          } else {

            setState((prev) => {
              if (prev.isAuthenticated && prev.token) {
                return {
                  ...prev,
                  isLoading: false,
                }
              }

              clearStoredAuthState()

              return {
                user: null,

                isAuthenticated: false,

                isLoading: false,

                token: null,

                refreshToken: null,
              }
            })
          }
        }
      )

    return () => unsubscribe()

  }, [])

  // =====================================
  // NORMAL LOGIN
  // =====================================

  const login = useCallback(async (
    email: string,
    password: string
  ) => {

    // ADMIN LOGIN

    if (
      email === 'admin@gmail.com' &&
      password === '123456'
    ) {

      const user = createDemoUser(
        '1',
        'Metro Admin',
        'admin@gmail.com',
        'admin'
      )

      persistAuthState(user, 'admin-token')

      setState({

        user,

        isAuthenticated: true,

        isLoading: false,

        token: 'admin-token',

        refreshToken: null,
      })

      return
    }

    // USER LOGIN

    if (
      email === 'user@gmail.com' &&
      password === '123456'
    ) {

      const user = createDemoUser(
        '2',
        'Metro User',
        'user@gmail.com',
        'user'
      )

      persistAuthState(user, 'user-token')

      setState({

        user,

        isAuthenticated: true,

        isLoading: false,

        token: 'user-token',

        refreshToken: null,
      })

      return
    }

    throw new Error(
      'Invalid email or password'
    )
  }, [])

  // =====================================
  // LOGOUT
  // =====================================

  const logout = useCallback(async () => {

    await signOut(auth)
    clearStoredAuthState()

    setState({

      user: null,

      isAuthenticated: false,

      isLoading: false,

      token: null,

      refreshToken: null,
    })
  }, [])

  const value = useMemo(() => ({
    ...state,
    login,
    logout,
  }), [login, logout, state])

  return (

    <AuthContext.Provider
      value={value}
    >

      {children}

    </AuthContext.Provider>
  )
}

export const useAuthStore = () => {

  const context = useContext(AuthContext)

  if (!context) {

    throw new Error(
      'useAuthStore must be used within AuthProvider'
    )
  }

  return context
}
