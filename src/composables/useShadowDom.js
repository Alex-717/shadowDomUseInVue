import { onMounted, ref } from 'vue'

/**
 * Shadow DOM composable
 * @param {string} css - CSS 字符串
 * @param {object} options - 配置项
 * @param {boolean} options.useConstructableStylesheet - 是否使用 CSSStyleSheet API
 * @returns {object} { shadowHost, shadowRoot }
 */
export function useShadowDom(css, options = {}) {
  const shadowHost = ref(null)
  const shadowRoot = ref(null)

  onMounted(async () => {
    if (!shadowHost.value) return

    // 创建 Shadow DOM
    shadowRoot.value = shadowHost.value.attachShadow({ mode: 'open' })

    // 添加样式
    if (options.useConstructableStylesheet && CSS.supports('CSS', 'supports')) {
      // 方式1: 使用 Constructable Stylesheets (更现代)
      const sheet = new CSSStyleSheet()
      await sheet.replace(css)
      shadowRoot.value.adoptedStyleSheets = [sheet]
    } else {
      // 方式2: 使用 style 标签 (兼容性更好)
      const style = document.createElement('style')
      style.textContent = css
      shadowRoot.value.appendChild(style)
    }

    // 创建默认挂载点
    const mountPoint = document.createElement('div')
    shadowRoot.value.appendChild(mountPoint)
  })

  return {
    shadowHost,
    shadowRoot
  }
}
