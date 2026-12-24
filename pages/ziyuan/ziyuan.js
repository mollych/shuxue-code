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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 1:
                                throw l[j[++k]];
                                break;

                              case 2:
                                k += j[++k];
                                break;

                              case 3:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 4:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 8:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 10:
                                l[j[++k]] = r;
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 12:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 14:
                                p.push(k + j[++k]);
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 16:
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
                                } catch (u) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 19:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 21:
                                return l[j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = "";
                                break;

                              case 23:
                                l[j[++k]] = j[++k];
                                break;

                              case 24:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 28:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                return l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 31:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = "";
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 35:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 36:
                                l[j[++k]] = {};
                                break;

                              case 37:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 38:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 39:
                                p.pop();
                                break;

                              case 40:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 44:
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
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 46:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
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

__TENCENT_CHAOS_VM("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", false)(982, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "require", "getApp", "url", "desc", "wxc501ae2239fdde30", "wxf7ee41b04a07cc7b", "wx29d265dd9cafba8f", "wx37ca5e618869f926", "wxc497a6b1fba1ddd2", "wxaa0d8648c3c853de", "wx82a847695fb16be6", "Page", "resources", "listState", "showHomeAd", "guide", "added", "data", "loadResources", void 0, "onLoad", "setData", "checkFavorite", "onShow", "onHide", "request", "method", "showNetworkError", "Array", "isArray", "filter", "title", "map", "appId", "length", "success", "fail", "currentTarget", "dataset", "index", "MyNavigate", "navigate", "wx", "checkIsAddedToMyMiniProgram", "showFavoriteGuide", "showDesktopGuide", "showAccount", "previewImage", "urls", "showToast", "icon", "previewAccount", "closeGuide" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/ziyuan/ziyuan.js:";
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