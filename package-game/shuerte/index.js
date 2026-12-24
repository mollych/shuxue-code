try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();
var __TENCENT_CHAOS_VM = function() {
    var a = function a(c, d, e) {
        var b = [], f = 0;
        while (f++ < d) {
            b.push(c += e);
        }
        return b;
    };
    var c = function c(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, d = 0, e = 0, h = [];
        for (;e < j; e++) {
            a = g[f.charCodeAt(e)];
            ~a && (b = d % 4 ? 64 * b + a : a, d++ % 4) ? h.push(255 & b >> (-2 * d & 6)) : 0;
        }
        return h;
    };
    var d = function d(a) {
        return a >> 1 ^ -(1 & a);
    };
    var b = function b(i) {
        var f = [];
        var g = new Int8Array(c(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var e = 127 & a;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 7;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 14;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 21;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= a << 28;
            f.push(d(e));
        }
        return f;
    };
    var e = [];
    var f;
    var g = a(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(a(51, 10, 1)).concat(a(0, 8, 0)).concat(a(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(a(25, 26, 1));
    var h = b;
    return function g(b, c) {
        var i = h(b);
        var d, a;
        var a = function(b, c, d, g, h) {
            return function r() {
                var k = [ d, g, c, this, arguments, r, i, 0 ];
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 1:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 4:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 5:
                                throw k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 7:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = new k[i[++j]](k[i[++j]], k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                return k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = null;
                                break;

                              case 19:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 21:
                                n.pop();
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 23:
                                n.push(j + i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = "";
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = {};
                                break;

                              case 32:
                                k[i[++j]] = q;
                                break;

                              case 33:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = i[++j];
                                break;

                              case 36:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]].call(o);
                                break;

                              case 38:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 39:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 44:
                                k[i[++j]] = o;
                                break;

                              case 45:
                                j += i[++j];
                                break;

                              case 46:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = n.pop();
                        e.pop();
                    }
                }
            };
        };
        return c ? d : a;
    };
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(3463, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    }
}, [ "wx", "getStorageSync", void 0, "require", "HomeScene", "Page", "canvasOk", "data", "length", "_destroyed", "_visible", "Number", "size", "_initialSize", "includes", "_invite", null, "from", "cost", "isFinite", "toFixed", "concat", "onLoad", "mark", "wrap", "prev", "next", "mountCanvas", "sent", "abrupt", "env", "scene", "selectedSize", "bestScores", "playCount", "invite", "ticker", "createTicker", "canvas", "render", "Date", "now", "start", "catch", "setData", "stop", "onReady", "resizeCanvas", "onResize", "touches", "toPoint", "onTap", "x", "y", "navigateTo", "state", "url", "onTouch", "onShow", "onHide", "onUnload" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-game/shuerte/index.js:";
    var g = f + d[0] + "]";
    var e = c.stack.split("\n");
    if (c.message.indexOf(g) < 0 && c.message.indexOf(f) >= 0) {
        for (var b = 0; b < d.length; b++) e.splice(b + 1, 0, "    throw again (guess)" + f + d[b] + "]");
    } else {
        if (c.message.indexOf(g) < 0) {
            c.message += g;
            e[0] += g;
        }
        for (var b = 0; b < d.length; b++) if (e[b + 1].indexOf(f) < 0) e[b + 1] += f + d[b] + "]";
    }
    c.stack = e.join("\n");
    return c;
})();