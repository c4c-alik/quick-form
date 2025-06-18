import {getRandomNumber, getRandomString} from "@/utils/RandomUtils.ts";
import {equals, isBlank} from "@/utils/StrUtils.ts"
import RegexObj from '@/utils/Regex.ts'
import RandExp from "randexp";

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @param {*} label   文本框前的提示信息
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
async function fillText(element, label, strategyArr) {

    // 填充
    doFill(element, label, strategyArr)

    // 创建input事件，触发更新
    element.dispatchEvent(new Event("input", {bubbles: true}));
}

function doFill(element, label, strategyArr) {
    // 如果是下拉框，则不处理
    const haspopup = element.getAttribute('aria-haspopup');
    if (haspopup && equals(haspopup, 'listbox')) {
        return;
    }

    // 1.先根据label中的内容匹配填充策略，如果匹配成功就直接返回
    if (!isBlank(label)) {
        const value = getMatchValue(strategyArr, label)
        if (!isBlank(value)) {
            element.value = value
            return
        }
    }

    // 2.再找对应的placeholder
    if (!isBlank(element.placeholder)) {
        const value = getMatchValue(strategyArr, element.placeholder)
        if (!isBlank(value)) {
            element.value = value
            return
        }
    }

    // 3.最后随机生成
    element.value = getRandomString(12);
}

function getMatchValue(strategyArr, labelOrPlaceholder) {
    try {
        for (let strategy of strategyArr) {

            if (!strategy.enable) {
                continue
            }

            // 匹配策略
            for (let rule of strategy.config) {
                if (!labelOrPlaceholder.includes(rule.label)) {
                    continue;
                }

                try {
                    // 组合生成
                    let value = ''
                    if (rule.method === 'Merge') {
                        const eleArr = rule.data.split(',')
                        for (let i = 0; i < eleArr.length; i++) {
                            if (isBlank(eleArr[i])) {
                                continue
                            }
                            value += eleArr[i].split(',')[getRandomNumber(eleArr[i].length)]
                        }
                        return value
                    }

                    // 从可选范围中随机选取
                    else if (rule.method === 'Random') {
                        const eleArr = rule.data.split(',')
                        return eleArr[getRandomNumber(eleArr.length)]
                    }

                    // 通过正则生成
                    else if (rule.method === 'Custom') {
                        return new RandExp(rule.data).gen()
                    }

                    // 通过正则生成
                    else {
                        const regexType = RegexObj[rule.type.toLowerCase()]
                        if (regexType) {
                            return new RandExp(regexType).gen()
                        }
                    }
                } catch (e) {
                    console.error(e)
                }
            }
        }
    } catch (e) {
        console.log('异常', strategyArr)
    }
}

export default fillText
