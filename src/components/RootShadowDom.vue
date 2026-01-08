<script setup>
import { ref, onMounted } from 'vue'
// 方式1: 使用 Vite ?raw 导入 CSS 文件（推荐 - 最优雅）
import shadowDomStyles from './root-shadow-styles.css?raw'

const inputValue = ref('')
const shadowHost = ref(null)
const shadowRoot = ref(null)

onMounted(() => {
  // 创建 Shadow DOM
  if (shadowHost.value) {
    shadowRoot.value = shadowHost.value.attachShadow({ mode: 'open' })

    // 创建挂载点
    const mountPoint = document.createElement('div')
    shadowRoot.value.appendChild(mountPoint)

    // ============ 样式注入方式对比 ============

    // 【方式1】使用 Vite ?raw 导入 CSS 文件（推荐 ⭐）
    const style = document.createElement('style')
    style.textContent = shadowDomStyles  // 从 CSS 文件导入
    shadowRoot.value.appendChild(style)

    // 【方式2】使用 Constructable Stylesheets（现代浏览器）
    // const sheet = new CSSStyleSheet()
    // sheet.replace(shadowDomStyles)
    // shadowRoot.value.adoptedStyleSheets = [sheet]

    // 【方式3】直接内联字符串（原始方式 - 不推荐）
    // const style = document.createElement('style')
    // style.textContent = `h1 { color: blue; }`
    // shadowRoot.value.appendChild(style)
  }
})
</script>

<template>
  <div class="root-shadow-container">
    <h3>方式2: 根元素使用 Shadow DOM</h3>
    <p>下面的区域是一个完整的 Shadow DOM 子树：</p>

    <!-- 代码示例展示 -->
    <div class="code-example">
      <h4>样式注入方式对比：</h4>
      <pre><code>// 【推荐】使用 Vite ?raw 导入 CSS 文件
import styles from './styles.css?raw'

const style = document.createElement('style')
style.textContent = styles
shadowRoot.appendChild(style)

// 【现代】使用 CSSStyleSheet API
const sheet = new CSSStyleSheet()
await sheet.replace(styles)
shadowRoot.adoptedStyleSheets = [sheet]

// 【可复用】使用 composable
import { useShadowDom } from './composables/useShadowDom'
import styles from './styles.css?raw'

const { shadowHost, shadowRoot } = useShadowDom(styles)</code></pre>
    </div>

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
            <li>✓ 所有样式都在 CSS 文件中定义</li>
          </ul>
        </div>

        <div class="demo-input">
          <input type="text" placeholder="测试输入框样式隔离" v-model="inputValue">
        </div>

        <button>Shadow DOM 内的按钮</button>
        <button @click="$emit('custom-event', '来自 Shadow DOM: ' + inputValue)">触发事件</button>
      </div>
    </Teleport>
  </div>
</template>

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

.code-example {
  margin: 15px 0;
  padding: 15px;
  background: #1e1e1e;
  border-radius: 8px;
  overflow-x: auto;
}

.code-example h4 {
  color: #4ec9b0;
  margin-top: 0;
  margin-bottom: 10px;
}

.code-example pre {
  margin: 0;
}

.code-example code {
  color: #d4d4d4;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.5;
}

/* 语法高亮颜色 */
.code-example code .comment {
  color: #6a9955;
}
</style>
