/**
 * 表单框架映射
 */
export const FORM_FRAMEWORKS = {
    'element-ui': {
        selectors: {
            form: '.el-form',                   // 表单容器
            container: '.el-form-item',         // 表单项容器
            label: '.el-form-item__label label', // 标签元素
            input: '.el-input__inner',           // 输入控件
            hint: '.el-form-item__error'         // 辅助提示
        },
    },
    'ant-design': {
        selectors: {
            container: '.ant-form-item',
            label: '.ant-form-item-label > label',
            input: '.ant-input'
        },
    },
    'bootstrap': {
        selectors: {
            container: '.form-group',
            label: '.control-label',
            input: '.form-control'
        },
    },
    'custom-div-form': {
        selectors: {
            container: '.custom-field',
            label: '.field-title',
            input: '.field-input'
        },
    }
};