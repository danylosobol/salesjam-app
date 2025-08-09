import { authMiddleware, fetchContact, fetchUserMiddleware } from './middlewares'
import { useToast } from 'primevue'
import { TOAST_LIFETIME } from '@/utils/constants'
import { authRepository } from '@/repositories/auth'
import { useAuthStore } from '@/stores/auth'
import { setAuthTokenToApi } from '@/utils/axios'

export const loadRoutes = async () => {
  const routes = [
    {
      path: '/',
      component: () => import('@/pages/Index.vue'),
      name: 'Index',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
    },
    {
      path: '/login',
      component: () => import('@/pages/auth/Login.vue'),
      name: 'Login',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
    },
    {
      path: '/register',
      component: () => import('@/pages/auth/Register.vue'),
      name: 'Register',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
    },
    {
      path: '/forgot-password',
      component: () => import('@/pages/auth/ForgotPassword.vue'),
      name: 'ForgotPassword',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
    },
    {
      path: '/reset-password',
      component: () => import('@/pages/auth/ResetPassword.vue'),
      name: 'ResetPassword',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
    },
    {
      path: '/contacts',
      beforeEnter: [authMiddleware, fetchUserMiddleware],
      meta: {
        requiresAuth: true,
      },
      children: [
        {
          path: '',
          component: () => import('@/pages/contacts/Index.vue'),
          name: 'Contacts',
        },
        {
          path: ':id',
          component: () => import('@/pages/contacts/[id].vue'),
          name: 'SingleContact',
          beforeEnter: fetchContact,
        },
      ],
    },
    {
      path: '/logout',
      name: 'Logout',
      beforeEnter: (to, from, next) => {
        const toast = useToast()
        const authRepo = authRepository()
        const authStore = useAuthStore()
        toast.add({
          severity: 'success',
          summary: 'You have successfully logged out.',
          life: TOAST_LIFETIME,
        })

        authRepo.logout().then(() => {
          setAuthTokenToApi(null)
          authStore.setToken(null)
          authStore.setUser(null)
          next('/')
        })
      },
    },
  ]

  return routes
}
