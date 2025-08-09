import { STORAGE_THEME_KEY } from '@/utils/constants'
import { onMounted, ref, watch } from 'vue'

const darkClassName = 'dark'

export const useColorScheme = () => {
  const isDark = ref(false)
  const currentColor = ref('light')

  const getSystemTheme = () => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  const loadTheme = () => {
    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY)
    currentColor.value = savedTheme || getSystemTheme()
    isDark.value = currentColor.value === 'dark'
    applyTheme()
  }

  const applyTheme = () => {
    document.documentElement.classList.toggle(darkClassName, isDark.value)
  }

  const toggleScheme = () => {
    isDark.value = !isDark.value
    currentColor.value = isDark.value ? 'dark' : 'light'
    localStorage.setItem(STORAGE_THEME_KEY, currentColor.value)
  }

  const systemThemeListener = (e) => {
    if (!localStorage.getItem(STORAGE_THEME_KEY)) {
      currentColor.value = e.matches ? 'dark' : 'light'
      isDark.value = e.matches
      applyTheme()
    }
  }

  onMounted(() => {
    loadTheme()
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', systemThemeListener)
  })

  watch(currentColor, (newVal) => {
    localStorage.setItem(STORAGE_THEME_KEY, newVal)
    applyTheme()
  })

  return { currentColor, toggleScheme }
}
