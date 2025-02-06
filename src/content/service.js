import { isEmpty } from "@/utils/CollUtils.js";
import { getIfAbsent } from "@/utils/MapUtils.js";
import * as Filler from "./filler.js";
import { equalsIgnoreCase, isBlank } from "@/utils/StrUtils.js";
import * as TagType from "@/utils/TagUtils.js";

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

            // 2.1 收集所有的label标签
            const labels = form.querySelectorAll('label')
            const labelMap = new Map()
            if (!isEmpty(labels)) {
                for (const label of labels) {
                    if (!isBlank(label.htmlFor)) {
                        labelMap.set(label.htmlFor, label)
                    }
                }
            }

            // 2.2 开始循环处理字段
            const radioMap = new Map()
            for (const element of form.elements) {
                if (equalsIgnoreCase(element.tagName, TagType.INPUT)) {
                    switch (element.type) {
                        case TagType.TEXT:
                            Filler.fillText(element, labelMap.get(element.id))
                            break;
                        case TagType.PASSWORD:
                            Filler.fillPassword(element, labelMap.get(element.id))
                            break;
                        case TagType.NUMBER:
                            Filler.fillNumber(element, labelMap.get(element.id))
                            break;
                        case TagType.EMAIL:
                            Filler.fillEmail(element, labelMap.get(element.id))
                            break;
                        case TagType.DATE:
                            Filler.fillDate(element, labelMap.get(element.id))
                            break;
                        case TagType.TIME:
                            Filler.fillTime(element, labelMap.get(element.id))
                            break;
                        case TagType.DATETIME_LOCAL:
                            Filler.fillDatetimeLocal(element, labelMap.get(element.id))
                            break;
                        case TagType.MONTH:
                            Filler.fillMonth(element, labelMap.get(element.id))
                            break;
                        case TagType.WEEK:
                            Filler.fillWeek(element, labelMap.get(element.id))
                            break;
                        case TagType.COLOR:
                            Filler.fillColor(element, labelMap.get(element.id))
                            break;
                        // case TagType.FILE:
                        //     Filler.fillFile(, labelMap.get(element.id))
                        //     break;
                        case TagType.CHECKBOX:
                            Filler.fillCheckbox(element, labelMap.get(element.id))
                            break;
                        case TagType.RADIO: {
                            const radioList = getIfAbsent(radioMap, element.name, new Array)
                            radioList.push(element, labelMap.get(element.id))
                            break;
                        }
                        default:
                            console.log(element.tagName)
                    }
                } else if (equalsIgnoreCase(element.tagName, TagType.TEXTAREA)) {
                    Filler.fillTextarea(element, labelMap.get(element.id))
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