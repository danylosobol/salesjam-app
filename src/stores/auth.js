import { AUTH_TOKEN } from '@/utils/constants'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem(AUTH_TOKEN) ?? null,
  }),

  getters: {
    getCurrentUser: (state) => state.user,
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    setUser(user) {
      if (!user) {
        this.user = null
        return
      }

      this.user = user
    },

    setToken(token) {
      if (!token) {
        this.token = null
        localStorage.removeItem(AUTH_TOKEN)
        return
      }
      localStorage.setItem(AUTH_TOKEN, token)
      this.token = token
    },
  },
})
