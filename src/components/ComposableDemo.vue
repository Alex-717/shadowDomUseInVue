<script setup>
import { ref } from 'vue'
import { useShadowDom } from '../composables/useShadowDom'
import shadowStyles from './composable-demo-styles.css?raw'

// 使用 composable 创建 Shadow DOM
const { shadowHost, shadowRoot } = useShadowDom(shadowStyles, {
  useConstructableStylesheet: false  // 设为 true 使用 CSSStyleSheet API
})

const count = ref(0)
</script>

<template>
  <div class="composable-wrapper">
    <h3>使用 useShadowDom Composable（最优雅 ⭐）</h3>
    <p>通过 composable 封装，代码更简洁、可复用：</p>

    <div ref="shadowHost"></div>

    <Teleport v-if="shadowRoot" :to="shadowRoot.querySelector('div')">
      <div class="composable-demo">
        <h1>Composable 方式创建的 Shadow DOM</h1>
        <p>一行代码完成 Shadow DOM 创建和样式注入</p>

        <div class="counter">
          <button @click="count--">-</button>
          <span>{{ count }}</span>
          <button @click="count++">+</button>
        </div>

        <div class="features">
          <h3>优势：</h3>
          <ul>
            <li>✓ 代码复用性强</li>
            <li>✓ 样式在独立的 CSS 文件中</li>
            <li>✓ 支持 Constructable Stylesheets</li>
            <li>✓ 自动创建挂载点</li>
          </ul>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.composable-wrapper {
  margin: 20px 0;
}

.composable-wrapper h3 {
  color: #9c27b0;
}

.composable-wrapper > p {
  color: #666;
}
</style>
