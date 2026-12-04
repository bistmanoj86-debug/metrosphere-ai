import apiClient from './apiClient'

export const wasteService = {
  getWasteData: async () => {
    const response = await apiClient.get('/waste/data')
    return response.data
  },

  getBinStatus: async () => {
    const response = await apiClient.get('/waste/bins')
    return response.data
  },

  getCollectionRoutes: async () => {
    const response = await apiClient.get('/waste/routes')
    return response.data
  },

  getRecyclingData: async () => {
    const response = await apiClient.get('/waste/recycling')
    return response.data
  },

  getWasteAnalytics: async () => {
    const response = await apiClient.get('/waste/analytics')
    return response.data
  },

  getCleanlinessScore: async () => {
    const response = await apiClient.get('/waste/cleanliness')
    return response.data
  },

  optimizeRoutes: async () => {
    const response = await apiClient.post('/waste/optimize-routes')
    return response.data
  },
}
