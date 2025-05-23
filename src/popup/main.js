import {createApp, provide} from 'vue';
import Popup from './Popup.vue'; // 导入 Popup 组件
import Router from './router';
import '../assets/styles/variables.scss' // 全局样式
import 'element-plus/dist/index.css'
import {getLocal, initLanguage} from "@/i18n";
import {isNull} from "@/utils/ObjUtils";


async function bootstrap() {
    // 1. 先初始化语言
    let local = getLocal()
    if (isNull(local)) {
        local = await initLanguage()
    }

    // 2. 再创建Vue实例
    const app = createApp(Popup)
    app.provide('source', 'popup')

    // 3. 挂载路由等插件
    app.use(Router)

    // 4. 最终挂载DOM
    app.mount('#app')
}

try {
    await bootstrap()
} catch (e) {
    console.error('Failed to initialize app:', e)
}

// }