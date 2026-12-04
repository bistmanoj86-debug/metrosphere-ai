import apiClient from './apiClient'

export const authService = {
  login: async (credentials: { email: string; password: string; otp?: string }) => {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  register: async (data: {
    name: string
    email: string
    password: string
    department?: string
    phone?: string
  }) => {
    const response = await apiClient.post('/auth/register', data)
    return response.data
  },

  verifyToken: async (token: string) => {
    const response = await apiClient.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` },
    })
    return response.data
  },

  refreshToken: async (refreshToken: string) => {
    const response = await apiClient.post('/auth/refresh', { refreshToken })
    return response.data
  },

  verifyOTP: async (otp: string) => {
    const response = await apiClient.post('/auth/verify-otp', { otp })
    return response.data.valid
  },

  resendOTP: async () => {
    const response = await apiClient.post('/auth/resend-otp')
    return response.data
  },

  forgotPassword: async (email: string) => {
    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data
  },

  resetPassword: async (token: string, password: string) => {
    const response = await apiClient.post('/auth/reset-password', { token, password })
    return response.data
  },

  updateProfile: async (data: Partial<{ name: string; email: string; avatar: string }>) => {
    const response = await apiClient.put('/auth/profile', data)
    return response.data
  },

  changePassword: async (data: { currentPassword: string; newPassword: string }) => {
    const response = await apiClient.put('/auth/change-password', data)
    return response.data
  },

  enable2FA: async () => {
    const response = await apiClient.post('/auth/2fa/enable')
    return response.data
  },

  verify2FA: async (code: string) => {
    const response = await apiClient.post('/auth/2fa/verify', { code })
    return response.data
  },

  getSessions: async () => {
    const response = await apiClient.get('/auth/sessions')
    return response.data
  },

  revokeSession: async (sessionId: string) => {
    const response = await apiClient.delete(`/auth/sessions/${sessionId}`)
    return response.data
  },
}
