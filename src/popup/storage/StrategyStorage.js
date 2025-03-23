import { isNull } from "@/utils/ObjUtils"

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

            chrome.storage.local.set({ [key]: value }, () => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    cache = value
                    // 策略更新
                    chrome.tabs.query({ active: true }, (tabs) => {
                        chrome.tabs.sendMessage(tabs[0].id, {
                            action: "greet",
                            data: value
                        }, (response) => {
                            if (chrome.runtime.lastError) {
                                console.error("[quick-form] message send error:", chrome.runtime.lastError);
                                return;
                            }
                            console.log("[quick-form] recived message from content script:", response);
                        });
                    });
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