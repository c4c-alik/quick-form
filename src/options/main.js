import { createApp } from 'vue';
import Options from './Options.vue'; // 导入 Popup 组件

// 创建 Vue 实例并挂载到 #app 节点
const app = createApp(Options);
app.mount('#app');