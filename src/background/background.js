// import { fillForm } from "../content/service.js";

// 单击图标填充表单
chrome.action.onClicked.addListener((tab) => {
    // TODO
});

// 设置上下文菜单项
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'QuickForm', // 上下文菜单项的唯一标识符，一块身份牌
        title: 'QuickForm', // %s 代表选中的那块肉——用户选中的文本
        contexts: ['all'] // 在页面上的任何地方都显示这个选项
    });
});

// 监听上下文菜单项的点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'QuickForm') {

        // const params = { key: "value" };
        // chrome.storage.local.set({ myParams: params }).then(() => {
        //     chrome.scripting.executeScript({
        //         target: { tabId: tab.id },
        //         files: ["content.js"]
        //     });
        // });

        // 注入完成后，发送消息传递参数
        chrome.tabs.sendMessage(tab.id, {
            action: "fillForm",
            params: { info, tab }
        });
    }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'formData') {
        console.log('Received form data:', request.data);
        // 在这里处理表单数据
    }

    // 存储登录状态
    console.log(request)
    if (request.action === 'LOGIN_SUCCESS') {
        console.log('Login successful:', request);
        chrome.storage.local.set({
            isLoggedIn: true,
            userData: request.userData
        });

        // 通知所有插件页面刷新
        chrome.runtime.sendMessage({
            action: 'UPDATE_UI',
            userData: request.userData
        });
    }
});
