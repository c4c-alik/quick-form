import {isNull} from "@/utils/ObjUtils"

const key = 'strategies'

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
            chrome.storage.local.set({[key]: value}, () => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    cache = value

                    // 向content.js 发送消息
                    // chrome.tabs.query({active: true}, (tabs) => {
                    //     console.log(tabs[0])
                    //     chrome.tabs.sendMessage(tabs[0].id, {
                    //         action: "greet",
                    //         data: cache
                    //     }, (response) => {
                    //         if (chrome.runtime.lastError) {
                    //             console.error("[quick-form] message send error:", chrome.runtime.lastError);
                    //             return;
                    //         }
                    //         console.log("[quick-form] recived message from content script:", response);
                    //     });
                    // });
                    resolve();
                }
            });
        });
    }
}

export const getItem = (callback) => {
    if (cache != null) {
        return callback(cache)
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        cache = localStorage.getItem(key)
        if (isNull(cache)) {
            return null
        }
        return callback(JSON.parse(cache))
    } else {
        chrome.storage.local.get([key], (result) => {
            cache = result[key]
            callback(cache);
        });
    }
}