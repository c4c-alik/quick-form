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