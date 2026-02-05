import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'

// // Figma（Paidsystem-design）由来のCSSをそのまま使う
import './assets/index.css'

createApp(App).use(router).mount('#app')
