import {getRandomNumber} from "@/utils/RandomUtils";
import {isBlank} from "@/utils/StrUtils"
import {cacheSortByLabelLength} from "@/popup/storage/StrategyStorage";
import RegexObj from '@/utils/Regex'
import RandExp from "randexp";

/**
 * 文本框处理器
 * @param {*} element 文本框对象
 * @param {*} label   文本框前的提示信息
 * @author liuyuan
 * @date 2025年2月5日14:45:13
 */
async function fillSelect(element, label) {

    const strategyArr = await cacheSortByLabelLength.get()
    // 填充
    doFill(element, label, strategyArr)

    // 创建input事件，触发更新
    element.dispatchEvent(new Event("input", {bubbles: true}));
}

function doFill(element, label, strategyArr) {
    // 1. 通过 aria-controls 找到下拉菜单容器
    const selectAriaControls = element.getAttribute('aria-controls');
    const dropdown = document.getElementById(selectAriaControls);

    // 2. 获取所有选项元素（根据 Element-Plus 的 DOM 结构）
    const options = dropdown?.querySelectorAll('.el-select-dropdown__item:not(.is-disabled)');

    if (options && options.length > 0) {
        // 3. 生成随机索引
        const randomIndex = Math.floor(Math.random() * options.length);

        // 4. 点击选中随机选项
        options[randomIndex].click();

        // 5. 可选：等待下拉动画结束再关闭（视情况需要）
        setTimeout(() => {
            document.body.click(); // 点击空白处关闭下拉框
        }, 200);
    } else {
        console.warn('未找到可用选项');
    }
}

function getMatchValue(strategyArr, labelOrPlaceholder) {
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
}

export default fillSelect