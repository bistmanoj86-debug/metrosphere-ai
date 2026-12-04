import apiClient from './apiClient'

export const pollutionService = {
  getCurrentAQI: async (zone?: string) => {
    const response = await apiClient.get('/pollution/aqi', { params: { zone } })
    return response.data
  },

  getPollutionHistory: async (params?: { zone?: string; days?: number }) => {
    const response = await apiClient.get('/pollution/history', { params })
    return response.data
  },

  getPollutionPredictions: async (days: number = 7) => {
    const response = await apiClient.get('/pollution/predictions', { params: { days } })
    return response.data
  },

  getPollutionHeatmap: async () => {
    const response = await apiClient.get('/pollution/heatmap')
    return response.data
  },

  getSensorData: async () => {
    const response = await apiClient.get('/pollution/sensors')
    return response.data
  },

  getPollutantBreakdown: async (zone?: string) => {
    const response = await apiClient.get('/pollution/breakdown', { params: { zone } })
    return response.data
  },

  getWeatherCorrelation: async () => {
    const response = await apiClient.get('/pollution/weather-correlation')
    return response.data
  },

  getPollutionAlerts: async () => {
    const response = await apiClient.get('/pollution/alerts')
    return response.data
  },

  getEnvironmentalAnalytics: async () => {
    const response = await apiClient.get('/pollution/analytics')
    return response.data
  },

  getCO2Analytics: async () => {
    const response = await apiClient.get('/pollution/co2')
    return response.data
  },

  getAreaWiseData: async () => {
    const response = await apiClient.get('/pollution/area-wise')
    return response.data
  },
}
