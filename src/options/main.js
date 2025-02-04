import { createApp } from 'vue';
import Options from './Options.vue';
import Router from './router';
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// 创建 Vue 实例并挂载到 #app 节点
const app = createApp(Options);
app.use(Router)
    .use(ElementPlus)
    .mount('#app');