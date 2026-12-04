import apiClient from './apiClient'

export const energyService = {
  getEnergyUsage: async (params?: { zone?: string; period?: string }) => {
    const response = await apiClient.get('/energy/usage', { params })
    return response.data
  },

  getEnergyAnalytics: async () => {
    const response = await apiClient.get('/energy/analytics')
    return response.data
  },

  getStreetLights: async () => {
    const response = await apiClient.get('/energy/street-lights')
    return response.data
  },

  getStreetLightStatus: async () => {
    const response = await apiClient.get('/energy/street-lights/status')
    return response.data
  },

  getStreetLightAnalytics: async () => {
    const response = await apiClient.get('/energy/street-lights/analytics')
    return response.data
  },

  getStreetLightMap: async () => {
    const response = await apiClient.get('/energy/street-lights/map')
    return response.data
  },

  getStreetLightMotionEvents: async () => {
    const response = await apiClient.get('/energy/street-lights/motion-events')
    return response.data
  },

  getStreetLightFaults: async () => {
    const response = await apiClient.get('/energy/street-lights/faults')
    return response.data
  },

  getEnergyPredictions: async () => {
    const response = await apiClient.get('/energy/predictions')
    return response.data
  },

  controlStreetLight: async (lightId: string, status: boolean) => {
    const response = await apiClient.put(`/energy/street-lights/${lightId}`, {
      status: status ? 'on' : 'off',
    })
    return response.data
  },

  simulateMotionEvent: async () => {
    const response = await apiClient.post('/energy/street-lights/simulate-motion')
    return response.data
  },
}
