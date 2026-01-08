<template>
  <div class="shadow-host-wrapper">
    <h3>方式1: 单个组件使用 Shadow DOM</h3>
    <p>下面的卡片使用了 Shadow DOM，内部样式完全隔离：</p>

    <!-- Shadow DOM 宿主元素 -->
    <div ref="shadowHost" class="shadow-host">
      <!-- Vue 组件将被渲染到 Shadow DOM 中 -->
    </div>

    <!-- 通过 Teleport 将内容渲染到 Shadow DOM 中 -->
    <Teleport v-if="shadowRoot" :to="shadowRoot.querySelector('div')">
      <ShadowContent />
    </Teleport>

    <div class="external-content">
      <p class="test-style">这是组件内 Shadow DOM 外部的内容（应该是黄色背景）</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance } from 'vue'
import ShadowContent from './ShadowContent.vue'

const shadowHost = ref(null)
const shadowRoot = ref(null)

onMounted(() => {
  // 创建 Shadow DOM
  if (shadowHost.value) {
    shadowRoot.value = shadowHost.value.attachShadow({ mode: 'open' })

    // 创建挂载点
    const mountPoint = document.createElement('div')
    shadowRoot.value.appendChild(mountPoint)

    // 创建样式
    const style = document.createElement('style')
    style.textContent = `
      :host {
        display: block;
        padding: 20px;
        border: 2px solid #42b983;
        border-radius: 8px;
        background: white;
      }
      /* Shadow DOM 内部的样式 - 不会影响外部 */
      h1 {
        color: blue !important;
      }
      .test-style {
        background-color: lightblue !important;
        padding: 10px;
        border-radius: 4px;
      }
    `
    shadowRoot.value.appendChild(style)
  }
})

// 暴露给子组件使用
defineExpose({
  shadowRoot
})
</script>

<style scoped>
.shadow-host-wrapper {
  margin: 20px 0;
}

.shadow-host-wrapper h3 {
  color: #42b983;
}

.shadow-host-wrapper > p {
  color: #666;
  margin-bottom: 10px;
}

.external-content {
  margin-top: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
