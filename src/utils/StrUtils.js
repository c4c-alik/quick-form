import { isNull } from "./ObjUtils";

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