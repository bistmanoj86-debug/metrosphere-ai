import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

import { io, Socket } from 'socket.io-client'
import toast from 'react-hot-toast'

import { useAuthStore } from './AuthContext'

type ToastNotificationType = 'success' | 'error' | 'loading'

interface SocketContextType {
  socket: Socket | null
  isConnected: boolean
  emit: (event: string, data?: any) => void
  on: (event: string, callback: (data: any) => void) => void
  off: (event: string, callback?: (data: any) => void) => void
  joinRoom: (room: string) => void
  leaveRoom: (room: string) => void
}

const getSocketUrl = () => {
  const explicitUrl = import.meta.env.VITE_SOCKET_URL

  if (explicitUrl) return explicitUrl

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  return apiUrl.replace(/\/api\/?$/, '')
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const socketRef = useRef<Socket | null>(null)
  const didReportConnectionError = useRef(false)

  const { token, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || !token) {
      socketRef.current?.disconnect()
      socketRef.current = null
      setSocket(null)
      setIsConnected(false)
      return
    }

    const newSocket = io(getSocketUrl(), {
      auth: { token },
      autoConnect: false,
      reconnection: false,
      timeout: 5000,
      transports: ['websocket'],
    })

    socketRef.current = newSocket
    setSocket(newSocket)

    newSocket.on('connect', () => {
      didReportConnectionError.current = false
      setIsConnected(true)

      toast.success('Real-time connection established', {
        duration: 2000,
      })
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
    })

    newSocket.on('connect_error', () => {
      if (!didReportConnectionError.current) {
        didReportConnectionError.current = true
      }

      setIsConnected(false)
      newSocket.disconnect()
    })

    newSocket.on('error', () => {
      setIsConnected(false)
    })

    newSocket.on('notification', (data) => {
      if (!data?.message) return

      const toastType = ['success', 'error', 'loading'].includes(data.type)
        ? (data.type as ToastNotificationType)
        : 'success'

      toast[toastType](data.message, {
        duration: 5000,
        icon: data.icon,
      })
    })

    newSocket.on('emergency_alert', (data) => {
      if (!data?.title) return

      toast.error(`EMERGENCY: ${data.title}`, {
        duration: 10000,
        icon: '!',
      })
    })

    newSocket.connect()

    return () => {
      newSocket.removeAllListeners()
      newSocket.disconnect()

      if (socketRef.current === newSocket) {
        socketRef.current = null
        setSocket(null)
        setIsConnected(false)
      }
    }
  }, [isAuthenticated, token])

  const emit = useCallback(
    (event: string, data?: any) => {
      socket?.emit(event, data)
    },
    [socket],
  )

  const on = useCallback(
    (event: string, callback: (data: any) => void) => {
      socket?.on(event, callback)
    },
    [socket],
  )

  const off = useCallback(
    (event: string, callback?: (data: any) => void) => {
      if (callback) {
        socket?.off(event, callback)
      } else {
        socket?.off(event)
      }
    },
    [socket],
  )

  const joinRoom = useCallback(
    (room: string) => {
      socket?.emit('join_room', room)
    },
    [socket],
  )

  const leaveRoom = useCallback(
    (room: string) => {
      socket?.emit('leave_room', room)
    },
    [socket],
  )

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        emit,
        on,
        off,
        joinRoom,
        leaveRoom,
      }}
    >
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => {
  const context = useContext(SocketContext)

  if (!context) {
    throw new Error('useSocket must be used within SocketProvider')
  }

  return context
}
