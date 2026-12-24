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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 1:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = null;
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 9:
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

                              case 10:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 16:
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

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 18:
                                j += i[++j];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                o.pop();
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = n;
                                break;

                              case 27:
                                k[i[++j]] = q;
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 34:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 35:
                                o.push(j + i[++j]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = i[++j];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                return k[i[++j]];
                                break;

                              case 46:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 47:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 48:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 49:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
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
                                } catch (v) {}
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]] = {};
                                break;

                              case 51:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 52:
                                throw k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 55:
                                k[i[++j]] = "";
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 59:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 61:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(3111, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    }
}, [ "slice", "sort", "Math", "random", .5, void 0, null, "Number", "isNaN", "includes", "push", "require", "createNumberAudio", "Page", "TabCur", "tiankongList", "topic", "topicBase", "result", "showResult", "ansList", "answerText", "feedbackTone", "data", "currentTarget", "dataset", "id", "setData", "scrollLeft", "createTest", "tabSelect", "clearTimeout", "_feedbackTimer", "_answerPending", "clearFeedback", "Array", "from", "length", "floor", "reverse", "forEach", "JSON", "parse", "stringify", "num", "String", "findIndex", "audio", "destroy", "concat", "join", "_evaluateIfReady", "_resetCurrent", "getClickNum", "confirmAnswer", "toString", "rightPlay", "setTimeout", "wrongPlay", "onLoad", "play", "onReady", "onHide", "onUnload", "title", "onShareAppMessage", "onShareTimeline" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/shuzitiankong/shuzitiankong.js:";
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