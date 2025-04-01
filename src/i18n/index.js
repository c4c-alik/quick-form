import en from './en'
import zh from './zh'

let local = 'zh'
export const setLocal = (_local) => {
    local = _local
}
export const i18n = (key) => {
    if (local === 'zh') {
        return zh[key]
    } else if (local === 'en') {
        return en[key]
    } else {
        return key
    }
}