import { isNull } from "./ObjUtils.ts";

export function isBlank(str) {
    return isNull(str) || str === '' || str.replace(/\s+/g, '') === ''
}

export function equals(str1, str2) {
    if (isNull(str1) || isNull(str2)) {
        return false
    }

    return str1 === str2
}

export function equalsIgnoreCase(str1, str2) {
    if (isNull(str1) || isNull(str2)) {
        return false
    }

    return str1.toLowerCase() === str2.toLowerCase()
}

export function contains(str, subStr) {
    if (isNull(str) || isNull(subStr)) {
        return false
    }

    return str.includes(subStr)
}

export function equalsAnyIgnoreCase(str, ...strs) {
    if (isNull(str) || strs.length === 0) {
        return false
    }

    for (let i = 0; i < strs.length; i++) {
        if (equalsIgnoreCase(str, strs[i])) {
            return true
        }
    }

    return false
}
