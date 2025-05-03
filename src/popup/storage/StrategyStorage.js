import { isNull } from "@/utils/ObjUtils"
import { isEmpty } from "@/utils/CollUtils"
import { i18n } from "@/i18n/index"

const key = 'strategies'

let cache = null
let update = false

export const setItem = (value) => {
    // console.log('storage setItem', JSON.stringify(cache), JSON.stringify(value), JSON.stringify(cache) === JSON.stringify(value))
    if (cache != null && value != null && JSON.stringify(cache) === JSON.stringify(value)) {
        return
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, JSON.stringify(value))
        cache = value
    } else {
        return new Promise((resolve, reject) => {
            chrome.storage.local.set({ [key]: JSON.parse(JSON.stringify(value)) }, () => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    cache = JSON.parse(JSON.stringify(value))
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


const initStrategy = () => {
    !process.env.VUE_APP_CHROME_DEV && getItem((strategies) => {
        if (isEmpty(strategies)) {
            const strategy = [
                {
                    "name": i18n('PersonalInfo'),
                    "desc": i18n('PersonalInfoDesc'),
                    "config": [
                        {
                            "label": i18n('Email'),
                            "type": i18n('Email'),
                            "method": "Custom",
                            "data": "[a-zA-Z0-9_]{6,9}@[a-zA-Z0-9.-]{6,9}\\.[a-z]{3}"
                        },
                        {
                            "label": i18n('Id'),
                            "type": i18n('Id'),
                            "method": "Custom",
                            "data": "[1-8][1-9]\\d{4}(18|19|20)\\d{2}(0[1-9]|1[0-2])(0[1-9]|\\d{2}|3{2})\\d{3}[\\dX]"
                        },
                        {
                            "label": i18n('Phone'),
                            "type": i18n('Phone'),
                            "method": "Custom",
                            "data": "1[3-9]\\d{9}"
                        },
                        {
                            "label": i18n('CnName'),
                            "type": i18n('CnName'),
                            "method": "Custom",
                            "data": "(张|李|王|赵|钱|孙|李|周|吴|郑|王|冯|陈|褚|卫|蒋|沈|韩|杨|朱|秦|尤|许|何|吕|施|张|孔|曹|严|华|金|魏|陶|姜|戚|谢|邹|喻|柏|水|窦|章|云|苏|潘|葛|奚|范|彭|郎|鲁|韦|昌|马|苗|凤|花|方|俞|任|袁|柳|酆|鲍|史|唐|费|三|四|五|六|七|八|九|源|姗|丽|雅|强|勇|晓|民|晨|子|宜|英|颖|合|峰|丹){2,3}"
                        },
                        {
                            "label": i18n('Phone'),
                            "type": i18n('Phone'),
                            "method": "Custom",
                            "data": "1[3-9]\\d{9}"
                        },
                        {
                            "label": 'IP',
                            "type": 'IP',
                            "method": "Custom",
                            "data": "(25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)){3}"
                        }
                    ],
                    "enable": true,
                    "createTime": "2025/4/6 11:49:58"
                }
            ]    
            setItem(strategy)
        }
    })
}
initStrategy()