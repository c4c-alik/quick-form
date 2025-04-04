import { createApp } from 'vue';
import Popup from '../popup/Popup.vue';
import Router from '../popup/router';
import ElementPlus from 'element-plus'
import '../assets/styles/variables.scss' // 全局样式
import 'element-plus/dist/index.css'

// 创建 Vue 实例并挂载到 #app 节点
const app = createApp(Popup);
app.use(Router)
    .use(ElementPlus)
    .mount('#app');