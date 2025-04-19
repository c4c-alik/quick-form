// 框架特征库（按优先级排序）
const FRAMEWORK_FEATURES = {
    // Element UI 特征库
    'element-ui': {
        patterns: [
            {type: 'class', value: /^el-(button|input|form)/}, // 类名前缀匹配
            {type: 'component', selector: '.el-form-item'},     // 组件级特征
            {type: 'attribute', selector: '[elementtiming^="el-"]'}
        ],
        weight: 10  // 匹配权重
    },

    // Ant Design 特征库
    'ant-design': {
        patterns: [
            {type: 'class', value: /^ant-(row|col|btn)/},
            {type: 'component', selector: '.ant-form-item'},
            {type: 'dom', structure: '.ant-row > .ant-col'}
        ],
        weight: 9
    },

    // Bootstrap 特征库
    'bootstrap': {
        patterns: [
            {type: 'class', value: /^(form-control|btn|container)/},
            {type: 'dom', structure: '.row > .col'},
            {type: 'component', selector: '.input-group'}
        ],
        weight: 7
    },

    // Vuetify 特征库
    'vuetify': {
        patterns: [
            {type: 'class', value: /^v-(btn|input|chip)/},
            {type: 'attribute', selector: '[vuetify-version]'}
        ],
        weight: 8
    }
};

// 框架检测引擎
export class FrameworkDetector {
    constructor() {
        this.cache = new Map();
    }

    // 主检测方法
    detect() {
        const results = {};

        // 遍历所有框架特征
        Object.entries(FRAMEWORK_FEATURES).forEach(([name, config]) => {
            results[name] = this._calculateFrameworkScore(config);
        });

        // 按得分排序
        return Object.entries(results)
            .sort((a, b) => b[1] - a[1])
            .filter(([_, score]) => score > 0);
    }

    // 计算框架得分
    _calculateFrameworkScore(config) {
        return config.patterns.reduce((score, pattern) => {
            return score + this._matchPattern(pattern) * config.weight;
        }, 0);
    }

    // 模式匹配逻辑
    _matchPattern(pattern) {
        const cacheKey = `${pattern.type}:${pattern.value}`;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        let matchCount = 0;

        switch (pattern.type) {
            case 'class':
                matchCount = this._countElementsByClass(pattern.value);
                break;

            case 'component':
                matchCount = document.body.querySelectorAll(pattern.selector).length;
                break;

            case 'dom':
                matchCount = this._checkDOMStructure(pattern.structure);
                break;

            case 'attribute':
                matchCount = document.body.querySelectorAll(pattern.selector).length;
                break;
        }

        this.cache.set(cacheKey, matchCount);
        return matchCount;
    }

    // 类名匹配计数器
    _countElementsByClass(regex) {
        return Array.from(document.body.getElementsByTagName('*'))
            .filter(el => Array.from(el.classList).some(c => regex.test(c)))
            .length;
    }

    // DOM结构验证
    _checkDOMStructure(selector) {
        try {
            const [parent, child] = selector.split(' > ');
            const parents = document.body.querySelectorAll(parent);
            return Array.from(parents).filter(p =>
                p.querySelector(child)).length;
        } catch (e) {
            return 0;
        }
    }

    // 添加自定义检测规则
    addFramework(name, config) {
        FRAMEWORK_FEATURES[name] = config;
        this.cache.clear();
    }
}

// /* 使用示例 */
// const detector = new FrameworkDetector();
//
// // 扩展新框架检测规则
// detector.addFramework('quasar', {
//     patterns: [
//         {type: 'class', value: /^q-(btn|input|card)/},
//         {type: 'component', selector: '.q-item'}
//     ],
//     weight: 8
// });
//
// // 执行检测
// const results = detector.detect();
// console.log('检测结果:', results);

// 输出示例：
// [
//   ['ant-design', 27],
//   ['element-ui', 15],
//   ['bootstrap', 0]
// ]