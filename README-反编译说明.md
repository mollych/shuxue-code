# 口算数感天天练 · 反编译还原说明

## 项目来源
- AppID：`wxd3d9720b86f1f6ba`
- 来源：PC 端微信访问小程序时产生的加密 `.wxapkg` 包（主包 + 9 个分包，共 10 个包）

## 如何用微信开发者工具打开
1. 打开微信开发者工具，选择「导入项目」。
2. 目录选择本文件夹（包含 `project.config.json` 的这一层）。
3. AppID 选择「测试号」或填写 `wxd3d9720b86f1f6ba`（如无开发者权限，用测试号即可）。
4. 点击「编译」即可运行。

> 若提示 libVersion 问题，可在 `project.config.json` 中改成你本地已安装的调试库版本。

## 还原流程
1. 用 UnpackMiniApp.exe 相同的算法解密 V1MMWX 加密包（AES 密码 = APPID，盐 = `saltiest`，异或密钥 = APPID 倒数第二位）。
2. 用 wxappUnpacker3 解包并还原 JS / JSON / WXML / WXSS。
3. 针对新版编译器（`v0.5vv_20261130`）修复了解包工具：
   - `wuRestoreZ.js`：识别 `gz$gwx_XC_*` 分组；
   - `wuWxml.js`：处理一个文件内多个 `var x=[...]` 代码块；
   - `wuJs.js` / `wuWxss.js` / `wuConfig.js`：修复 `__g` 运行时错误与占位符覆盖问题。
4. 补充还原了运行期 WXSS（139 个样式文件）与遗漏的 WXML。

## 还原统计
- 页面：128 个，页面四件套（js/json/wxml/wxss）齐全
- JS：434 个（含分包模块，均为原字节码 VM 代码）
- WXML：141 个，其中 140 个为真实结构（含 `wx:for` / `wx:if` 等指令）
- WXSS：139 个，其中 138 个为真实样式
- 静态资源：61 个（图片/图标/音频）

## 已知限制
- `package-jz/jz/jz.wxml` 为占位符：该分包是独立分包，PC 微信缓存中没有下载它的包，无法还原。
- JS 为微信新版编译器的字节码（`__TENCENT_CHAOS_VM`），可运行但不是可读源码；这是当前工具链的固有限制。
- 若个别页面运行时报错，多为分包按需加载/接口鉴权相关，可按需在开发者工具中调整。
