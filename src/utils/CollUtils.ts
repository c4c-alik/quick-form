import {isNull} from "./ObjUtils.ts"

export function isEmpty(param) {
    return isNull(param) || isNull(param.length) || param.length <= 0
}

/**
 * 检测数组是否包含指定元素（浅比较）
 * @param {Array} arr 要检测的数组
 * @param {*} target 目标元素
 * @returns {Boolean}
 */
export function containsElement(arr, target) {
    return arr.some(item => item === target);
}
