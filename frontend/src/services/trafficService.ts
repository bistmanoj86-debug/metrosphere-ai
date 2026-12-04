import apiClient from './apiClient'

export const trafficService = {
  getTrafficData: async (params?: { zone?: string; timeRange?: string }) => {
    const response = await apiClient.get('/traffic/data', { params })
    return response.data
  },

  getCongestionData: async () => {
    const response = await apiClient.get('/traffic/congestion')
    return response.data
  },

  getTrafficPredictions: async (hours: number = 24) => {
    const response = await apiClient.get('/traffic/predictions', { params: { hours } })
    return response.data
  },

  getSignalStatus: async () => {
    const response = await apiClient.get('/traffic/signals')
    return response.data
  },

  updateSignal: async (signalId: string, data: any) => {
    const response = await apiClient.put(`/traffic/signals/${signalId}`, data)
    return response.data
  },

  getVehicleData: async (params?: { type?: string; zone?: string }) => {
    const response = await apiClient.get('/traffic/vehicles', { params })
    return response.data
  },

  getAccidentData: async () => {
    const response = await apiClient.get('/traffic/accidents')
    return response.data
  },

  getRouteOptimization: async (origin: string, destination: string) => {
    const response = await apiClient.post('/traffic/route', { origin, destination })
    return response.data
  },

  getHeatmapData: async () => {
    const response = await apiClient.get('/traffic/heatmap')
    return response.data
  },

  getTrafficAnalytics: async (period: string = '7d') => {
    const response = await apiClient.get('/traffic/analytics', { params: { period } })
    return response.data
  },

  getLiveTraffic: async () => {
    const response = await apiClient.get('/traffic/live')
    return response.data
  },

  detectAnomalies: async () => {
    const response = await apiClient.get('/traffic/anomalies')
    return response.data
  },

  getPeakHours: async () => {
    const response = await apiClient.get('/traffic/peak-hours')
    return response.data
  },

  getSmartSignals: async () => {
    const response = await apiClient.get('/traffic/smart-signals')
    return response.data
  },

  optimizeSignals: async (zoneId: string) => {
    const response = await apiClient.post('/traffic/optimize-signals', { zoneId })
    return response.data
  },
}
