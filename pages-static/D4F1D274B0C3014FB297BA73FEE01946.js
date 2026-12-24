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
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 1:
                                j += i[++j];
                                break;

                              case 2:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                throw k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = "";
                                break;

                              case 8:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 11:
                                k[i[++j]] = {};
                                break;

                              case 12:
                                return k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = q;
                                break;

                              case 21:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 23:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                o.push(j + i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 26:
                                k[i[++j]] = null;
                                break;

                              case 27:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 30:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 32:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 33:
                                k[i[++j]] = l;
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = i[++j];
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 42:
                                o.pop();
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

__TENCENT_CHAOS_VM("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IgIEIgAiThQCBhYYICACgAEIEhAcJBaRGQIYIBYSIhQYGBhOEgQAChgKEBwWAgxOEBIABBwWEBgcKhAAKhwAKhIAKiQAMKEPVALVBlImAjAYBiZSJgJWHBgmRCYcGBoKMiZSJgJCHAYmJjgcBlIcAlgmBhxGOCYGMiYmChQKUhoCSBgGGgAcGAYYGA4UIhTGARTeARTkASIU5AEUygEUxgEaFOgBUh4CbiAkHh4eFCBAHqEQ8wlOEAQACh4KUhICMBoGEkAa+wr5ECocAAoYCjYcAAZSJAJILAYkJigsBk4sAnBSJAJyJAAkJAIcHs0PAEgS2AksFiQeEgooFhIGLBYWFk4eLABSIAJkFB4gABwUHhISChwKUhQCehgGFFIUAjAgBhRSFAJiIiAUJhQiIEYSGAYUFBROIhAAUhICZBoiEiYSGiJSGgJmIgYaJhIiBjgmEi4uUiYCMBgGJlImAlQcGCYmJhwYUhwCQhgGHAAkGAYmJk4ULABSIAJoHhQgJiAeFFIeAmoUBh4mIBQGOBwgEhIOEiIS7gES5AES3gFKEtwBEs4BUiICJhoYIh4mEhpAJgbDFE4aEABSEgJoIhoSJhIiGlIiAmoaBiImEhoGOCYSLi4=", false)(1688, [], {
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
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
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
    }
}, [ "require", "createFormulaFillEngine", "module", "exports", "getApp", "Page", "title", "subtitle", "eyebrow", "maxTotal", "symbol", "digitKeys", "firstnum", "secondnum", "result", "currentTopic", "answers", "activeSlotIndex", "visualItems", "feedbackTone", "idleText", "feedbackText", "progressText", "data", "engine", "topicName", "topics", "globalData", "AddSubPic", "imageBasePath", "inputText", "correctText", "wrongText", "_syncState", void 0, "onLoad", "_clearTimer", "onUnload", "currentTarget", "dataset", "num", "String", "clearCurrent", "inputDigit", "_handleResult", "getClickNum", "inputSymbol", "sym", "getSymbol", "getState", "rightPlay", "_nextSoon", "wrongPlay", "_clearSoon", "confirmAnswer", "type", "_timer", "setTimeout", "nextQuestion", "clearTimeout", null, "setData", "onShareAppMessage", "onShareTimeline", "createFormulaFillPage" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/formula_fill_page.js:";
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