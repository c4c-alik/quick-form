import { isNull } from "@/utils/ObjUtils"

const key = 'labels'
let cache = null

export const setItem = (value) => {
    if (cache != null && value != null && JSON.stringify(cache) === JSON.stringify(value)) {
        return
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, JSON.stringify(value))
        cache = value
    } else {
        return new Promise((resolve, reject) => {
            chrome.storage.local.set({ [key]: value }, () => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    cache = value
                    resolve();
                }
            });
        });
    }
}

export const getItem = () => {
    if (cache != null) {
        return cache
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        cache = localStorage.getItem(key)
        if (isNull(cache)) {
            return null
        }
        return JSON.parse(cache)
    } else {
        return new Promise((resolve, reject) => {
            chrome.storage.local.get([key], (result) => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    cache = result[key]
                    if (isNull(cache)) {
                        return null;
                    }
                    resolve(cache);
                }
            })
        })
    }
}