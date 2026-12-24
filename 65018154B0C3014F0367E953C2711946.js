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
                                k[i[++j]] = q;
                                break;

                              case 1:
                                k[i[++j]] = null;
                                break;

                              case 2:
                                j += i[++j];
                                break;

                              case 3:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += i[++j];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]].call(o);
                                break;

                              case 5:
                                k[i[++j]] = {};
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 7:
                                throw k[i[++j]];
                                break;

                              case 8:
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
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += i[++j];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 16:
                                k[i[++j]] = --k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 23:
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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 33:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = i[++j];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 37:
                                return k[i[++j]];
                                break;

                              case 38:
                                n.pop();
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 40:
                                k[i[++j]] = o;
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 42:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 44:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 47:
                                k[i[++j]] = "";
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 51:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 54:
                                n.push(j + i[++j]);
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 59:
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

__TENCENT_CHAOS_VM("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", false)(336, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "length", void 0, "Math", "random", "slice", "floor", "module", "exports", "CANDY_COLORS", "colorForCell", "shuffle", "Array", "from", "map", "value", "row", "col", "size", "total", "cells", "buildGrid", null, "padding", "gap", "min", "cell", "round", "originX", "originY", "gridPx", "layoutGrid", "x", "y", "w", "h", "cellRect", "index", "hitTestCell", "max", "computeCost" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/canvasLogic.js:";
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