import apiClient from './apiClient'

export const aiService = {
  getAIInsights: async () => {
    const response = await apiClient.get('/ai/insights')
    return response.data
  },

  getPredictions: async (type: string) => {
    const response = await apiClient.get('/ai/predictions', { params: { type } })
    return response.data
  },

  getTrafficPrediction: async () => {
    const response = await apiClient.get('/ai/predict/traffic')
    return response.data
  },

  getAqiForecast: async () => {
    const response = await apiClient.get('/ai/predict/aqi')
    return response.data
  },

  getAccidentRiskPrediction: async () => {
    const response = await apiClient.get('/ai/predict/accident-risk')
    return response.data
  },

  getEmergencyProbability: async () => {
    const response = await apiClient.get('/ai/predict/emergency-probability')
    return response.data
  },

  getCrowdDensityForecast: async () => {
    const response = await apiClient.get('/ai/predict/crowd-density')
    return response.data
  },

  getEnergyConsumptionForecast: async () => {
    const response = await apiClient.get('/ai/predict/energy-consumption')
    return response.data
  },

  getFutureTrendAnalytics: async () => {
    const response = await apiClient.get('/ai/trend/future')
    return response.data
  },

  getPredictiveHeatmap: async () => {
    const response = await apiClient.get('/ai/heatmap/predictive')
    return response.data
  },

  getSmartAlerts: async () => {
    const response = await apiClient.get('/ai/alerts/smart')
    return response.data
  },

  getRecommendations: async () => {
    const response = await apiClient.get('/ai/recommendations')
    return response.data
  },

  getAnomalyDetection: async () => {
    const response = await apiClient.get('/ai/anomalies')
    return response.data
  },

  getCityBehavior: async () => {
    const response = await apiClient.get('/ai/city-behavior')
    return response.data
  },

  getMobilityPrediction: async () => {
    const response = await apiClient.get('/ai/mobility')
    return response.data
  },

  getSmartRecommendations: async () => {
    const response = await apiClient.get('/ai/smart-recommendations')
    return response.data
  },

  chatWithAI: async (
    message: string,
    context?: any,
    signal?: AbortSignal,
    history?: Array<{ role: 'user' | 'assistant'; content: string }>,
  ) => {
    const response = await apiClient.post(
      '/ai/chat',
      { message, context, history },
      {
        signal,
        skipAuthRedirect: true,
        timeout: 12000,
      },
    )
    return response.data
  },

  getVoiceCommand: async (audio: Blob) => {
    const formData = new FormData()
    formData.append('audio', audio)
    const response = await apiClient.post('/ai/voice', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  getDigitalTwinData: async () => {
    const response = await apiClient.get('/ai/digital-twin')
    return response.data
  },

  getBlockchainRecords: async () => {
    const response = await apiClient.get('/ai/blockchain')
    return response.data
  },

  getEdgeAnalytics: async () => {
    const response = await apiClient.get('/ai/edge')
    return response.data
  },
}
