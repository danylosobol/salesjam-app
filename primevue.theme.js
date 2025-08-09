// src/theme/primevue-theme.js
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

export const CyanPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{cyan.50}',
      100: '{cyan.100}',
      200: '{cyan.200}',
      300: '{cyan.300}',
      400: '{cyan.400}',
      500: '{cyan.500}',
      600: '{cyan.600}',
      700: '{cyan.700}',
      800: '{cyan.800}',
      900: '{cyan.900}',
      950: '{cyan.950}',
    },
    colorScheme: {
      light: {
        primary: {
          color: '{cyan.500}',
          hoverColor: '{cyan.600}',
          activeColor: '{cyan.700}',
        },
      },
      dark: {
        primary: {
          color: '{cyan.400}',
          hoverColor: '{cyan.300}',
          activeColor: '{cyan.200}',
        },
      },
    },
  },
})

export const primevueConfig = {
  theme: {
    preset: CyanPreset,
    options: {
      darkModeSelector: '.dark',
    },
  },
  ripple: true,
}
