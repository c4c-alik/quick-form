import { isNull } from "@/utils/ObjUtils"
import { getRandomString } from "@/utils/RandomUtils";
import { equals, isBlank } from "@/utils/StrUtils"

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
function fillText(element, label) {

    // 如果是下拉框，则不处理
    const haspopup = element.getAttribute('aria-haspopup');
    if (haspopup && equals(haspopup, 'listbox')) {
        return;
    }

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

export default fillText