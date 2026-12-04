import apiClient from './apiClient'

export const citizenService = {
  getComplaints: async (params?: { status?: string; category?: string }) => {
    const response = await apiClient.get('/citizen/complaints', { params })
    return response.data
  },

  createComplaint: async (data: {
    title: string
    description: string
    category: string
    location: { lat: number; lng: number }
    images?: string[]
  }) => {
    const response = await apiClient.post('/citizen/complaints', data)
    return response.data
  },

  getComplaintById: async (id: string) => {
    const response = await apiClient.get(`/citizen/complaints/${id}`)
    return response.data
  },

  updateComplaint: async (id: string, data: any) => {
    const response = await apiClient.put(`/citizen/complaints/${id}`, data)
    return response.data
  },

  getPublicServices: async () => {
    const response = await apiClient.get('/citizen/services')
    return response.data
  },

  getServiceStatus: async (serviceId: string) => {
    const response = await apiClient.get(`/citizen/services/${serviceId}`)
    return response.data
  },

  submitFeedback: async (data: { serviceId: string; rating: number; comment: string }) => {
    const response = await apiClient.post('/citizen/feedback', data)
    return response.data
  },

  getDigitalIdentity: async () => {
    const response = await apiClient.get('/citizen/identity')
    return response.data
  },

  getApprovals: async () => {
    const response = await apiClient.get('/citizen/approvals')
    return response.data
  },

  submitApproval: async (data: { type: string; documents: string[]; details: any }) => {
    const response = await apiClient.post('/citizen/approvals', data)
    return response.data
  },

  getCityInfo: async () => {
    const response = await apiClient.get('/citizen/city-info')
    return response.data
  },
}
