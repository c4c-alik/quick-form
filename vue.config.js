const {defineConfig} = require('@vue/cli-service')
const VueLoaderPlugin = require("vue-loader").VueLoaderPlugin;
const CopyWebpackPlugin = require("copy-webpack-plugin");
const path = require('path')
module.exports = defineConfig({
    css: {
        loaderOptions: {
            scss: {
                additionalData: (content, loaderContext) => {
                    const {resourcePath} = loaderContext;
                    if (!resourcePath.endsWith('variables.scss')) {
                        return `
                @import "@/assets/styles/variables.scss";
                \n${content}
                `;
                    }
                    return content;
                },
            }
        }
    },
    transpileDependencies: true,
    lintOnSave: false,
    devServer: {
        hot: true,
    },
    configureWebpack: {
        optimization: {
            splitChunks: false // 关闭默认代码分割
        },
        mode: "production",
        entry: {
            content: "./src/content/content.js",
            verify_content: "./src/content/verify_content.js",
        },
        output: {
            filename: "[name].js",
            path: path.resolve(__dirname, "dist"),
        },
        resolve: {
            modules: ['node_modules', path.resolve(__dirname, 'src')], // 显式包含 node_modules
            alias: {
                '@': path.resolve(__dirname, 'src/')
            }
        },
        externals: {
            // 告诉 Webpack：chrome 是外部变量，不需要打包
            chrome: "chrome"
        },
        plugins: [
            new VueLoaderPlugin(),
            // 复制 background.js 和 content.js 到 dist 目录
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: "src/background/background.js",
                        to: "background.js",
                    },
                ],
            }),
        ],
        module: {
            rules: [
                // TypeScript 规则
                {
                    test: /\.ts$/,
                    loader: 'ts-loader',
                    options: {
                        // 将 .vue 文件视为 TypeScript 模块
                        appendTsSuffixTo: [/\.vue$/],
                        // 启用类型检查 - 开发时建议关闭以加快构建速度
                        transpileOnly: true
                    }
                },
                // Vue 文件规则 (已有但确保存在)
                {
                    test: /\.vue$/,
                    loader: 'vue-loader'
                }
            ]
        }
    },
    pages: {
        popup: {
            entry: "src/popup/main.js",
            template: "public/popup.html",
            filename: "popup.html",
        },
        options: {
            entry: "src/options/main.js",
            template: "public/options.html",
            filename: "options.html",
        },
    },
    // 输出到 dist 目录
    outputDir: "dist",
    // 静态资源路径
    publicPath: "./",
})
