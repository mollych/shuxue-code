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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]] = i[++j];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 7:
                                return k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 10:
                                o.push(j + i[++j]);
                                break;

                              case 11:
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

                              case 12:
                                k[i[++j]] = "";
                                break;

                              case 13:
                                o.pop();
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 16:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 17:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 19:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                throw k[i[++j]];
                                break;

                              case 21:
                                j += i[++j];
                                break;

                              case 22:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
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

                              case 32:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = {};
                                break;

                              case 35:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 39:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = null;
                                break;

                              case 42:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = n;
                                break;

                              case 44:
                                k[i[++j]] = q;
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

__TENCENT_CHAOS_VM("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", false)(242, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    }
}, [ "require", "createTenStrategyEngine", "module", "exports", "Page", "eyebrow", "title", "subtitle", "symbol", "targetText", "splitTitle", "resultTitle", "displayLeft", "displayRight", "splitAnchor", "bridgeAnchor", "bridgeValue", "A", "B", "result", "split", "bridge", "currentTopic", "splitAnswers", "resultAnswer", "phase", "options", "feedbackTone", "feedbackText", "caption", "captionParts", "progressText", "data", "engine", "method", "_syncState", void 0, "onLoad", "_clearTimer", "onUnload", "currentTarget", "dataset", "index", "optionId", null, "id", "chooseOption", "_handleResult", "type", "rightPlay", "_nextSoon", "wrongPlay", "_timer", "setTimeout", "nextQuestion", "clearTimeout", "getState", "setData", "onShareAppMessage", "onShareTimeline", "createTenStrategyPage" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/ten_strategy_page.js:";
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