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
                var l = void 0;
                var j = b;
                var m = [];
                var n, o, p, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = null;
                                break;

                              case 1:
                                k[i[++j]] = n;
                                break;

                              case 2:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                o = [];
                                for (p = i[++j]; p > 0; p--) o.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], o, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 5:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 8:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 10:
                                j += i[++j];
                                break;

                              case 11:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 13:
                                m.push(j + i[++j]);
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 15:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 19:
                                m.pop();
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 24:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                throw k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = {};
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                m.pop();
                                break;

                              case 31:
                                k[i[++j]] = "";
                                break;

                              case 32:
                                k[i[++j]] = n;
                                k[i[++j]] = k[i[++j]];
                                m.push(j + i[++j]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 37:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 41:
                                k[i[++j]] = l;
                                break;

                              case 42:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 47:
                                k[i[++j]] = i[++j];
                                break;

                              case 48:
                                return k[i[++j]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (m.length > 0) {
                            f = j;
                            e = [];
                        }
                        n = q;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(q, k, e) : q;
                        }
                        j = m.pop();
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

__TENCENT_CHAOS_VM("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", false)(1994, [], {
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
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
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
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
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "getApp", "require", "createCountEngine", "QUESTION_TEXT", "Page", "questionText", "levels", "activeLevelIndex", null, "activeLevel", "result", "answer", "imageSrc", "items", "roundKey", "feedbackTone", "feedbackText", "visibleCount", "digitKeys", "data", "engine", "globalData", "animalPic", "animalBasePath", "_syncState", void 0, "onLoad", "_playQuestion", "onReady", "_pageHidden", "_questionPending", "onShow", "_stopQuestion", "onHide", "_clearTimer", "_questionAudio", "destroy", "console", "warn", "onUnload", "selectLevel", "currentTarget", "dataset", "id", "tabSelect", "num", "String", "clearAnswer", "inputDigit", "type", "rightPlay", "_nextSoon", "wrongPlay", "_clearSoon", "getClickNum", "getState", "length", "confirmAnswer", "_timer", "setTimeout", "nextQuestion", "clearTimeout", "setData", "wx", "createInnerAudioContext", "obeyMuteSwitch", "volume", "onError", "stop", "src", "play", "title", "onShareAppMessage", "onShareTimeline" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/count/count.js:";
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