import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router' // تأكد أن لديك ملف router.js
import i18n from './i18n'     // تأكد أن لديك ملف i18n.js

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')