// import { fillForm } from "../content/service.js";

// 单击图标填充表单
chrome.action.onClicked.addListener((tab) => {
    // TODO
});

// 设置上下文菜单项
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'fillForm', // 上下文菜单项的唯一标识符，一块身份牌
        title: 'QuickForm', // %s 代表选中的那块肉——用户选中的文本
        contexts: ['page'] // 在页面上的任何地方都显示这个选项
    });
});

// 监听上下文菜单项的点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'fillForm') {
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['content.js']
        }, (results) => {
            console.log('good')
            // const formData = results?.[0]?.result;
            // console.log("收集的表单数据:", formData);
            // 这里可以处理数据（如发送到弹出窗口或保存到存储）
        });
    }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'formData') {
        console.log('Received form data:', request.data);
        // 在这里处理表单数据
    }
});