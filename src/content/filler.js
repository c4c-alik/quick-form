import { isEmpty } from "@/utils/CollUtils"
import { isNull } from "@/utils/ObjUtils"
import { getRandomPassword, getRandomString } from "@/utils/RandomUtils";
import { isBlank } from "@/utils/StrUtils"

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillText(element, label) {

    // 1.先找对应的label
    if (!isNull(label) && !isBlank(label.innerText)) {
        // label裁剪
        element.value = label.innerText
            .replace(/[:\uFF1A]$/, '')
            .replace('名称', '')
            .replace('类型', '') + getRandomString(6);
    }

    // 2.再找对应的placeholder
    else if (!isBlank(element.placeholder)) {

        if (element.placeholder.indexOf('请输入') == 0) {
            element.value = element.placeholder.replace('请输入', '') + getRandomString(6);
        } else if (element.placeholder.indexOf('请选择') == 0) {
            element.value = element.placeholder.replace('请选择', '') + getRandomString(6);
        } else if (element.placeholder.indexOf('请填写') == 0) {
            element.value = element.placeholder.replace('请填写', '') + getRandomString(6);
        } else {
            element.value = element.placeholder + getRandomString(6);
        }
        element.value = element.value.replace('名称', '').replace('类型', '')
    }

    // 3.最后随机生成
    else {
        element.value = getRandomString(12);
    }

    // 4.触发input事件
    const event = new Event("input", { bubbles: true });
    element.dispatchEvent(event);
}

/**
 * 文本域处理器
 * @param {*} element 文本域对象
 * @author liuyuan
 * @date 2025年2月6日20:16:23
 */
export function fillTextarea(element, label) {
    // 1.先找对应的label
    if (!isNull(label) && !isBlank(label.innerText)) {
        // label裁剪
        element.value = label.innerText
            .replace(/[:\uFF1A]$/, '')
            .replace('名称', '')
            .replace('类型', '') + '-' + getRandomString(32);
    }

    // 2.再找对应的placeholder
    else if (!isBlank(element.placeholder)) {

        if (element.placeholder.indexOf('请输入') == 0) {
            element.value = element.placeholder.replace('请输入', '') + '-' + getRandomString(32);
        } else if (element.placeholder.indexOf('请选择') == 0) {
            element.value = element.placeholder.replace('请选择', '') + '-' + getRandomString(32);
        } else if (element.placeholder.indexOf('请填写') == 0) {
            element.value = element.placeholder.replace('请填写', '') + '-' + getRandomString(32);
        } else {
            element.value = element.placeholder + '-' + getRandomString(32);
        }
        element.value = element.value.replace('名称', '').replace('类型', '')
    }

    // 3.最后随机生成
    else {
        element.value = 'textarea-' + getRandomString(32);
    }

    // 4.触发input事件
    const event = new Event("input", { bubbles: true });
    element.dispatchEvent(event);
}

/**
 * 密码文本框处理器
 * @param {*} element 密码文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillPassword(element, label) {
    element.value = getRandomPassword(12)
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
 * 多选框处理器
 * @param {*} element 多选框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
export function fillCheckbox(element, label) {
    element.checked = true
}

/**
 * 数字框处理器
 * @param {*} element 数字框对象
 * @author liuyuan
 * @date 2025年2月6日19:52:18
 */
export function fillNumber(element, label) {
    element.value = '20010328'
}

/**
 * 邮箱框处理器
 * @param {*} element 邮箱框对象
 * @author liuyuan
 * @date 2025年2月6日19:52:18
 */
export function fillEmail(element, label) {
    element.value = '537510672@qq.com'
}

/**
 * 日期框处理器
 * @param {*} element 日期框对象
 * @author liuyuan
 * @date 2025年2月6日19:53:35
 */
export function fillDate(element, label) {
    element.value = '2025-03-28'
}

/**
 * 时间框处理器
 * @param {*} element 时间框对象
 * @author liuyuan
 * @date 2025年2月6日19:53:02
 */
export function fillTime(element, label) {
    element.value = '20:20'
}

/**
 * 本地时间处理器
 * @param {*} element 本地时间框对象
 * @author liuyuan
 * @date 2025年2月6日19:54:10
 */
export function fillDatetimeLocal(element, label) {
    element.value = '2001-03-28T12:00:00'
}

/**
 * 月处理器
 * @param {*} element 月框对象
 * @author liuyuan
 * @date 2025年2月6日19:54:43
 */
export function fillMonth(element, label) {
    element.value = '2001-03'
}

/**
 * 周处理器
 * @param {*} element 周对象
 * @author liuyuan
 * @date 2025年2月6日19:55:08
 */
export function fillWeek(element, label) {
    element.value = '2001-W05'
}

/**
 * 颜色处理器
 * @param {*} element 颜色框对象
 * @author liuyuan
 * @date 2025年2月6日19:55:26
 */
export function fillColor(element, label) {
    element.value = '#123422'
}

/**
 * 文件处理器
 * @param {*} element 文件框对象
 * @author liuyuan
 * @date 2025年2月6日19:55:50
 */
export function fillFile(element, label) {
    console.log(element)
    element.value = "hello.world"
}