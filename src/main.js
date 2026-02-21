import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

import { registerSW } from 'virtual:pwa-register'

registerSW()

const app = createApp(App)

app.use(createPinia())

app.mount('#app')
