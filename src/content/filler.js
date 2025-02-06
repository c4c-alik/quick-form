import { isEmpty } from "@/utils/ColUtils"

/**
 * 文本框填充器
 * @param {*} element 文本框对象
 * @return 返回要填充的内容
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillText(element) {
    element.value = 'asdfdfasd'
}

/**
 * 密码文本框填充器
 * @param {*} element 密码文本框对象
 * @return 返回要填充的内容
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillPassword(element) {
    element.value = 'asdfdfasd123123'
}

/**
 * 单选框填充器
 * @param {*} element 单选框对象
 * @return 返回要填充的内容
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillRadio(elementArr) {
    if (isEmpty(elementArr)) {
        return
    }

    elementArr[elementArr.length - 1].checked = true
}  