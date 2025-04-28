import {FormParser} from "./FormParser";

export function parserForm() {

    /* 使用示例 */
    const formParser = new FormParser()

    // 执行检测
    return formParser.getAllFormMappings()
}