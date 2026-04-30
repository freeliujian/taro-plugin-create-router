# taro-plugin-create-router

一个自动生成taro router 的插件

## 如何使用
请确保taro根目录下/utils/toRouterPage.ts 这个文件

然后:

```
pnpm install --D taro-plugin-create-router
```
然后在taro 的 config/index.ts中添加
```
plugins: [
  "@tarojs/plugin-html",
  "taro-plugin-create-router"
],
```