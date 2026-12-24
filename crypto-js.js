// 反编译转发：VM 字节码中的 require("crypto-js") 无法被微信编译器静态重写，
// 运行时按裸模块名解析为 crypto-js.js，这里转发到 npm 构建产物。
module.exports = require("./miniprogram_npm/crypto-js/index.js");
