try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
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
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 2:
                                j += i[++j];
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = i[++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 15:
                                k[i[++j]] = q;
                                break;

                              case 16:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 20:
                                k[i[++j]] = "";
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = {};
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 24:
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

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 27:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 28:
                                n.pop();
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 31:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] - i[++j];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 38:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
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
                                } catch (u) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 46:
                                throw k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = o;
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 51:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 52:
                                n.push(j + i[++j]);
                                break;

                              case 53:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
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

__TENCENT_CHAOS_VM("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", false)(2450, [], {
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
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get parseInt() {
        return "undefined" == typeof parseInt ? void 0 : parseInt;
    },
    set parseInt(_parseInt) {
        parseInt = _parseInt;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    }
}, [ "require", "Page", "type", "hour", "minute", "rotateH", "rotateM", "answerH", "answerM", "answerIdx", "feedbackTone", "showFen", "showShi", "digitKeys", "data", "detail", "value", "setData", "wx", "setStorageSync", void 0, "switchChangeM", "switchChangeH", "clearTimeout", "_feedbackTimer", "_answerLocked", "console", "log", "Math", "floor", "random", "settime", "currentTarget", "dataset", "num", "String", "parseInt", "length", "toString", "setTimeout", "rightPlay", "wrongPlay", "getClickNum", "onUnload", "getStorageSync", "onLoad" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/clock/clock.js:";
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