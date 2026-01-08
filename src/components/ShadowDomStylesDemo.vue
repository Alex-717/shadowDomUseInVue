<script setup>
import { ref, onMounted } from 'vue'
import shadowStyles from './shadow-dom.css?raw'

const shadowHost = ref(null)

onMounted(() => {
  if (!shadowHost.value) return

  const shadowRoot = shadowHost.value.attachShadow({ mode: 'open' })
  const mountPoint = document.createElement('div')
  shadowRoot.appendChild(mountPoint)

  // 方式1: 使用 Vite ?raw 导入 CSS 文件（推荐）
  const style = document.createElement('style')
  style.textContent = shadowStyles
  shadowRoot.appendChild(style)

  // 方式2: 使用 Constructable Stylesheets（需要现代浏览器）
  // const sheet = new CSSStyleSheet()
  // await sheet.replace(shadowStyles)
  // shadowRoot.adoptedStyleSheets = [sheet]
})
</script>

<template>
  <div>
    <h3>更优雅的 Shadow DOM 样式写法</h3>
    <div ref="shadowHost"></div>
    <Teleport :to="shadowHost?.shadowRoot?.querySelector('div') || 'body'">
      <div class="demo-content">
        <h1>样式已隔离</h1>
      </div>
    </Teleport>
  </div>
</template>
