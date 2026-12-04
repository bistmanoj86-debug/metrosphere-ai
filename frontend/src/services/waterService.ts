import apiClient from './apiClient'

export const waterService = {
  getWaterOverview: async () => {
    const response = await apiClient.get('/water/overview')
    return response.data
  },

  getWaterTanks: async () => {
    const response = await apiClient.get('/water/tanks')
    return response.data
  },

  getLeakAlerts: async () => {
    const response = await apiClient.get('/water/leaks')
    return response.data
  },

  getWaterUsage: async (period = 'weekly') => {
    const response = await apiClient.get('/water/usage', { params: { period } })
    return response.data
  },

  getSupplyStatus: async () => {
    const response = await apiClient.get('/water/supply-status')
    return response.data
  },

  getWaterAnalytics: async () => {
    const response = await apiClient.get('/water/analytics')
    return response.data
  },

  getWaterMapData: async () => {
    const response = await apiClient.get('/water/map')
    return response.data
  },

  updateSupplyControl: async (zone: string, action: 'open' | 'restrict' | 'maintenance') => {
    const response = await apiClient.post('/water/control', { zone, action })
    return response.data
  },
}
