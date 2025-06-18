import { isEmpty } from "@/utils/CollUtils.ts"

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
