import apiClient from './apiClient'

export const droneService = {
  getDrones: async () => {
    const response = await apiClient.get('/drones')
    return response.data
  },

  getDroneFeed: async (droneId: string) => {
    const response = await apiClient.get(`/drones/${droneId}/feed`)
    return response.data
  },

  getDroneLocations: async () => {
    const response = await apiClient.get('/drones/locations')
    return response.data
  },

  getAerialTraffic: async () => {
    const response = await apiClient.get('/drones/aerial-traffic')
    return response.data
  },

  getDisasterSurveillance: async () => {
    const response = await apiClient.get('/drones/disaster')
    return response.data
  },

  getCrowdMonitoring: async () => {
    const response = await apiClient.get('/drones/crowd')
    return response.data
  },

  getObjectDetection: async (droneId: string) => {
    const response = await apiClient.get(`/drones/${droneId}/detections`)
    return response.data
  },

  getRestrictedZoneAlerts: async () => {
    const response = await apiClient.get('/drones/restricted-zones')
    return response.data
  },

  controlDrone: async (droneId: string, command: string) => {
    const response = await apiClient.post(`/drones/${droneId}/control`, { command })
    return response.data
  },
}
