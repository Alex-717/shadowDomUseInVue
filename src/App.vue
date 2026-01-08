<template>
  <div class="app-container">
    <h1>Vue3 Shadow DOM 演示</h1>

    <div class="controls">
      <button @click="toggleMode">
        切换模式: {{ mode === 'component' ? '组件 Shadow DOM' : '根元素 Shadow DOM' }}
      </button>
    </div>

    <div class="demo-area">
      <!-- 外部的 h1 - 应该是红色的（受全局样式影响） -->
      <h1 class="test-style">这是外部的 h1 标题</h1>

      <!-- 方式1: 单个组件使用 Shadow DOM -->
      <Transition name="fade">
        <ShadowDomComponent v-if="showComponent && mode === 'component'" />
      </Transition>

      <!-- 方式2: 根元素使用 Shadow DOM -->
      <Transition name="fade">
        <RootShadowDom v-if="showComponent && mode === 'root'" />
      </Transition>
    </div>

    <div class="explanation">
      <h2>说明：</h2>
      <ul>
        <li><strong>红色标题</strong>：受全局样式影响（在 Shadow DOM 外部）</li>
        <li><strong>蓝色标题</strong>：在 Shadow DOM 内部，不受外部样式影响</li>
        <li>查看开发者工具可以看到 Shadow DOM 的边界</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ShadowDomComponent from './components/ShadowDomComponent.vue'
import RootShadowDom from './components/RootShadowDom.vue'

const mode = ref('component') // 'component' 或 'root'
const showComponent = ref(true)

const toggleMode = () => {
  showComponent.value = false
  setTimeout(() => {
    mode.value = mode.value === 'component' ? 'root' : 'component'
    showComponent.value = true
  }, 100)
}
</script>

<style>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.controls {
  margin: 20px 0;
}

.controls button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
}

.controls button:hover {
  background: #3aa876;
}

.demo-area {
  margin: 30px 0;
  padding: 20px;
  border: 2px dashed #ccc;
  border-radius: 8px;
}

.explanation {
  margin-top: 30px;
  padding: 20px;
  background: white;
  border-radius: 8px;
}

.explanation h2 {
  margin-top: 0;
}

.explanation ul {
  line-height: 1.8;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
