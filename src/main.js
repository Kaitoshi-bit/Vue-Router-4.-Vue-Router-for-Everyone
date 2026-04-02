import { createApp } from 'vue'
import App from './App.vue'
import router from './router'  // ← без /index.js, просто './router'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        dark: true,
        colors: {
          primary: '#7C4DFF',
          secondary: '#FF6B6B',
          success: '#4CAF50',
          warning: '#FFC107',
          info: '#2196F3',
          error: '#F44336',
          background: '#1A1A2E',
          surface: '#16213E'
        }
      }
    }
  }
})

const app = createApp(App)
app.use(vuetify)
app.use(router)
app.mount('#app')