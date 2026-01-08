<template>
  <div class="app-container">
    <h1>Vue3 Shadow DOM 样式注入方式对比</h1>

    <div class="demo-area">
      <!-- 外部的 h1 - 应该是红色的（受全局样式影响） -->
      <h1 class="test-style">这是外部的 h1 标题（受全局样式影响）</h1>

      <!-- 方式1: 原始 style 标签方式 -->
      <ShadowDomComponent />

      <!-- 方式2: 使用 CSS 文件导入 -->
      <RootShadowDom @custom-event="(msg) => console.log(msg)" />

      <!-- 方式3: 使用 Composable（推荐） -->
      <ComposableDemo />
    </div>

    <div class="explanation">
      <h2>Shadow DOM 样式注入方式总结：</h2>
      <div class="summary-table">
        <div class="method">
          <h3>1. 原始 style 标签</h3>
          <pre><code>const style = document.createElement('style')
style.textContent = `h1 { color: blue; }`
shadowRoot.appendChild(style)</code></pre>
          <p class="verdict">不推荐 - 样式混在 JS 中</p>
        </div>

        <div class="method">
          <h3>2. CSS 文件 + Vite ?raw</h3>
          <pre><code>import styles from './styles.css?raw'
const style = document.createElement('style')
style.textContent = styles
shadowRoot.appendChild(style)</code></pre>
          <p class="verdict good">推荐 - 样式独立，语法高亮</p>
        </div>

        <div class="method">
          <h3>3. CSSStyleSheet API</h3>
          <pre><code>const sheet = new CSSStyleSheet()
await sheet.replace(css)
shadowRoot.adoptedStyleSheets = [sheet]</code></pre>
          <p class="verdict good">现代 - 性能更好，可动态更新</p>
        </div>

        <div class="method">
          <h3>4. Composable 封装</h3>
          <pre><code>import { useShadowDom } from './useShadowDom'
const { shadowHost } = useShadowDom(styles)</code></pre>
          <p class="verdict best">最推荐 - 代码复用，最优雅</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ShadowDomComponent from './components/ShadowDomComponent.vue'
import RootShadowDom from './components/RootShadowDom.vue'
import ComposableDemo from './components/ComposableDemo.vue'
</script>

<style>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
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

.summary-table {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.method {
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fafafa;
}

.method h3 {
  margin-top: 0;
  color: #333;
  font-size: 16px;
}

.method pre {
  background: #1e1e1e;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  margin: 10px 0;
}

.method code {
  color: #d4d4d4;
  font-family: 'Consolas', monospace;
  font-size: 12px;
}

.method .verdict {
  margin: 10px 0 0 0;
  padding: 8px;
  background: #fff3cd;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
}

.method .verdict.good {
  background: #d4edda;
  color: #155724;
}

.method .verdict.best {
  background: #cce5ff;
  color: #004085;
}
</style>
