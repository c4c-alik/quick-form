import {createApp, provide} from 'vue';
import Popup from '../popup/Popup.vue';
import Router from '../popup/router/index.ts';
import '../assets/styles/variables.scss' // 全局样式
import 'element-plus/dist/index.css'
import {getLocal, initLanguage} from "../i18n/index.ts";
import {isNull} from "../utils/ObjUtils.ts";
import {initData} from "../popup/storage/RecoveryInitData.ts";

async function bootstrap() {
    // 1. 先初始化语言
    let local = getLocal()
    if (isNull(local)) {
        local = await initLanguage()
    }

    // 2.初始化数据
    await initData()

    // 3. 再创建Vue实例
    const app = createApp(Popup)
    provide('source', 'option')

    // 4. 挂载路由等插件
    app.use(Router)

    // 5. 最终挂载DOM
    console.log('Option entry loaded1')
    app.mount('#app')
    console.log('Option entry loaded2')
}

bootstrap().catch(err => {
    console.error('Failed to initialize app:', err)
})
