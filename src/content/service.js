import * as Filler from "./fillers/index.js"
import * as DomType from "@/utils/DomUtils.ts";
import {isNull} from "@/utils/ObjUtils.ts";

/**
 * 填充浏览器中的所有表单数据
 * @author liuyuan
 * @date 2025年2月5日14:22:05
 */
export function doFillTextItem(form, strategyArr) {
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

                        fillField(item, label, strategyArr)
                    } catch (e) {
                        console.error('Abnormal form data filling', e, item.element)
                    }
                })
            } else {
                try {

                    if (mapping.type === DomType.SELECT) {
                        return
                    }

                    fillField(mapping, label, strategyArr)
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
export function doFillOptionItem(form, strategyArr) {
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

                        fillField(item, label, strategyArr)
                    } catch (e) {
                        console.error('Abnormal form data filling', e, item.element)
                    }
                })
            } else {
                try {
                    if (mapping.type !== DomType.SELECT) {
                        return
                    }

                    fillField(mapping, label, strategyArr)
                } catch (e) {
                    console.error('Abnormal form data filling', e, mapping.element)
                }
            }
        });
    } catch (e) {
        console.error('Abnormal form data filling', e)
    }
}

function fillField(item, label, strategyArr) {
    if (isNull(item) || isNull(item.element)) {
        return
    }

    doFillInput(item, label, strategyArr)
}

export function doFillInput(item, label, strategyArr) {
    switch (item.type) {
        case DomType.TEXT:
        case DomType.STRING:
            Filler.fillText(item.element, label, strategyArr)
            break;
        case DomType.SELECT:
            Filler.fillSelect(item.element, label, strategyArr)
            break;
        case DomType.TEXTAREA:
            Filler.fillTextarea(item.element, label, strategyArr)
            break;
        case DomType.PASSWORD:
            Filler.fillPassword(item.element, label, strategyArr)
            break;
        case DomType.NUMBER:
            Filler.fillNumber(item.element, label, strategyArr)
            break;
        case DomType.EMAIL:
            Filler.fillEmail(item.element, label, strategyArr)
            break;
        case DomType.DATE:
            Filler.fillDate(item.element, label, strategyArr)
            break;
        case DomType.TIME:
            Filler.fillTime(item.element, label, strategyArr)
            break;
        case DomType.DATETIME_LOCAL:
            Filler.fillDatetimeLocal(item.element, label, strategyArr)
            break;
        case DomType.MONTH:
            Filler.fillMonth(item.element, label, strategyArr)
            break;
        case DomType.WEEK:
            Filler.fillWeek(item.element, label, strategyArr)
            break;
        case DomType.COLOR:
            Filler.fillColor(item.element, label, strategyArr)
            break;
        // case DomType.FILE:
        //     Filler.fillFile(, label, strategyArr)
        //     break;
        case DomType.CHECKBOX:
            Filler.fillCheckbox(item.element, label, strategyArr)
            break;
        default: {
            console.log('unhandled input type ', item.type)
            Filler.fillText(item.element, label, strategyArr)
        }
    }
}
