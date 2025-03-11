import {isNull} from "@/utils/ObjUtils"
import {getRandomNumber, getRandomString} from "@/utils/RandomUtils";
import {equals, isBlank} from "@/utils/StrUtils"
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
    // 填充
    doFill(element, label)

    // 创建input事件，触发更新
    element.dispatchEvent(new Event("input", {bubbles: true}));
}

function doFill(element, label) {
    // 如果是下拉框，则不处理
    const haspopup = element.getAttribute('aria-haspopup');
    if (haspopup && equals(haspopup, 'listbox')) {
        return;
    }

    const strategyArr = [
        {
            "人": {
                type: "name",
                method: "merge",
                element: [
                    ["刘", "王", "郭", "谢", "侯"],
                    ["佳", "姗", "超", "幸", "雅", "源"],
                    ["玲", "姗", "姗", "凡", "佳"],
                ]
            },
            "邮箱": {
                type: "email",
                method: "merge",
                element: [
                    ["173", "181", "196", "191", "139"],
                    ["56472896", '26547896', '13448272'],
                ]
            },
            "备注": {
                type: "other",
                method: "regex",
                expression: '[a-z]{6}'
            },
            "联系方式": {
                type: "phone",
                method: "default",
            },
        }
    ]

    // 1.先根据label中的内容匹配填充策略，如果匹配成功就直接返回
    if (!isNull(label) && !isBlank(label.innerText)) {
        const labelContent = label.innerText

        for (let strategy of strategyArr) {

            // 匹配策略
            for (let labelName in strategy) {
                if (!labelContent.includes(labelName)) {
                    continue;
                }

                try {
                    // 组合生成
                    let value = ''
                    if (strategy[labelName].method === 'merge') {
                        const eleArr = strategy[labelName].element
                        for (let i = 0; i < eleArr.length; i++) {
                            value += eleArr[i][getRandomNumber(eleArr[i].length)]
                        }
                        element.value = value
                        return
                    }

                    // 从可选范围中随机选取
                    else if (strategy[labelName].method === 'random') {
                        const eleArr = strategy[labelName].element
                        element.value = eleArr[getRandomNumber(eleArr.length)]
                        return
                    }

                    // 通过正则生成
                    else if (strategy[labelName].method === 'regex') {
                        element.value = new RandExp(strategy[labelName].expression).gen()
                        return
                    }

                    // 通过正则生成
                    else if (strategy[labelName].method === 'default') {
                        const regexType = RegexObj[strategy[labelName].type]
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