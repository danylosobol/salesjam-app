<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { AppContainer, AppLoader, AppLogo } from '@/components/app'
import { Button, Toast } from 'primevue'
import { useColorScheme } from '@/composables/useColorScheme'
import { useAuthStore } from './stores/auth'
import { computed } from 'vue'
import { loadingState } from './stores/loader'

const { currentColor, toggleScheme } = useColorScheme()
const authStore = useAuthStore()
const navigation = computed(() => [
  ...(!authStore.isAuthenticated
    ? [
        {
          name: 'Login',
          title: 'Login',
        },
        {
          name: 'Register',
          title: 'Register',
        },
      ]
    : [
        {
          name: 'Logout',
          title: 'Logout',
        },
      ]),
])
</script>

<template>
  <div class="flex min-h-svh flex-col bg-background">
    <header
      class="sticky z-10 w-full left-0 top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-dashed border-cyan-500 dark:border-white"
    >
      <AppContainer class="md:border-dashed md:border-x border-cyan-500 dark:border-white">
        <div class="flex items-center py-2">
          <RouterLink to="/">
            <AppLogo class="max-h-[25px] aspect-[160/40] text-black dark:text-white"
          /></RouterLink>
          <div class="ml-auto flex items-center">
            <nav v-if="navigation && navigation.length > 0">
              <ul class="flex items-center gap-3">
                <li v-for="(navItem, index) in navigation" :key="index">
                  <RouterLink :to="{ name: navItem.name }">{{ navItem.title }}</RouterLink>
                </li>
              </ul>
            </nav>
            <Button
              class="ml-4 self-center shrink-0 p-1! aspect-square"
              :icon="currentColor === 'dark' ? 'pi pi-moon' : 'pi pi-sun'"
              @click="toggleScheme"
              aria-label="Toggle theme"
              size="small"
            />
          </div>
        </div>
      </AppContainer>
    </header>
    <main class="flex flex-1 flex-col">
      <AppContainer class="md:border-dashed md:border-x border-cyan-500 dark:border-white flex-1">
        <RouterView />
      </AppContainer>
    </main>
    <Teleport to="body">
      <Toast />
    </Teleport>
  </div>
  <Transition name="fade" v-if="loadingState.isLoading">
    <AppLoader />
  </Transition>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
