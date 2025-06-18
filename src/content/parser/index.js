import {FormParser} from "./FormParser";
import {isNull} from "@/utils/ObjUtils.ts";

/**
 * 表单解析器
 * @param forms 指定form列表进行识别（原生DOM）
 * @returns {*}
 */
export function parserAllForms(forms) {

    /* 使用示例 */
    const formParser = new FormParser()

    // 执行检测
    return formParser.getAllFormMappings(forms)
}

/**
 * 表单解析器
 * @param form 指定form进行识别（原生DOM）
 * @param excludeLabels 排除的label
 * @returns {*}
 */
export function parserFormExcludeLabels(form, excludeLabels) {

    /* 使用示例 */
    const formParser = new FormParser()

    // 执行检测
    if (!isNull(form)) {
        return formParser.getAllFormMappings([form], excludeLabels)[0]
    } else {
        return parserAllForms()
    }
}
