import { useAuthStore } from '@/stores/auth'
import { authRepository } from '@/repositories/auth'
import { contactsRepository } from '@/repositories/contacts'
import { hideLoader, showLoader } from '@/stores/loader'

export const authMiddleware = (to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated && to.name !== 'Login') {
    return next({ name: 'Login' })
  }

  if (to.name?.match(/^(Login|Register|Index)$/) && authStore.isAuthenticated) {
    return next({ name: 'Contacts' })
  }

  next()
}

export const fetchUserMiddleware = async (to, from, next) => {
  const authStore = useAuthStore()
  const authRepo = authRepository()
  if (authStore.isAuthenticated && !authStore.user) {
    await authRepo
      .getCurrentUser()
      .then((data) => authStore.setUser(data))
      .catch(() => {
        authStore.setUser(null)
        authStore.setToken(null)
      })
  }

  next()
}

export const fetchContact = async (to, from, next) => {
  showLoader()
  try {
    const { id } = to.params
    const contactsRepo = contactsRepository()
    const response = await contactsRepo.get(id)

    to.meta.contact = response
    hideLoader()
    next()
  } catch (error) {
    hideLoader()
    console.error('Failed to fetch post:', error)
    next('/404')
  }
}
