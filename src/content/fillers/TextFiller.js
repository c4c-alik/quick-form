import {isNull} from "@/utils/ObjUtils"
import {getRandomNumber, getRandomString} from "@/utils/RandomUtils";
import {equals, isBlank} from "@/utils/StrUtils"
import {getItem} from "@/popup/storage/StrategyStorage";
import RegexObj from '@/utils/Regex'
import RandExp from "randexp";

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @param {*} label   文本框前的提示信息
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
function fillText(element, label) {
    getItem((strategyArr) => {
        // 填充
        doFill(element, label, strategyArr)

        // 创建input事件，触发更新
        element.dispatchEvent(new Event("input", {bubbles: true}));
    })
}

function doFill(element, label, strategyArr) {
    // 如果是下拉框，则不处理
    const haspopup = element.getAttribute('aria-haspopup');
    if (haspopup && equals(haspopup, 'listbox')) {
        return;
    }

    console.log(label, strategyArr)

    // 1.先根据label中的内容匹配填充策略，如果匹配成功就直接返回
    if (!isNull(label) && !isBlank(label.innerText)) {
        const labelContent = label.innerText

        for (let strategy of strategyArr) {

            if (!strategy.enable) {
                continue
            }

            // 匹配策略
            for (let rule of strategy.config) {
                console.log(strategy.config, rule)
                console.log(labelContent, rule.label)
                if (!labelContent.includes(rule.label)) {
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
                        element.value = value
                        return
                    }

                    // 从可选范围中随机选取
                    else if (rule.method === 'Random') {
                        const eleArr = rule.data.split(',')
                        element.value = eleArr[getRandomNumber(eleArr.length)]
                        return
                    }

                    // 通过正则生成
                    else if (rule.method === 'Custom') {
                        element.value = new RandExp(rule.data).gen()
                        return
                    }

                    // 通过正则生成
                    else {
                        const regexType = RegexObj[rule.type.toLowerCase()]
                        if (regexType) {
                            element.value = new RandExp(regexType).gen()
                            return
                        }
                    }
                } catch (e) {
                    console.error(e)
                }
            }
        }

        // 默认内容填充
        element.value = labelContent
            .replace(/[:\uFF1A]$/, '')
            .replace('名称', '')
            .replace('类型', '') + getRandomString(6);
    }

    // 2.再找对应的placeholder
    else if (!isBlank(element.placeholder)) {

        if (element.placeholder.indexOf('请输入') === 0) {
            element.value = element.placeholder.replace('请输入', '') + getRandomString(6);
        } else if (element.placeholder.indexOf('请填写') === 0) {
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
}

export default fillText