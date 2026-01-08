<template>
  <div class="root-shadow-container">
    <h3>方式2: 根元素使用 Shadow DOM</h3>
    <p>下面的区域是一个完整的 Shadow DOM 子树：</p>

    <!-- Shadow DOM 宿主 -->
    <div ref="shadowHost" class="shadow-host"></div>

    <!-- 通过 Teleport 渲染到 Shadow DOM -->
    <Teleport v-if="shadowRoot" :to="shadowRoot.querySelector('div')">
      <div class="root-shadow-demo">
        <h1 class="test-style">Shadow DOM 根元素内的标题</h1>
        <p>这个标题是蓝色的，不受外部样式影响</p>

        <div class="feature-list">
          <h2>特性演示：</h2>
          <ul>
            <li>✓ 样式完全隔离</li>
            <li>✓ 全局 h1 { color: red } 无效</li>
            <li>✓ 使用了 h1 { color: blue }</li>
            <li>✓ 所有样式都在 Shadow DOM 内部定义</li>
          </ul>
        </div>

        <div class="demo-input">
          <input type="text" placeholder="测试输入框样式隔离">
        </div>

        <button>Shadow DOM 内的按钮</button>
        <button @click="$emit('custom-event', '来自 Shadow DOM')">触发事件</button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const shadowHost = ref(null)
const shadowRoot = ref(null)

onMounted(() => {
  // 创建 Shadow DOM
  if (shadowHost.value) {
    shadowRoot.value = shadowHost.value.attachShadow({ mode: 'open' })

    // 创建挂载点
    const mountPoint = document.createElement('div')
    shadowRoot.value.appendChild(mountPoint)

    // 添加样式到 Shadow DOM
    const style = document.createElement('style')
    style.textContent = `
      :host {
        display: block;
        padding: 20px;
        border: 2px solid #2196F3;
        border-radius: 8px;
        background: white;
      }

      * {
        box-sizing: border-box;
      }

      /* 这里的样式会覆盖外部全局样式 */
      h1 {
        color: blue !important;
        font-size: 24px;
      }

      .test-style {
        background-color: lightblue !important;
        padding: 15px;
        border-radius: 4px;
        margin: 10px 0;
      }

      .root-shadow-demo {
        text-align: center;
      }

      .root-shadow-demo h2 {
        color: #2196F3;
      }

      .feature-list {
        text-align: left;
        max-width: 400px;
        margin: 20px auto;
      }

      .feature-list li {
        padding: 8px 0;
        border-bottom: 1px solid #eee;
      }

      button {
        padding: 10px 20px;
        background: #2196F3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        margin: 5px;
      }

      button:hover {
        background: #1976D2;
      }

      .demo-input {
        margin: 15px 0;
      }

      .demo-input input {
        padding: 8px;
        border: 1px solid #ddd;
        border-radius: 4px;
        width: 200px;
      }
    `
    shadowRoot.value.appendChild(style)
  }
})
</script>

<style scoped>
.root-shadow-container {
  margin: 20px 0;
}

.root-shadow-container h3 {
  color: #2196F3;
}

.root-shadow-container > p {
  color: #666;
  margin-bottom: 10px;
}
</style>
