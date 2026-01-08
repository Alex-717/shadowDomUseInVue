
<template>
  <div class="shadow-content">
    <h1 class="test-style">这是 Shadow DOM 内部的 h1 标题</h1>
    <p>这个标题应该是<span class="highlight">蓝色</span>的，背景是浅蓝色</p>
    <p>它不受外部全局样式的影响（外部设置了 h1 为红色）</p>

    <div class="counter-demo">
      <p>计数器: {{ count }}</p>
      <button @click="count++">点击 +1</button>
    </div>

    <div class="style-demo">
      <h3>样式隔离演示</h3>
      <p>Shadow DOM 内的样式完全隔离：</p>
      <ul>
        <li>外部 h1 { color: red } 不会影响这里</li>
        <li>这里使用了 h1 { color: blue }</li>
        <li>背景色也是独立的</li>
      </ul>
    </div>

    <div class="nested-component">
      <h4>嵌套组件演示</h4>
      <p>即使是嵌套组件也在 Shadow DOM 的作用域内</p>
      <input type="text" placeholder="输入一些文字测试">
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<style scoped>
.shadow-content {
  font-family: system-ui;
}

.highlight {
  color: #42b983;
  font-weight: bold;
}

.counter-demo {
  margin: 20px 0;
  padding: 15px;
  background: #f8f8f8;
  border-radius: 4px;
}

.counter-demo button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.counter-demo button:hover {
  background: #3aa876;
}

.style-demo {
  margin: 20px 0;
  padding: 15px;
  background: #e8f5e9;
  border-radius: 4px;
}

.style-demo h3 {
  margin-top: 0;
  color: #2e7d32;
}

.style-demo ul {
  text-align: left;
}

.nested-component {
  margin-top: 20px;
  padding: 15px;
  background: #fff3e0;
  border-radius: 4px;
}

.nested-component input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
}
</style>
