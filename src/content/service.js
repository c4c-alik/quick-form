import { isEmpty } from "@/utils/ColUtils.js";
import { getIfAbsent } from "@/utils/MapUtils.js";
import * as Filler from "./filler.js";
import { equalsIgnoreCase } from "@/utils/StrUtils.js";

/**
 * 填充浏览器中的所有表单数据
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function fillForm() {
    try {

        // 1.获取所有的表单
        const forms = Array.from(document.forms);
        if (isEmpty(forms)) {
            return;
        }

        // 2.循环处理表单中的数据
        for (const form of forms) {

            // 2.1 收集radio
            const radioMap = new Map()

            // 2.2 开始循环处理字段
            for (const element of form.elements) {
                if (equalsIgnoreCase(element.tagName, 'input')) {
                    switch (element.type) {
                        case 'text':
                            Filler.fillText(element)
                            break;
                        case 'password':
                            Filler.fillPassword(element)
                            break;
                        case 'number':
                            Filler.fillNumber(element)
                            break;
                        case 'email':
                            Filler.fillEmail(element)
                            break;
                        case 'date':
                            Filler.fillDate(element)
                            break;
                        case 'time':
                            Filler.fillTime(element)
                            break;
                        case 'datetime-local':
                            Filler.fillDatetimeLocal(element)
                            break;
                        case 'month':
                            Filler.fillMonth(element)
                            break;
                        case 'week':
                            Filler.fillWeek(element)
                            break;
                        case 'color':
                            Filler.fillColor(element)
                            break;
                        // case 'file':
                        //     Filler.fillFile(element)
                        //     break;
                        case 'checkbox':
                            Filler.fillCheckbox(element)
                            break;
                        case 'radio': {
                            const radioList = getIfAbsent(radioMap, element.name, new Array)
                            radioList.push(element)
                            break;
                        }
                        default:
                            console.log(element.tagName)
                    }
                } else if (equalsIgnoreCase(element.tagName, 'textarea')) {
                    Filler.fillTextarea(element)
                } else {
                    console.log(element.tagName)
                }
            }

            // 2.3 单独处理radio
            for (const value of radioMap.values()) {
                Filler.fillRadio(value)
            }
        }
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}