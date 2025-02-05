import { isNull } from "./ObjUtils"

export function isEmpty(param) {
    return isNull(param) || param.length <= 0
}