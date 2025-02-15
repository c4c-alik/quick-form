import { isEmpty } from "@/utils/CollUtils.js";
import { getIfAbsent } from "@/utils/MapUtils.js";
import * as Filler from "./fillers/index.js"
import { equalsIgnoreCase, isBlank } from "@/utils/StrUtils.js";
import * as DomType from "@/utils/DomUtils.js";

/**
 * 填充浏览器中的所有表单数据
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function doFill(form) {
    try {

        // 1.收集所有的label标签
        const labels = form.querySelectorAll(DomType.LABEL)
        const labelMap = new Map()
        if (!isEmpty(labels)) {
            for (const label of labels) {
                if (!isBlank(label.htmlFor)) {
                    labelMap.set(label.htmlFor, label)
                }
            }
        }

        // 2.开始循环处理字段
        const radioMap = new Map()
        for (const element of form.elements) {
            if (equalsIgnoreCase(element.tagName, DomType.INPUT)) {
                switch (element.type) {
                    case DomType.TEXT:
                        Filler.fillText(element, labelMap.get(element.id))
                        break;
                    case DomType.PASSWORD:
                        Filler.fillPassword(element, labelMap.get(element.id))
                        break;
                    case DomType.NUMBER:
                        Filler.fillNumber(element, labelMap.get(element.id))
                        break;
                    case DomType.EMAIL:
                        Filler.fillEmail(element, labelMap.get(element.id))
                        break;
                    case DomType.DATE:
                        Filler.fillDate(element, labelMap.get(element.id))
                        break;
                    case DomType.TIME:
                        Filler.fillTime(element, labelMap.get(element.id))
                        break;
                    case DomType.DATETIME_LOCAL:
                        Filler.fillDatetimeLocal(element, labelMap.get(element.id))
                        break;
                    case DomType.MONTH:
                        Filler.fillMonth(element, labelMap.get(element.id))
                        break;
                    case DomType.WEEK:
                        Filler.fillWeek(element, labelMap.get(element.id))
                        break;
                    case DomType.COLOR:
                        Filler.fillColor(element, labelMap.get(element.id))
                        break;
                    // case DomType.FILE:
                    //     Filler.fillFile(, labelMap.get(element.id))
                    //     break;
                    case DomType.CHECKBOX:
                        Filler.fillCheckbox(element, labelMap.get(element.id))
                        break;
                    case DomType.RADIO: {
                        const radioList = getIfAbsent(radioMap, element.name, new Array)
                        radioList.push(element, labelMap.get(element.id))
                        break;
                    }
                    default:
                        console.log(element.tagName)
                }
            } else if (equalsIgnoreCase(element.tagName, DomType.TEXTAREA)) {
                Filler.fillTextarea(element, labelMap.get(element.id))
            } else {
                console.log(element.tagName)
            }
        }

        // 3.单独处理radio
        for (const value of radioMap.values()) {
            Filler.fillRadio(value)
        }
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}