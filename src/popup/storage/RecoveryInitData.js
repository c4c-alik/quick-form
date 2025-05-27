import {initLabels} from "@/popup/storage/LabelStorage";
import {initStrategy} from "@/popup/storage/StrategyStorage";

const key = 'recovery'

export const recoveryData = async (value) => {
    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, "true")
    } else {
        await chrome.storage.local.set({[key]: "true"});
    }
}

export const getFlag = async () => {
    if (process.env.VUE_APP_CHROME_DEV) {
        return localStorage.getItem(key)
    } else {
        const result = await new Promise(resolve => {
            chrome.storage.local.get([key], resolve)
        })
        return result[key]
    }
}

export const initData = async () => {
    const flag = await getFlag()
    console.log('flag', flag, !flag, flag === "true")
    if (!flag || flag === "true") {
        await initLabels()
        await initStrategy()

        if (process.env.VUE_APP_CHROME_DEV) {
            localStorage.setItem(key, "false")
        } else {
            await chrome.storage.local.set({[key]: "false"});
        }
    }
}
