/**
 * 尝试从map中获取指定key的value值。如果获取不到就向map中填充一个defaultValue，然后返回该默认值
 * @param {Map} map 待检查map
 * @param {String} key 要获取的key
 * @param {Object} defaultValue 默认值
 * @returns 返回value或者默认值
 */
export function getIfAbsent(map, key, defaultValue) {
    if (map.has(key)) {
        return map.get(key)
    } else {
        map.set(key, defaultValue)
        return defaultValue
    }
}

/**
 * 检查Map是否为空（支持Map对象、普通对象、null/undefined）
 * @param {Map|Object} map - 待检查的对象
 * @returns {boolean} true表示空或无效输入
 */
export function isEmpty(map) {
    // 处理null/undefined
    if (map == null) return true;

    // 处理Map实例
    if (map instanceof Map) {
        return map.size === 0;
    }

    // 处理普通对象
    if (typeof map === 'object') {
        return Object.keys(map).length === 0;
    }

    // 其他类型视为无效输入
    return true;
}