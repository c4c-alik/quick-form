const { defineConfig } = require('@vue/cli-service')
const CopyWebpackPlugin = require("copy-webpack-plugin");
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,

  configureWebpack: {
    externals: {
      // 告诉 Webpack：chrome 是外部变量，不需要打包
      chrome: "chrome"
    },
    plugins: [
      // 复制 background.js 和 content.js 到 dist 目录
      new CopyWebpackPlugin({
        patterns: [
          {
            from: "src/background",
            to: "background",
          },
          {
            from: "src/utils",
            to: "utils"
          },
          {
            from: "src/content/content.js",
            to: "content.js",
          },
        ],
      }),
    ],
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
