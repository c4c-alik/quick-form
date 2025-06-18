import { getRandomPassword } from "@/utils/RandomUtils.ts";

/**
 * 密码文本框处理器
 * @param {*} element 密码文本框对象
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
function fillPassword(element, label, strategyArr) {
    element.value = getRandomPassword(12)
}

export default fillPassword
