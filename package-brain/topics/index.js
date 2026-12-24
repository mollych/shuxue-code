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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 3:
                                return k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 5:
                                o.push(j + i[++j]);
                                break;

                              case 6:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 9:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 14:
                                throw k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                break;

                              case 16:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                return k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 24:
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

                              case 25:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = {};
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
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
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                j += i[++j];
                                break;

                              case 31:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = "";
                                break;

                              case 33:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 36:
                                o.pop();
                                break;

                              case 37:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 38:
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
                                } catch (w) {}
                                break;

                              case 39:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 41:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = q;
                                break;

                              case 44:
                                k[i[++j]] = i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 48:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = i[++j];
                                break;

                              case 53:
                                k[i[++j]] = n;
                                return k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(851, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    }
}, [ "map", "name", "level", "passed", void 0, "require", "modes", "abilities", "levels", "groups", "progressKey", "readProgress", "Page", "stars", "litStar", "unlitStar", "rows", "worlds", "lit", "total", "data", "find", "key", "mode", "setData", "title", "wx", "setNavigationBarTitle", "onLoad", "slice", "id", "Object", "assign", "icons", "icon", "iconUrl", "cells", "forEach", "filter", "length", "cover", "image", "color", "shade", "onShow", "currentTarget", "dataset", "navigateTo", "url", "start" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/topics/index.js:";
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