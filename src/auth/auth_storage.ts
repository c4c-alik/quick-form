import {UserInfo} from "../model/auth_model";

const key = 'auth'

export const setUserInfo = async (value: UserInfo) => {
    if (process.env.VUE_APP_CHROME_DEV) {
        localStorage.setItem(key, JSON.stringify(value))
    } else {
        await chrome.storage.local.set({[key]: JSON.parse(JSON.stringify(value))});
    }
}

export const getUserInfo = async (): Promise<UserInfo> => {
    if (process.env.VUE_APP_CHROME_DEV) {
        return JSON.parse(localStorage.getItem(key) || '{}')
    } else {
        const result = await new Promise(resolve => {
            chrome.storage.local.get([key], resolve)
        })
        return result[key]
    }
}
