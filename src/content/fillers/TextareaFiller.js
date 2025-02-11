import { isNull } from "@/utils/ObjUtils"
import { getRandomString } from "@/utils/RandomUtils";
import { isBlank } from "@/utils/StrUtils"

/**
 * 文本域处理器
 * @param {*} element 文本域对象
 * @author liuyuan
 * @date 2025年2月6日20:16:23
 */
function fillTextarea(element, label) {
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

export default fillTextarea