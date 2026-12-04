import apiClient from './apiClient'

export const emergencyService = {
  getActiveEmergencies: async () => {
    const response = await apiClient.get('/emergency/active')
    return response.data
  },

  getEmergencyHistory: async (params?: { startDate?: string; endDate?: string }) => {
    const response = await apiClient.get('/emergency/history', { params })
    return response.data
  },

  createEmergency: async (data: {
    type: string
    location: { lat: number; lng: number; address: string }
    severity: 'low' | 'medium' | 'high' | 'critical'
    description: string
    contact?: string
  }) => {
    const response = await apiClient.post('/emergency/create', data)
    return response.data
  },

  updateEmergencyStatus: async (id: string, status: string) => {
    const response = await apiClient.put(`/emergency/${id}/status`, { status })
    return response.data
  },

  getAmbulanceLocations: async () => {
    const response = await apiClient.get('/emergency/ambulances')
    return response.data
  },

  getHospitalAvailability: async () => {
    const response = await apiClient.get('/emergency/hospitals')
    return response.data
  },

  getFireStations: async () => {
    const response = await apiClient.get('/emergency/fire-stations')
    return response.data
  },

  getPoliceUnits: async () => {
    const response = await apiClient.get('/emergency/police')
    return response.data
  },

  getGreenCorridors: async () => {
    const response = await apiClient.get('/emergency/green-corridors')
    return response.data
  },

  createGreenCorridor: async (data: {
    emergencyId: string
    route: any[]
    priority: number
  }) => {
    const response = await apiClient.post('/emergency/green-corridor', data)
    return response.data
  },

  getDisasterAlerts: async () => {
    const response = await apiClient.get('/emergency/disasters')
    return response.data
  },

  getSOSAlerts: async () => {
    const response = await apiClient.get('/emergency/sos')
    return response.data
  },

  respondToSOS: async (id: string, response: string) => {
    const response_data = await apiClient.post(`/emergency/sos/${id}/respond`, { response })
    return response_data.data
  },

  getEmergencyAnalytics: async () => {
    const response = await apiClient.get('/emergency/analytics')
    return response.data
  },

  getResponseTimeStats: async () => {
    const response = await apiClient.get('/emergency/response-times')
    return response.data
  },
}
