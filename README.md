# shadowDomUseInVue


### “事件”的使用没啥区别

### “数据绑定”的使用也没啥区别

### 样式隔离，在sfc中定义style标签中的样式是打包后是挂到head-style标签中，也是影响不到shadow DOM中元素的样式。也就是ShadowContent.vue中style标签中样式是影响不到shadow DOM中的元素的样式的。

### shadow dom的样式需要通过style挂载的shadowRoot上定义，才会影响到shadow DOM中的元素的样式。优雅一点的方式，就是将css写到一个单独文件中，然后结合Vite ?raw读取，将css内容挂载到shadowRoot上。

### 封装了useShadowDom.js，方便在vue组件中使用shadow dom，主要是方便注入样式。