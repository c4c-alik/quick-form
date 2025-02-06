import { isEmpty } from "@/utils/ColUtils"

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillText(element) {
    element.value = 'asdfdfasd'
}

/**
 * 密码文本框处理器
 * @param {*} element 密码文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillPassword(element) {
    element.value = 'asdfdfasd123123'
}

/**
 * 单选框处理器
 * @param {*} element 单选框对象数组（name相同的radio）
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillRadio(elementArr) {
    if (isEmpty(elementArr)) {
        return
    }

    elementArr[elementArr.length - 1].checked = true
}

/**
 * 数字框处理器
 * @param {*} element 数字框对象
 * @author liuyuan
 * @date 2025年2月6日19:52:18
 */
export function fillNumber(element) {

}

/**
 * 日期框处理器
 * @param {*} element 日期框对象
 * @author liuyuan
 * @date 2025年2月6日19:53:35
 */
export function fillDate(element) { }

/**
 * 时间框处理器
 * @param {*} element 时间框对象
 * @author liuyuan
 * @date 2025年2月6日19:53:02
 */
export function fillTime(element) { }

/**
 * 本地时间处理器
 * @param {*} element 本地时间框对象
 * @author liuyuan
 * @date 2025年2月6日19:54:10
 */
export function fillDatetimeLocal(element) { }

/**
 * 月处理器
 * @param {*} element 月框对象
 * @author liuyuan
 * @date 2025年2月6日19:54:43
 */
export function fillMonth(element) { }

/**
 * 周处理器
 * @param {*} element 周对象
 * @author liuyuan
 * @date 2025年2月6日19:55:08
 */
export function fillWeek(element) { }

/**
 * 颜色处理器
 * @param {*} element 颜色框对象
 * @author liuyuan
 * @date 2025年2月6日19:55:26
 */
export function fillColor(element) { }

/**
 * 文件处理器
 * @param {*} element 文件框对象
 * @author liuyuan
 * @date 2025年2月6日19:55:50
 */
export function fillFile(element) { }