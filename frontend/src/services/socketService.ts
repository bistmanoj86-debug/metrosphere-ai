import { io, Socket } from 'socket.io-client'

const getSocketUrl = () => {
  const explicitUrl = import.meta.env.VITE_SOCKET_URL

  if (explicitUrl) return explicitUrl

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  return apiUrl.replace(/\/api\/?$/, '')
}

let socketInstance: Socket | null = null
export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io(getSocketUrl(), {
      autoConnect: false,
      reconnection: false,
      timeout: 5000,
      transports: ['websocket'],
    })

    socketInstance.on('connect_error', () => {
      socketInstance?.disconnect()
    })
  }

  return socketInstance
}

export const connectSocket = () => {
  const activeSocket = getSocket()

  if (!activeSocket.connected && !activeSocket.active) {
    activeSocket.connect()
  }

  return activeSocket
}

export const disconnectSocket = () => {
  socketInstance?.disconnect()
}

export const socket = getSocket()
