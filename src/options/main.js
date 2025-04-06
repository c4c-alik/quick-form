import { createApp } from 'vue';
import Popup from '../popup/Popup.vue';
import Router from '../popup/router';
import '../assets/styles/variables.scss' // 全局样式
import 'element-plus/dist/index.css'
import { getLocal } from '@/i18n';

// 创建 Vue 实例并挂载到 #app 节点
getLocal(() =>{});
const app = createApp(Popup);
app.use(Router)
    .mount('#app');