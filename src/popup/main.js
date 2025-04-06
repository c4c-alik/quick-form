import { createApp } from 'vue';
import Popup from './Popup.vue'; // 导入 Popup 组件
import Router from './router';
import '../assets/styles/variables.scss' // 全局样式
import 'element-plus/dist/index.css'
import { getLocal } from '@/i18n';

// if (process.env.VUE_APP_CHROME_DEV) {
// 创建 Vue 实例并挂载到 #app 节点
getLocal(() =>{});
const app = createApp(Popup);
app.use(Router).mount('#app');
// } else {
//     chrome.i18n.getAcceptLanguages(function (languages) {
//         // 语言设置

//         // 创建 Vue 实例并挂载到 #app 节点
//         const app = createApp(Popup);
//         app.use(Router).mount('#app');
//     });
// }