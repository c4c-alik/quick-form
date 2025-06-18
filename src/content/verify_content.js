/**
 * 注册一个时间监听器，用来监控又网站发来的事件
 * @param event
 */
function handleWebsiteMessage(event) {
    // 验证消息来源
    if (event.source !== window) return;

    // 只处理特定类型的消息
    if (event.data.type !== 'WEBSITE_TO_EXTENSION') return;

    console.log(event)

    // 验证消息结构
    if (!event.data.command || !event.data.payload) return;

    // 处理登录成功命令
    if (event.data.command === 'LOGIN_SUCCESS') {
        console.log(event.data.payload)
        // 转发给后台脚本
        chrome.runtime.sendMessage({
            origin: 'WEBSITE',
            action: 'LOGIN_SUCCESS',
            payload: event.data.payload
        }, (response) => {
            console.log('后台脚本响应:', response)
            // 将响应发送回网站
            // window.postMessage({
            //     type: 'EXTENSION_TO_WEBSITE',
            //     command: 'LOGIN_RESPONSE',
            //     payload: response
            // }, '*');
        });
    }
}

// 初始化
window.addEventListener('message', handleWebsiteMessage);
