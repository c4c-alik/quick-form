/**
 * 表单DOM获取工具类
 * 支持主流UI框架的表单选择器查询
 */
export class FormDOM {
    // 各框架表单容器的默认选择器（可扩展）
    static FRAMEWORK_SELECTORS = {
        ELEMENT_UI: '.el-form',          // Element-UI
        ANT_DESIGN: '.ant-form',         // Ant Design
        VIEW_DESIGN: '.ivu-form',        // iView/View Design
        BOOTSTRAP: 'form.form',          // Bootstrap
        VUETIFY: '.v-form',             // Vuetify
        QUASAR: '.q-form',              // Quasar
        SEMANTIC_UI: '.ui.form',        // Semantic UI
        MATERIAL_UI: '.MuiFormControl-root', // Material-UI
        NATIVE: 'form'                  // 原生表单
    };

    /**
     * 获取指定框架的表单DOM
     * @param {string} framework - 框架名称 (不区分大小写)
     * @returns {HTMLElement[]} 表单元素数组
     */
    static getFormsByFramework(framework = 'native') {
        const selectorKey = Object.keys(this.FRAMEWORK_SELECTORS)
            .find(key => key.toLowerCase() === framework.toLowerCase());

        if (!selectorKey) {
            console.warn(`未找到 ${framework} 框架的配置`);
            return [];
        }

        return [
            ...document.querySelectorAll(this.FRAMEWORK_SELECTORS[selectorKey])
        ];
    }

    /**
     * 获取所有已知框架的表单DOM
     * @returns {Object} 按框架分类的表单集合
     */
    static getAllFrameworkForms() {
        return Object.entries(this.FRAMEWORK_SELECTORS)
            .reduce((acc, [key, selector]) => {
                const framework = key.toLowerCase();
                acc[framework] = [...document.querySelectorAll(selector)];
                return acc;
            }, {});
    }

    /**
     * 添加自定义框架选择器
     * @param {string} frameworkName - 框架名称
     * @param {string} selector - CSS选择器
     */
    static addCustomFramework(frameworkName, selector) {
        const key = frameworkName.toUpperCase().replace(/-/g, '_');
        this.FRAMEWORK_SELECTORS[key] = selector;
    }

    /**
     * 高级选择器查询
     * @param {string} selector - 任意有效的CSS选择器
     * @returns {HTMLElement[]} 匹配元素数组
     */
    static query(selector) {
        return [...document.querySelectorAll(selector)];
    }
}

// ================= 使用示例 =================
// 获取Element-UI表单
const elementForms = FormDOM.getFormsByFramework('element_ui');
console.log('ElementUI Forms:', elementForms);
``
// 获取Ant Design表单
const antForms = FormDOM.getFormsByFramework('ant_design');

// 获取所有已知框架表单
const allFrameworksForms = FormDOM.getAllFrameworkForms();
console.log('All Framework Forms:', allFrameworksForms);

// 添加自定义框架
FormDOM.addCustomFramework('MyCustomFramework', '.custom-form');
const customForms = FormDOM.getFormsByFramework('mycustomframework');

// 复合查询（ElementUI表单中的输入框）
const elementInputs = FormDOM.query('.el-form .el-input__inner');

// ================= 各框架扩展用例 =================
// ElementUI特殊用例（带验证状态的表单）
const validatingElementForms = FormDOM.query('.el-form.is-validating');

// Ant Design特殊用例（水平布局表单）
const antHorizontalForms = FormDOM.query('.ant-form.ant-form-horizontal');

// Bootstrap嵌套表单用例
const bootstrapInlineForms = FormDOM.query('form.form.form-inline');
