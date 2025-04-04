import { contains, isBlank } from '@/utils/StrUtils'
import en from './en'
import zh from './zh'
import { isNull } from '@/utils/ObjUtils'

let key = 'language'
let local = null;
export const setLocal = (_local) => {
    if (isBlank(_local)) {
        local = 'en-us'
        return
    }

    if (contains(_local, 'zh')) {
        local = 'zh-cn'
    } else {
        local = 'en-us'
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, local)
    } else {
        return new Promise((resolve, reject) => {
            chrome.storage.local.set({ [key]: local });
        });
    }
}

export const getLocal = (callback) => {
    if (!isBlank(local)) {
        callback(local)
        return;
    }
    
    if (process.env.VUE_APP_CHROME_DEV) {
        local = localStorage.getItem(key)
        if (isNull(local)) {
            setLocal(navigator.language);
            callback(local)
        } else {
            callback(local)
        }
    } else {
        chrome.storage.local.get([key], (result) => {
            local = result[key]
            if (isNull(local)) {
                setLocal(navigator.language);
                callback(local)
            } else {
                callback(local)
            }
        });
    }
}

export const i18n = (key) => {
    if (local === 'zh-cn') {
        return zh[key]
    } else if (local === 'en-us') {
        return en[key]
    } else {
        return key
    }
}