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
var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a;
};

var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [], f = 0;
        while (f++ < d) {
            a.push(c += e);
        }
        return a;
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, c = 0, e = 0, g = [];
        for (;e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, c++ % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0;
        }
        return g;
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a);
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b));
        }
        return f;
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [ e, h, d, this, arguments, s, j, 0 ];
                var p = void 0;
                var k = c;
                var o = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 2:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 5:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]] % l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = null;
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 13:
                                k += j[++k];
                                break;

                              case 14:
                                l[j[++k]] = {};
                                break;

                              case 15:
                                l[j[++k]] = "";
                                break;

                              case 16:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]] == j[++k];
                                break;

                              case 18:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 19:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 22:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 23:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 25:
                                throw l[j[++k]];
                                break;

                              case 26:
                                return l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 30:
                                o.push(k + j[++k]);
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 33:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 34:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 39:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 40:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 41:
                                l[j[++k]] = j[++k];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 45:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = "";
                                break;

                              case 46:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]] == j[++k];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 49:
                                l[j[++k]] = r;
                                break;

                              case 50:
                                o.pop();
                                break;

                              case 51:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 52:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 53:
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 55:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                break;

                              case 57:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 58:
                                l[j[++k]] = p;
                                break;

                              case 59:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 60:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 61:
                                l[j[++k]] = delete l[j[++k]][l[j[++k]]];
                                break;

                              case 62:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                break;

                              case 63:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 64:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 65:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 66:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 67:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 68:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (o.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = o.pop();
                        f.pop();
                    }
                }
            };
        };
        return d ? e : b;
    };
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(2053, [], {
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
    get setInterval() {
        return "undefined" == typeof setInterval ? void 0 : setInterval;
    },
    set setInterval(_setInterval) {
        setInterval = _setInterval;
    },
    get clearInterval() {
        return "undefined" == typeof clearInterval ? void 0 : clearInterval;
    },
    set clearInterval(_clearInterval) {
        clearInterval = _clearInterval;
    },
    get isNaN() {
        return "undefined" == typeof isNaN ? void 0 : isNaN;
    },
    set isNaN(_isNaN) {
        isNaN = _isNaN;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get parseInt() {
        return "undefined" == typeof parseInt ? void 0 : parseInt;
    },
    set parseInt(_parseInt) {
        parseInt = _parseInt;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    }
}, [ "require", "Page", "enhance", void 0, "onTouchMove", "seconds", "time", "mask_display", "currentNum", "totalNum", "answer", "rightNum", "rightAndWrong", "waiting", "finish", "items", "question", "fontSize", "canvasshow", "answerCardVisible", "keyboardVisible", "headerTitle", "grade", "num", "easy", "faSheng", "queRen", null, "questionSeed", "questionList", "answerList", "data", "normalizeRouteOptions", "Number", "seed", "randomNum", "resetQuestions", "fromShare", "setData", "loadQuestions", "timer", "setInterval", "calcTime", "wx", "setNavigationBarTitle", "title", "initAnswerList", "onLoad", "clearInterval", "onUnload", "reloadQuestions", "_timers", "setTimeout", "length", "forEach", "myanswer", "myresult", "onShow", "again", "isNaN", "console", "error", "generateKousuan", "showToast", "icon", "parseInt", "toString", "checkAndNext", "submitAnswer", "currentTarget", "dataset", "number", "bindNumber", "updateAnswerStatus", "rightPlay", "wrongPlay", "toResult", "getAnswerStatus", "_unloaded", "concat", "Array", "isArray", "map", "JSON", "stringify", "join", "encodeURIComponent", "navigateTo", "url", "toJz", "canvasswitch", "delCanvas", "loadSharedQuestionsFromGlobal", "toggleAnswerCard", "hideAnswerCard", "goPrevQuestion", "goNextQuestion", "index", "jumpToQuestion", "toggleKeyboard", "duration", "toggleAudio", "showModal", "content", "confirm", "success", "submitAllQuestions", "fill" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shuxue/kousuan.js:";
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