import {doFill, doFillSelect} from "./service";
import {parserForm} from "./parser/index";
import {isEmpty} from "@/utils/MapUtils";
import * as CollUtils from "@/utils/CollUtils";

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
        let forms = parserForm()
        if (isEmpty(forms)) {
            return
        }
        console.log('first map formMap:', forms)

        // 填充对应的form中的选项框
        forms.forEach(form => {
            doFillSelect(form)
        })

        // 如果表单发生了变化，那么就重新扫描一遍，然后填充
        const observer = new MutationObserver((mutations, observer) => {
            if (mutations.length > 0) {
                const forms = parserForm([mutations[0].target])
                forms.forEach(form => {
                    doFill(form)
                })
            }
        });

        // 启动监听
        forms.forEach(form => {
            observer.observe(form.formElement, {
                childList: true,
                subtree: true,
                attributes: false,
                characterData: false
            });
        });
    }
});