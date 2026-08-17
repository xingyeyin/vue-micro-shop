import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import Vant, { showToast } from 'vant'
import 'vant/lib/index.css'
import './styles/global.css'
import App from './App.vue'

const app = createApp(App)

app.config.errorHandler = (err, vm, info) => {
  console.error('Global error:', err, info)
  showToast({
    message: '系统出现异常，请稍后重试',
    icon: 'error'
  })
}

app.use(createPinia())
app.use(router)
app.use(Vant)
app.mount('#app')
