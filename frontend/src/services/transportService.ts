import apiClient from './apiClient'

export const transportService = {
  getBusRoutes: async () => {
    const response = await apiClient.get('/transport/buses')
    return response.data
  },

  getBusLocation: async (busId: string) => {
    const response = await apiClient.get(`/transport/buses/${busId}/location`)
    return response.data
  },

  getMetroRoutes: async () => {
    const response = await apiClient.get('/transport/metro')
    return response.data
  },

  getMetroStatus: async () => {
    const response = await apiClient.get('/transport/metro/status')
    return response.data
  },

  getETAPredictions: async (routeId: string, stopId: string) => {
    const response = await apiClient.get('/transport/eta', { params: { routeId, stopId } })
    return response.data
  },

  getPassengerAnalytics: async () => {
    const response = await apiClient.get('/transport/passengers')
    return response.data
  },

  getRouteOptimization: async () => {
    const response = await apiClient.get('/transport/optimization')
    return response.data
  },

  getSmartTicketing: async () => {
    const response = await apiClient.get('/transport/ticketing')
    return response.data
  },

  validateTicket: async (qrCode: string) => {
    const response = await apiClient.post('/transport/validate-ticket', { qrCode })
    return response.data
  },

  getEVAnalytics: async () => {
    const response = await apiClient.get('/transport/ev')
    return response.data
  },

  getRideSharing: async () => {
    const response = await apiClient.get('/transport/ride-sharing')
    return response.data
  },

  getMultiModalRoutes: async (origin: string, destination: string) => {
    const response = await apiClient.post('/transport/multi-modal', { origin, destination })
    return response.data
  },

  getCrowdPrediction: async (stationId: string) => {
    const response = await apiClient.get('/transport/crowd-prediction', { params: { stationId } })
    return response.data
  },
}
