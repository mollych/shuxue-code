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
                var m = void 0;
                var k = c;
                var n = [];
                var r, o, p, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                n.push(k + j[++k]);
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 2:
                                l[j[++k]] = "";
                                break;

                              case 3:
                                o = [];
                                for (p = j[++k]; p > 0; p--) o.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], o, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 5:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 7:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 9:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]].call(m);
                                break;

                              case 16:
                                l[j[++k]] = null;
                                break;

                              case 17:
                                return l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = r;
                                break;

                              case 21:
                                k += j[++k];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 23:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 24:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = j[++k];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = m;
                                return l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 31:
                                n.pop();
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 36:
                                l[j[++k]] = -l[j[++k]];
                                break;

                              case 37:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 38:
                                throw l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] - l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 44:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 46:
                                l[j[++k]] = m;
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 48:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 51:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 53:
                                l[j[++k]] = l[j[++k]] == j[++k];
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 55:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 56:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 57:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 58:
                                l[j[++k]] = new l[j[++k]]();
                                break;

                              case 59:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 60:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 61:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = m;
                                return l[j[++k]];
                                break;

                              case 62:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 63:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 64:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 65:
                                l[j[++k]] = {};
                                break;

                              case 66:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 67:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (n.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === n.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = n.pop();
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

__TENCENT_CHAOS_VM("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", false)(7080, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    },
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get clearInterval() {
        return "undefined" == typeof clearInterval ? void 0 : clearInterval;
    },
    set clearInterval(_clearInterval) {
        clearInterval = _clearInterval;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get parseFloat() {
        return "undefined" == typeof parseFloat ? void 0 : parseFloat;
    },
    set parseFloat(_parseFloat) {
        parseFloat = _parseFloat;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get setInterval() {
        return "undefined" == typeof setInterval ? void 0 : setInterval;
    },
    set setInterval(_setInterval) {
        setInterval = _setInterval;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages;
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages;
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
}, [ "Array", "isArray", "number", "length", "every", "Number", "isInteger", void 0, "includes", "require", "getApp", "Page", "isiPhoneX", "isiPad", "currentIndex", "answerTips", "countTime", "countTime2", "buttonNumber", "endGame", "isWin", "isNewScore", "operator", "best", "score", "isShare", "time", "showTips", "showRewardAd", "questionList", "level", "startTime", null, "timer", "loginTimer", "number1", "tipsCount", "adLoaded", "myData", "selected", "visible", "data", "_destroyed", "wx", "setNavigationBarColor", "frontColor", "backgroundColor", "JSON", "parse", "decodeURIComponent", "q", "setData", "myData.level", "myData.questionList", "startGame", "console", "log", "queryQuestions", "createRewardedVideoAd", "adUnitId", "_rewardedVideoAd", "_adLoadHandler", "myData.adLoaded", "onLoad", "_adErrorHandler", "onError", "_adCloseHandler", "isEnded", "showTipsFun", "showModal", "title", "content", "showCancel", "success", "onClose", "clearTimeout", "_nextTimer", "offLoad", "offError", "offClose", "clearInterval", "myData.timer", "myData.loginTimer", "stopGameBgm", "onUnload", "encodeURIComponent", "stringify", "path", "onShareAppMessage", "split", "query", "onShareTimeline", "request", "getGlobalData", "url", "method", "easy", "error", "fail", "complete", "logTime", "bestToday", "getStorageSync", "toString", "constructor", "Object", "parseFloat", "initializeGame", "Date", "now", "playGameBgm", "setInterval", "updateTimer", "startIndex", "Math", "max", "floor", "endGameFun", "map", "toFixed", "updateScore", "getNowFormatDate", "getFullYear", "getMonth", "getDate", "min", "setStorage", "key", "updateNewScore", "padStart", "concat", "currentTarget", "id", "handleBackButton", "navigateTo", "handleNumberButton", "handleOperatorButton", "handleAnswerButton", "handleLevelButton", "onButtonTap", "getCurrentPages", "navigateBack", "redirectTo", "parseInt", "dataset", "idx", "forEach", "performOperation", "checkGameStatus", "filter", "abs", 1e-6, "showToast", "icon", "duration", "mask", "setTimeout", "operate", "setStorageSync", "show", "catch", "load", "then", "solution", "join" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-game/24/24.js:";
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