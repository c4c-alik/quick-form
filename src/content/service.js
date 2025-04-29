import {isEmpty} from "@/utils/CollUtils.js";
import {getIfAbsent} from "@/utils/MapUtils.js";
import * as Filler from "./fillers/index.js"
import {equalsIgnoreCase, isBlank} from "@/utils/StrUtils.js";
import * as DomType from "@/utils/DomUtils.js";
import {isNull} from "@/utils/ObjUtils";

// /**
//  * 填充浏览器中的所有表单数据
//  * @author liuyuan
//  * @date 2025年2月5日14:22:05
//  */
// export function doFill(form) {
//     try {
//
//         // 1.收集所有的label标签
//         const labels = form.querySelectorAll(DomType.LABEL)
//         const labelMap = new Map()
//         if (!isEmpty(labels)) {
//             for (const label of labels) {
//                 if (!isBlank(label.htmlFor)) {
//                     labelMap.set(label.htmlFor, label)
//                 }
//             }
//         }
//
//         // 2.开始循环处理字段
//         const radioMap = new Map()
//         for (const element of form.elements) {
//             try {
//
//                 // 2.1 初始输入框
//                 if (equalsIgnoreCase(element.tagName, DomType.INPUT)) {
//
//                     // radio则单独处理
//                     if (element.type === DomType.RADIO) {
//                         const radioList = getIfAbsent(radioMap, element.name, new Array)
//                         radioList.push(element, label)
//                         break;
//                     }
//
//                     doFillInput(element, labelMap.get(element.id))
//                 }
//
//                 // 2.2 处理文本域
//                 else if (equalsIgnoreCase(element.tagName, DomType.TEXTAREA)) {
//                     Filler.fillTextarea(element, labelMap.get(element.id))
//                 }
//
//                 // 2.3 其他类型
//                 else {
//                     console.log(element.tagName)
//                 }
//             } catch (e) {
//                 console.error('Abnormal form data filling', e, element)
//             }
//         }
//
//         // 3.单独处理radio
//         for (const value of radioMap.values()) {
//             try {
//                 Filler.fillRadio(value)
//             } catch (e) {
//                 console.error('Abnormal form data filling', e, value)
//             }
//         }
//     } catch (e) {
//         console.error('Abnormal form data filling', e)
//     }
// }

/**
 * 填充浏览器中的所有表单数据
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function doFill(form) {
    try {
        if (isNull(form)) {
            return
        }

        Object.keys(form.mappings).forEach(label => {
            const mapping = form.mappings[label];
            if (isNull(mapping) && isNull(mapping.element)) {
                return
            }
            const element = mapping.element;

            try {

                // 2.1 初始输入框
                if (equalsIgnoreCase(element.tagName, DomType.INPUT)) {

                    // radio则单独处理
                    if (element.type === DomType.RADIO) {
                        // const radioList = getIfAbsent(radioMap, element.name, new Array)
                        // radioList.push(element, label)
                        return
                    }

                    doFillInput(element, label)
                }

                // 2.2 处理文本域
                else if (equalsIgnoreCase(element.tagName, DomType.TEXTAREA)) {
                    Filler.fillTextarea(element, label)
                }

                // 2.3 其他类型
                else {
                    console.log(element.tagName)
                }
            } catch (e) {
                console.error('Abnormal form data filling', e, element)
            }
        });
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}

export function doFillInput(element, label) {
    switch (element.type) {
        case DomType.TEXT:
        case DomType.STRING:
            Filler.fillText(element, label)
            break;
        case DomType.PASSWORD:
            Filler.fillPassword(element, label)
            break;
        case DomType.NUMBER:
            Filler.fillNumber(element, label)
            break;
        case DomType.EMAIL:
            Filler.fillEmail(element, label)
            break;
        case DomType.DATE:
            Filler.fillDate(element, label)
            break;
        case DomType.TIME:
            Filler.fillTime(element, label)
            break;
        case DomType.DATETIME_LOCAL:
            Filler.fillDatetimeLocal(element, label)
            break;
        case DomType.MONTH:
            Filler.fillMonth(element, label)
            break;
        case DomType.WEEK:
            Filler.fillWeek(element, label)
            break;
        case DomType.COLOR:
            Filler.fillColor(element, label)
            break;
        // case DomType.FILE:
        //     Filler.fillFile(, label)
        //     break;
        case DomType.CHECKBOX:
            Filler.fillCheckbox(element, label)
            break;
        default: {
            console.log('unhandled input type ', element.type)
            Filler.fillText(element, label)
        }
    }
}