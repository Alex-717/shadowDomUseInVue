import { createApp } from 'vue'
import App from './App.vue'

// 方式1: 将整个应用挂载到 Shadow DOM 中
// createApp(App).mount('#app')

// 方式2: 在 App 组件内部使用 Shadow DOM（推荐的方式）
createApp(App).mount('#app')
