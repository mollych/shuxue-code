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
                var l = void 0;
                var j = b;
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = q;
                                break;

                              case 1:
                                k[i[++j]] = "";
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 3:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 9:
                                k[i[++j]] = delete k[i[++j]][k[i[++j]]];
                                break;

                              case 10:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 13:
                                throw k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 15:
                                o.push(j + i[++j]);
                                break;

                              case 16:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                return k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 28:
                                j += i[++j];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 32:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 34:
                                o.pop();
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] == i[++j];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], m);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = null;
                                break;

                              case 48:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = l;
                                break;

                              case 50:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 59:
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
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 61:
                                k[i[++j]] = i[++j];
                                break;

                              case 62:
                                k[i[++j]] = {};
                                break;

                              case 63:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 64:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 65:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 66:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(4607, [], {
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
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    },
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages;
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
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
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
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
}, [ "require", "Page", "enhance", "seconds", "time", "mask_display", "currentNum", "totalNum", "answer", "rightNum", "rightAndWrong", "waiting", "finish", "questionList", "items", "question", "easy", "fontSize", null, "questionSeed", "answerCardVisible", "keyboardVisible", "faSheng", "answerList", "data", "num", "grade", "headerTitle", "Number", "queRen", "fromShare", "seed", "randomNum", "setData", "rowNumCount", "Boolean", "isFromShare", "shareNickName", "decodeURIComponent", "nickName", "loadQuestions", "getCurrentPages", "length", "reloadQuestions", "Array", "isArray", "timerInterval", "setInterval", "calcTime", void 0, "wx", "setNavigationBarTitle", "title", "initAnswerList", "onLoad", "clearInterval", "onUnload", "_timers", "setTimeout", "forEach", "myanswer", "myresult", "onShow", "generateKousuan", "console", "error", "showToast", "icon", "again", "parseInt", "checkAndNext", "submitAnswer", "currentTarget", "dataset", "number", "status", "isSubmitted", "bindNumber", "rightPlay", "wrongPlay", "updateAnswerStatus", "toResult", "getAnswerStatus", "onTouchMove", "detail", "current", "bindchange", "mp3play", "_unloaded", "map", "getApp", "globalData", "lastSharedQuestions", "lastSharedAnswerList", "concat", "JSON", "stringify", "join", "encodeURIComponent", "navigateTo", "url", "toJz", "canvasshow", "canvasswitch", "delCanvas", "loadSharedQuestionsFromGlobal", "toggleAnswerCard", "hideAnswerCard", "index", "jumpToQuestion", "toggleKeyboard", "duration", "toggleAudio", "goPrevQuestion", "goNextQuestion", "showModal", "content", "confirm", "success", "submitAllQuestions", "fill" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shuxue/kousuan2.js:";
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