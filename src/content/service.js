import * as Filler from "./fillers/index.js"
import * as DomType from "@/utils/DomUtils.js";
import {isNull} from "@/utils/ObjUtils";

/**
 * 填充浏览器中的所有表单数据
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function doFillTextItem(form) {
    try {
        if (isNull(form)) {
            return
        }

        // 循环填充表单中的数据
        Object.keys(form.mappings).forEach(label => {

            // validate
            const mapping = form.mappings[label];
            if (isNull(mapping)) {
                return
            }

            if (Array.isArray(mapping)) {
                mapping.forEach(item => {
                    try {

                        if (item.type === DomType.SELECT) {
                            return
                        }

                        fillField(item, label)
                    } catch (e) {
                        console.error('Abnormal form data filling', e, item.element)
                    }
                })
            } else {
                try {

                    if (mapping.type === DomType.SELECT) {
                        return
                    }

                    fillField(mapping, label)
                } catch (e) {
                    console.error('Abnormal form data filling', e, mapping.element)
                }
            }
        });
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}

/**
 * 填充浏览器中的所有表单中的select框
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function doFillOptionItem(form) {
    try {
        if (isNull(form)) {
            return
        }

        // 循环填充表单中的数据
        Object.keys(form.mappings).forEach(label => {

            // validate
            const mapping = form.mappings[label];
            if (isNull(mapping)) {
                return
            }

            if (Array.isArray(mapping)) {
                mapping.forEach(item => {
                    try {
                        if (item.type !== DomType.SELECT) {
                            return
                        }

                        fillField(item, label)
                    } catch (e) {
                        console.error('Abnormal form data filling', e, item.element)
                    }
                })
            } else {
                try {
                    if (mapping.type !== DomType.SELECT) {
                        return
                    }

                    fillField(mapping, label)
                } catch (e) {
                    console.error('Abnormal form data filling', e, mapping.element)
                }
            }
        });
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}

function fillField(item, label) {
    if (isNull(item) || isNull(item.element)) {
        return
    }

    doFillInput(item, label)
}

export function doFillInput(item, label) {
    switch (item.type) {
        case DomType.TEXT:
        case DomType.STRING:
            Filler.fillText(item.element, label)
            break;
        case DomType.SELECT:
            Filler.fillSelect(item.element, label)
            break;
        case DomType.TEXTAREA:
            Filler.fillTextarea(item.element, label)
            break;
        case DomType.PASSWORD:
            Filler.fillPassword(item.element, label)
            break;
        case DomType.NUMBER:
            Filler.fillNumber(item.element, label)
            break;
        case DomType.EMAIL:
            Filler.fillEmail(item.element, label)
            break;
        case DomType.DATE:
            Filler.fillDate(item.element, label)
            break;
        case DomType.TIME:
            Filler.fillTime(item.element, label)
            break;
        case DomType.DATETIME_LOCAL:
            Filler.fillDatetimeLocal(item.element, label)
            break;
        case DomType.MONTH:
            Filler.fillMonth(item.element, label)
            break;
        case DomType.WEEK:
            Filler.fillWeek(item.element, label)
            break;
        case DomType.COLOR:
            Filler.fillColor(item.element, label)
            break;
        // case DomType.FILE:
        //     Filler.fillFile(, label)
        //     break;
        case DomType.CHECKBOX:
            Filler.fillCheckbox(item.element, label)
            break;
        default: {
            console.log('unhandled input type ', item.type)
            Filler.fillText(item.element, label)
        }
    }
}