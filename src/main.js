import '@/assets/css/style.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'

import App from './App.vue'
import router from './router'
import { primevueConfig } from '../primevue.theme'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(PrimeVue, primevueConfig)
app.use(ToastService)
app.use(ConfirmationService)

app.mount('#app')
