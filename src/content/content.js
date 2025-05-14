import {doFill, doFillSelect} from "./service";
import {parserForm} from "./parser/index";
import {isEmpty} from "@/utils/CollUtils";

// chrome.storage.local.get("myParams").then((result) => {
//     const params = result.myParams;
//     console.log("Received params:", params);
//     // 使用参数执行操作
//     fillForm()
// });


// 监听右键点击事件
let openContextMenuX = 0;
let openContextMenuY = 0;
document.addEventListener('contextmenu', function (event) {
    // 记录打开contextMenu时的鼠标坐标
    openContextMenuX = event.clientX;
    openContextMenuY = event.clientY;
    // const element = document.elementFromPoint(openContextMenuX, openContextMenuY);
},);


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    /**
     * @description: //TODO
     * @author: liuyuan
     * @date: 2025-02-07 21:18:06
     */
    if (request.action === "fillForm") {

        // 解析form
        let formMap = parserForm()
        if (isEmpty(formMap)) {
            return
        }
        console.log(formMap)

        // 填充对应的form中的选项框
        formMap.forEach(form => {
            doFillSelect(form)
        })

        // 再重新扫描form
        formMap = parserForm(formMap)
        formMap.forEach(form => {
            doFill(form)
        })
    }

    // if (request.action === "greet") {
    //     console.log("收到消息", request.data);
    //
    //     sendResponse({ status: "success" }); // 可选响应
    // }
});