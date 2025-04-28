import {FORM, getClosestAncestor, getClosestDescendant} from "@/utils/DomUtils";
import {doFill, doFillInput} from "./service";
import {parserForm} from "./parser/index";
import {isNull} from "@/utils/ObjUtils";
import {equalsIgnoreCase} from "@/utils/StrUtils";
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
        const formMap = parserForm()
        console.log(formMap);

        // 提取所有的输入框信息
        formMap.forEach(form => {
            if (form.mappings) {
                Object.keys(form.mappings).forEach(label => {
                    const mapping = form.mappings[label];
                    if (mapping.element) {
                        mapping.element.value = label
                        mapping.element.dispatchEvent(new Event("input", { bubbles: true }));
                    }
                });
            }
        })

        // // 1.定位要处理的form
        // const form = findForm()
        //
        // // 2.如果找到form，就填充
        // if (!isNull(form)) {
        //     doFill(form)
        //     return
        // }
        //
        // // 3.如果没找到，则填充所有form
        // const forms = Array.from(document.forms);
        // if (!isEmpty(forms)) {
        //     for (const form of forms) {
        //         console.log(form)
        //         doFill(form)
        //     }
        //     return;
        // }
        //
        // // 4.没找到form，那么就找所有的input框
        // const inputs = Array.from(document.querySelectorAll('input'));
        // if (!isEmpty(inputs)) {
        //     for (const input of inputs) {
        //         // doFill(input)
        //         console.log(input)
        //         doFillInput(input)
        //     }
        // }
    }

    // if (request.action === "greet") {
    //     console.log("收到消息", request.data);
    //
    //     sendResponse({ status: "success" }); // 可选响应
    // }
});

/**
 * 分析要处理的form
 * @author: liuyuan
 * @date: 2025-02-07 21:13:56
 */
function findForm() {

    const element = document.elementFromPoint(openContextMenuX, openContextMenuY);
    if (equalsIgnoreCase(element.tagName, FORM)) {
        return element
    }

    // 1.尝试从祖先元素中找
    let form = getClosestAncestor(element, FORM)
    if (!isNull(form)) {
        return form
    }

    // 2.尝试从子代元素中找
    form = getClosestDescendant(element, FORM)
    if (!isNull(form)) {
        return form
    }

    // 3.尝试从兄弟元素中找
    const parent = element.parentNode;
    if (isNull(parent)) {
        return null
    }
    for (let i = 0; i < parent.children.length; i++) {
        if (parent.children[i] === element) {
            continue
        }

        form = getClosestDescendant(parent.children[i], FORM)
        if (!isNull(form)) {
            return form
        }
    }
    return null
}