import { FrameworkDetector } from "./frameworkFeatures";

export function parserForm() {

    /* 使用示例 */
    const detector = new FrameworkDetector();

    // 执行检测
    const results = detector.detect();
    console.log('检测结果:', results);

    return [
        {
            label: '',
            labelDom: '',
            placeholder: '',
            inputDom: '',
        }
    ]
}