import apiClient from './apiClient'

export const cctvService = {
  getCameras: async () => {
    const response = await apiClient.get('/cctv/cameras')
    return response.data
  },

  getCameraFeed: async (cameraId: string) => {
    const response = await apiClient.get(`/cctv/cameras/${cameraId}/feed`)
    return response.data
  },

  getDetections: async (params?: { cameraId?: string; type?: string }) => {
    const response = await apiClient.get('/cctv/detections', { params })
    return response.data
  },

  getVehicleDetections: async () => {
    const response = await apiClient.get('/cctv/vehicles')
    return response.data
  },

  getCrowdAnalysis: async () => {
    const response = await apiClient.get('/cctv/crowd')
    return response.data
  },

  getAccidentDetections: async () => {
    const response = await apiClient.get('/cctv/accidents')
    return response.data
  },

  getViolations: async () => {
    const response = await apiClient.get('/cctv/violations')
    return response.data
  },

  getNumberPlates: async () => {
    const response = await apiClient.get('/cctv/number-plates')
    return response.data
  },

  getFaceRecognition: async () => {
    const response = await apiClient.get('/cctv/face-recognition')
    return response.data
  },

  getSurveillanceAnalytics: async () => {
    const response = await apiClient.get('/cctv/analytics')
    return response.data
  },

  getRestrictedZones: async () => {
    const response = await apiClient.get('/cctv/restricted-zones')
    return response.data
  },

  getSecurityAlerts: async () => {
    const response = await apiClient.get('/cctv/security-alerts')
    return response.data
  },
}
