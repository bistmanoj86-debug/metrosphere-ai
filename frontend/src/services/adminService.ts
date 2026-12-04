import apiClient from './apiClient'

export const adminService = {
  getUsers: async (params?: { role?: string; status?: string }) => {
    const response = await apiClient.get('/admin/users', { params })
    return response.data
  },

  getUserById: async (id: string) => {
    const response = await apiClient.get(`/admin/users/${id}`)
    return response.data
  },

  createUser: async (data: any) => {
    const response = await apiClient.post('/admin/users', data)
    return response.data
  },

  updateUser: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/users/${id}`, data)
    return response.data
  },

  deleteUser: async (id: string) => {
    const response = await apiClient.delete(`/admin/users/${id}`)
    return response.data
  },

  getCityZones: async () => {
    const response = await apiClient.get('/admin/zones')
    return response.data
  },

  createZone: async (data: any) => {
    const response = await apiClient.post('/admin/zones', data)
    return response.data
  },

  updateZone: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/zones/${id}`, data)
    return response.data
  },

  deleteZone: async (id: string) => {
    const response = await apiClient.delete(`/admin/zones/${id}`)
    return response.data
  },

  getSystemLogs: async (params?: { type?: string; startDate?: string; endDate?: string }) => {
    const response = await apiClient.get('/admin/logs', { params })
    return response.data
  },

  getReports: async () => {
    const response = await apiClient.get('/admin/reports')
    return response.data
  },

  generateReport: async (type: string, params: any) => {
    const response = await apiClient.post('/admin/reports/generate', { type, params })
    return response.data
  },

  getSystemStats: async () => {
    const response = await apiClient.get('/admin/stats')
    return response.data
  },

  getAIAnalytics: async () => {
    const response = await apiClient.get('/admin/ai-analytics')
    return response.data
  },

  getSecurityLogs: async () => {
    const response = await apiClient.get('/admin/security-logs')
    return response.data
  },

  updateSystemSettings: async (settings: any) => {
    const response = await apiClient.put('/admin/settings', settings)
    return response.data
  },

  getBackupStatus: async () => {
    const response = await apiClient.get('/admin/backups')
    return response.data
  },

  triggerBackup: async () => {
    const response = await apiClient.post('/admin/backups/trigger')
    return response.data
  },
}
