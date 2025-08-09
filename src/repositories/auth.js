import { api } from '@/utils/axios'

export const authRepository = () => ({
  async login(data) {
    return api.post('/auth/login', {
      ...data,
    })
  },
  async register(data) {
    return api.post('/auth/register', {
      ...data,
    })
  },
  async forgotPassword(data) {
    return api.post('/auth/forgot-password', {
      ...data,
    })
  },
  async resetPassword(data) {
    return api.post('/auth/reset-password', {
      ...data,
    })
  },
  async getCurrentUser() {
    return api.get('/auth/user')
  },
  async logout() {
    return api.post('/auth/logout')
  },
})
