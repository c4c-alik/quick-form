import { equals, equalsIgnoreCase } from "./StrUtils.ts";

export const LABEL = 'label'
export const INPUT = 'input'
export const TEXT = 'text'
export const SELECT = 'select'
export const STRING = 'string'
export const PASSWORD = 'password'
export const NUMBER = 'number'
export const EMAIL = 'email'
export const DATE = 'date'
export const TIME = 'time'
export const DATETIME_LOCAL = 'datetime-local'
export const MONTH = 'month'
export const WEEK = 'week'
export const COLOR = 'color'
export const FILE = 'file'
export const CHECKBOX = 'checkbox'
export const RADIO = 'radio'
export const TEXTAREA = 'textarea'
export const CASCADER = 'cascader'
export const FORM = 'form'

export function isLabel(element) {
    return equalsIgnoreCase(element.tagName, LABEL)
}

export function isTextarea(element) {
    return equalsIgnoreCase(element.tagName, TEXTAREA)
}

export function isInput(element) {
    return equalsIgnoreCase(element.tagName, INPUT)
}

export function isRadio(element) {
    return isInput(element) && equals(element.type, RADIO)
}

/**
 * 查找距离element最近的名为tagName的祖先元素，如果没有找到，则返回null
 * @param {HTMLElement} element 开始查找的元素
 * @param {String} tagName 要查找祖先的标签名
 * @returns 找到返回element，否则返回null
 * @author: liuyuan
 * @date: 2025-02-07 18:27:38
 */
export function getClosestAncestor(element, tagName) {
    // 如果元素是null或者已经到达了文档的根节点（document.documentElement），则返回null
    if (!element || element === document.documentElement) {
        return null;
    }

    // 如果当前元素符合，则返回它
    if (equalsIgnoreCase(element.tagName, tagName)) {
        return element;
    }

    // 否则，递归地调用这个函数，传入当前元素的父元素
    return getClosestAncestor(element.parentElement, tagName);
}


/**
 * 查找距离element最近的名为tagName的后代元素，如果没有找到，则返回null
 * @param {HTMLElement} element 开始查找的元素
 * @param {String} tagName 要查找后代的标签名
 * @returns 找到返回element，否则返回null
 * @author: liuyuan
 * @date: 2025-02-07 18:25:54
 */
export function getClosestDescendant(element, tagName) {
    // 如果元素是null，则返回null
    if (!element) {
        return null;
    }

    // 如果当前元素符合，则返回它
    if (equalsIgnoreCase(element.tagName, tagName)) {
        return element;
    }

    // 遍历当前元素的所有子节点
    for (let i = 0; i < element.childNodes.length; i++) {
        const child = element.childNodes[i];

        // 递归地调用这个函数，传入当前子节点
        const formInChild = getClosestDescendant(child, tagName);

        // 如果在子节点中找到了，则返回它
        if (formInChild) {
            return formInChild;
        }
    }

    // 如果没有在任何子节点中找到，则返回null
    return null;
}
