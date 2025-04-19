/**
 * 表单框架映射
 */
export const FORM_FRAMEWORKS = {
    'element-ui': {
        // 检测方法
        detect: () => document.querySelector('.el-form-item__content'),
        // 结构映射
        selectors: {
            form: '.el-form',                   // 表单容器
            container: '.el-form-item',         // 表单项容器
            label: '.el-form-item__label label', // 标签元素
            input: '.el-input__inner',           // 输入控件
            hint: '.el-form-item__error'         // 辅助提示
        },
        // 标签提取逻辑
        getLabel: (container, selectors) => {
            const labelElem = container.querySelector(selectors.label);
            return labelElem?.textContent.trim() || '';
        },
        priority: 10 // 优先级越高越先匹配
    },
    'ant-design': {
        detect: () => document.querySelector('.ant-form-item'),
        selectors: {
            container: '.ant-form-item',
            label: '.ant-form-item-label > label',
            input: '.ant-input'
        },
        getLabel: (container) => {
            const labelElem = container.querySelector('label');
            return labelElem?.textContent.replace('*', '').trim();
        },
        priority: 9
    },
    'bootstrap': {
        detect: () => document.querySelector('.form-group'),
        selectors: {
            container: '.form-group',
            label: '.control-label',
            input: '.form-control'
        },
        priority: 5
    },
    'custom-div-form': {
        detect: (control) => control.closest('.custom-field'),
        selectors: {
            container: '.custom-field',
            label: '.field-title',
            input: '.field-input'
        },
        getLabel: (container) => {
            return container.querySelector('.field-title').textContent;
        },
        priority: 7
    }
};

// 框架检测器
function detectFramework(control) {
    return Object.entries(FORM_FRAMEWORKS)
        .sort((a, b) => b[1].priority - a[1].priority)
        .find(([name, config]) => {
            const detectResult = typeof config.detect === 'function'
                ? config.detect(control)
                : document.querySelector(config.detect);
            return !!detectResult;
        })?.[0] || 'generic';
}

// 主解析逻辑
function parseFormLabels(context = document) {
    const controls = getFormControls(context);

    return Array.from(controls).map(control => {
        const framework = detectFramework(control);
        const frameworkConfig = FORM_FRAMEWORKS[framework] || {};

        // 优先使用框架特定解析
        if (frameworkConfig.selectors) {
            const container = control.closest(
                frameworkConfig.selectors.container || '*'
            );

            const label = frameworkConfig.getLabel
                ? frameworkConfig.getLabel(container, frameworkConfig.selectors)
                : container?.querySelector(frameworkConfig.selectors.label)?.textContent;

            if (label) return { control, label, framework };
        }

        // 回退到通用解析策略（之前的多策略模式）
        return {
            control,
            label: universalLabelDetection(control),
            framework: 'generic'
        };
    });
}

// 通用策略（兼容无框架场景）
function universalLabelDetection(control) {
    const strategies = [
        // 包含之前实现的各种通用策略...
        () => document.querySelector(`label[for="${control.id}"]`),
        () => control.closest('.form-row')?.querySelector('label'),
        () => control.previousElementSibling?.matches('label')
            ? control.previousElementSibling
            : null,
        // 其他策略...
    ];

    return strategies.reduce((found, strategy) =>
        found || strategy()?.textContent.trim(), '');
}

// 使用示例
const results = parseFormLabels(document.body);
console.table(results.map(r => ({
    Framework: r.framework,
    Label: r.label,
    Element: r.control.outerHTML.slice(0, 50)
})));