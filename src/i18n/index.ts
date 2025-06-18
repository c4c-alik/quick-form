import {contains, isBlank} from '@/utils/StrUtils.ts'
import en from './en.ts'
import zh from './zh.ts'
import {ref} from 'vue' // 引入响应式对象

// 改为响应式语言状态
let key = 'language'
const currentLocal = ref(null)

export const i18n = (key) => {
    if (!currentLocal.value) return key // 初始化保护

    const localeData = currentLocal.value === 'zh-cn' ? zh : en
    return localeData[key]
}

// 统一异步获取语言设置
export const initLanguage = async () => {
    let storedLang

    if (process.env.VUE_APP_CHROME_DEV) {
        storedLang = localStorage.getItem(key)
    } else {
        const result = await new Promise(resolve =>
            chrome.storage.local.get([key], resolve)
        )
        storedLang = result.language
    }

    // 自动检测逻辑
    const finalLang = storedLang || navigator.language
    currentLocal.value = finalLang.includes('zh') ? 'zh-cn' : 'en-us'

    // 存储检测结果
    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, currentLocal.value)
    } else {
        await chrome.storage.local.set({'language': currentLocal.value})
    }

    return currentLocal.value
}

export const setLocal = async (_local) => {
    if (isBlank(_local)) {
        currentLocal.value = 'en-us'
        return
    }

    if (contains(_local, 'zh')) {
        currentLocal.value = 'zh-cn'
    } else {
        currentLocal.value = 'en-us'
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, currentLocal.value)
    } else {
        await chrome.storage.local.set({[key]: currentLocal.value});
    }
}

export const getLocal = () => {
    return currentLocal.value
}
