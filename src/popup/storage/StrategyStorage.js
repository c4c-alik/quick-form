import {isNull} from "@/utils/ObjUtils"
import {isEmpty} from "@/utils/CollUtils"
import {i18n} from "@/i18n/index"

const key = 'strategies'
let updateFlagKey = 'updateflag'

let cache = null

export const setItem = async (value) => {
    if (cache != null && value != null && JSON.stringify(cache) === JSON.stringify(value)) {
        return
    }

    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, JSON.stringify(value))
    } else {
        await chrome.storage.local.set({[key]: JSON.parse(JSON.stringify(value))});
    }
    cache = value
    await setUpdateFlag('true') // 设置更新标记，后续content script会根据这个标记从storage中读取数据
}

export const getItem = async () => {
    if (process.env.VUE_APP_CHROME_DEV) {
        if (isNull(cache)) {
            cache = localStorage.getItem(key)
        }
    } else {
        if (isNull(cache)) {
            const result = await new Promise(resolve => {
                chrome.storage.local.get([key], resolve)
            })
            cache = result[key]
        }
    }
    return cache
}

export const setUpdateFlag = async (value) => {
    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(updateFlagKey, value)
    } else {
        await chrome.storage.local.set({[updateFlagKey]: value});
    }
}

export const getUpdateFlag = async () => {
    if (process.env.VUE_APP_CHROME_DEV) {
        return localStorage.getItem(updateFlagKey)
    } else {
        const result = await new Promise(resolve => {
            chrome.storage.local.get([updateFlagKey], resolve)
        })
        return result[updateFlagKey]
    }
}
const createCachedAsyncFn = (asyncFn) => {
    let cache = null;

    return {
        get: async () => {

            try { // 1.判断策略是否更新过了，如果更新过，那么就从storage中获取
                const updateFlag = await getUpdateFlag()
                if (updateFlag && updateFlag === 'true') {
                    cache = await asyncFn()
                    return cache
                }

                if (cache) {
                    return cache;
                }

                cache = await asyncFn();
                return cache;
            } catch (e) {
                console.log(e, 'get strategyArr error')
            }
        }
    }
};

const _getCacheSortByLabelLength = async () => {
    if (cache == null) {
        cache = await getItem()
    }

    if (cache) {
        return cache.map(item => {
            return {
                ...item,
                config: [...item.config].sort((a, b) => b.label.length - a.label.length)
            }
        })
    } else {
        console.warn('default strategy is null')
        return []
    }
};
export const cacheSortByLabelLength = createCachedAsyncFn(_getCacheSortByLabelLength);

export const initStrategy = async () => {
    if (!process.env.VUE_APP_CHROME_DEV) {
        const strategyArr = await getItem()
        if (isEmpty(strategyArr)) {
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
            await setItem(strategy)
        }
    }
}
