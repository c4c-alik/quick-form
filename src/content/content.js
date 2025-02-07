import { FORM, getClosestAncestor, getClosestDescendant } from "@/utils/DomUtils";
import { fillForm } from "./service";
import { isNull } from "@/utils/ObjUtils";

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
    const element = document.elementFromPoint(openContextMenuX, openContextMenuY);
    console.log('element', openContextMenuX, openContextMenuY, element)
},);


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fillForm") {

        // 1.定位要处理的form
        const element = document.elementFromPoint(openContextMenuX, openContextMenuY);
        let form = getClosestAncestor(element, FORM)
        if (isNull(form)) {
            form = getClosestDescendant(element, FORM)
        }
        console.log(openContextMenuX, openContextMenuY, element, form)

        // 2.填充该form
        if (!isNull(form)) {
            fillForm(form)
        }
    }
});