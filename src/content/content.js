import {doFillOptionItem, doFillTextItem} from "./service";
import {isEmpty} from "@/utils/MapUtils";
import {parserAllForms, parserFormExcludeLabels} from "@/content/parser";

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

/**
 * @param form 待处理form
 */
const handleForm = (form) => {
    let observe = null;
    try {
        const labels = form?.mappings ? Object.keys(form.mappings) : [];
        observe = new MutationObserver((mutations, observer) => {
            if (mutations.length <= 0) {
                return;
            }

            // 获取到新增的表单
            handleForm(parserFormExcludeLabels(mutations[0].target, labels))
        })
        observe.observe(form.formElement, {
            childList: true,
            subtree: true,
            attributes: false,
            characterData: false
        })

        // 首先填充form中的选项字段，因为选完之后可能会弹出新的表单项
        doFillOptionItem(form)

        // 填充非选项字段
        doFillTextItem(form)

    } finally {
        if (observe != null) {
            setTimeout(() => {
                observe.disconnect()
            }, 1000)
        }
    }
}


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    /**
     * @description: //TODO
     * @author: liuyuan
     * @date: 2025-02-07 21:18:06
     */
    if (request.action === "fillForm") {

        // 解析form
        let forms = parserAllForms()
        if (isEmpty(forms)) {
            return
        }
        console.log('formMap:', forms)

        // 处理form
        forms.forEach(form => {
            handleForm(form)
        });
    }
});