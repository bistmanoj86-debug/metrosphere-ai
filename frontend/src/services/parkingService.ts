import apiClient from './apiClient'

export const parkingService = {
  getParkingLots: async () => {
    const response = await apiClient.get('/parking/lots')
    return response.data
  },

  getParkingSlots: async (lotId: string) => {
    const response = await apiClient.get(`/parking/lots/${lotId}/slots`)
    return response.data
  },

  getParkingHeatmap: async () => {
    const response = await apiClient.get('/parking/heatmap')
    return response.data
  },

  reserveSlot: async (lotId: string, slotId: string, duration: number) => {
    const response = await apiClient.post('/parking/reserve', { lotId, slotId, duration })
    return response.data
  },

  getOccupancyPredictions: async (lotId: string) => {
    const response = await apiClient.get('/parking/predictions', { params: { lotId } })
    return response.data
  },

  getParkingAnalytics: async () => {
    const response = await apiClient.get('/parking/analytics')
    return response.data
  },

  getVehicleTracking: async () => {
    const response = await apiClient.get('/parking/tracking')
    return response.data
  },
}
