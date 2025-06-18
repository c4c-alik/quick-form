import * as DomType from "@/utils/DomUtils.ts";
import {containsElement, isEmpty} from "@/utils/CollUtils.ts";

export class FormParser {
    constructor() {
        this.frameworks = {
            antd: {
                form: '.beian-render',
                label: '.form-item-label label',
                value: [
                    {
                        type: DomType.TEXT,
                        css: '.ant-input'
                    }
                ],
                wrapper: '.ant-row',
                priority: 2
            },
            element: {
                form: '.el-form',
                label: '.el-form-item__label',
                value: [
                    {
                        type: DomType.CASCADER,
                        css: '.el-form-item__content > .el-cascader .el-input__wrapper .el-input__inner',
                        findOption: function () {
                            // TODO
                        }
                    },
                    {
                        type: DomType.SELECT,
                        css: '.el-form-item__content > .el-select .el-input__wrapper .el-input__inner',
                    },
                    {
                        type: DomType.TEXTAREA,
                        css: '.el-form-item__content > .el-textarea textarea',
                    },
                    {
                        type: DomType.TEXT,
                        css: '.el-form-item__content > .el-input .el-input__wrapper .el-input__inner',
                    },
                ],
                wrapper: '.el-form-item',
                priority: 2
            },
            bootstrap: {
                form: '.form-horizontal',
                label: '.control-label',
                value: [
                    {
                        type: DomType.TEXT,
                        css: '.form-control'
                    }
                ],
                wrapper: '.form-group',
                priority: 1
            },
            default: {
                form: 'form',
                label: 'label',
                value: [
                    {
                        type: DomType.SELECT,
                        css: 'select'
                    },
                    {
                        type: DomType.TEXTAREA,
                        css: 'textarea'
                    },
                    {
                        type: DomType.TEXT,
                        css: 'input'
                    },
                ],
                wrapper: null,
                priority: 0
            }
        };
    }

    // 主入口方法
    getAllFormMappings(forms, excludeLabels) {
        const _forms = this._findAllForms(forms);
        if (_forms.length > 0) {
            return _forms.map(form => ({
                framework: form.framework,
                formElement: form.element,
                mappings: this._parseForm(form, excludeLabels)
            }));
        }
    }

    // 查找所有表单并识别框架
    _findAllForms(forms) {
        if (!isEmpty(forms)) {
            // 为每个表单识别框架
            return forms.map(form => ({
                element: form,
                framework: this._detectFrameworkForForm(form)
            }));
        }

        const formElements = [];

        // 收集所有可能的表单容器
        Object.values(this.frameworks).forEach(config => {
            document.querySelectorAll(config.form).forEach(form => {
                if (!formElements.includes(form)) {
                    formElements.push(form);
                }
            });
        });

        // 为每个表单识别框架
        return formElements.map(form => ({
            element: form,
            framework: this._detectFrameworkForForm(form)
        }));
    }

    // 为单个表单检测框架
    _detectFrameworkForForm(formElement) {
        const candidates = [];

        // 检查所有框架特征
        Object.entries(this.frameworks).forEach(([name, config]) => {
            const isFormMatch = formElement.matches(config.form);
            const hasFrameworkLabel = formElement.querySelector(config.label);

            if (isFormMatch || hasFrameworkLabel) {
                candidates.push({
                    name,
                    score: this._calculateFrameworkScore(formElement, config)
                });
            }
        });

        // 按分数和优先级排序
        const sorted = candidates.sort((a, b) =>
            b.score - a.score ||
            this.frameworks[b.name].priority - this.frameworks[a.name].priority
        );

        return sorted[0]?.name || 'default';
    }

    // 计算框架匹配分数
    _calculateFrameworkScore(formElement, config) {
        let score = 0;

        // 表单容器匹配
        if (formElement.matches(config.form)) score += 3;

        // 包含框架特有元素
        if (formElement.querySelector(config.label)) score += 2;
        // if (formElement.querySelector(config.value)) score += 1;

        // 包裹容器检测
        if (config.wrapper && formElement.querySelector(config.wrapper)) score += 1;

        return score;
    }

    // 解析单个表单
    _parseForm(formInfo, excludeLabels) {
        const config = this.frameworks[formInfo.framework];
        const mappings = {};

        formInfo.element.querySelectorAll(config.label).forEach(label => {
            // 过滤掉指定label
            if (!isEmpty(excludeLabels) && containsElement(excludeLabels, label.textContent.trim())) {
                return;
            }

            // 校验是否找到对应的控件
            const control = this._findControlElement(formInfo, label, config);
            if (!control) return;

            // 如果有同名的字段，则调整为数组
            if (mappings[label.textContent.trim()]) {
                const labelArr = [mappings[label.textContent.trim()], {
                    ...this._getElementValue(control),
                    framework: formInfo.framework
                }];
                mappings[label.textContent.trim()] = labelArr;
                return;
            }

            // 如果为数组，则添加元素
            if (Array.isArray(mappings[label.textContent.trim()])) {
                mappings[label.textContent.trim()].push({
                    ...this._getElementValue(control),
                    framework: formInfo.framework
                });
                return;
            }

            mappings[label.textContent.trim()] = {
                ...this._getElementValue(control),
                framework: formInfo.framework
            };
        });

        return mappings;
    }

    _matchElement(element, config) {
        for (let elementFeature of config.value) {
            if (element.matches(elementFeature.css)) {
                return {
                    type: elementFeature.type,
                    element
                }
            }
        }
    }

    // 控件查找逻辑（支持多框架）
    _findControlElement(formInfo, label, config) {
        const strategies = [
            // 策略1: 使用for属性
            () => {
                const element = label.htmlFor && document.getElementById(label.htmlFor)
                if (element) {
                    return this._matchElement(element, config)
                }
            },

            // 策略2: 框架包裹容器查找
            () => {

                for (let elementFeature of config.value) {
                    const element = config.wrapper && label.closest(config.wrapper)?.querySelector(elementFeature.css)
                    if (element) {
                        return {
                            type: elementFeature.type,
                            element
                        }
                    }
                }
            },

            // 策略3: 父容器查找
            () => {
                for (let elementFeature of config.value) {
                    const element = label.parentElement.querySelector(elementFeature.css)
                    if (element) {
                        return {
                            type: elementFeature.type,
                            element
                        }
                    }
                }

            },

            // 策略4: 同级元素查找
            () => {
                let sibling = label.nextElementSibling;
                for (let i = 0; i < 3; i++) {
                    if (sibling) {
                        const retElement = this._matchElement(sibling, config)
                        if (retElement) {
                            return
                        }
                    }
                    sibling = sibling?.nextElementSibling;
                }
                return null;
            }
        ];

        for (const strategy of strategies) {
            const control = strategy();
            if (control) return control;
        }

        return null;
    }

    // 值获取方法（同前）
    _getElementValue(element) {
        if (element.type) {
            return element
        }

        element.type = element.value.type
        return element
    }
}

//
// /* 使用示例 --------------------------------------------------- */
// const parser = new FormParser();
//
// // 混合框架页面示例
// /*
// <!-- Ant Design 表单 -->
// <form class="ant-form">...</form>
//
// <!-- Element UI 表单 -->
// <div class="el-form">...</div>
//
// <!-- Bootstrap 表单 -->
// <form class="form-horizontal">...</form>
//
// <!-- 默认HTML表单 -->
// <form>...</form>
// */
//
// const results = parser.getAllFormMappings();
// console.log('多框架表单映射结果：', results);
