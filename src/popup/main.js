import { createApp } from 'vue';
import Popup from './Popup.vue'; // 导入 Popup 组件
import ElementPlus from 'element-plus'
import Router from './router';
import '../assets/styles/variables.sass' // 全局样式
import 'element-plus/dist/index.css'

// 创建 Vue 实例并挂载到 #app 节点
const app = createApp(Popup);
app.use(Router)
    .use(ElementPlus)
    .mount('#app');