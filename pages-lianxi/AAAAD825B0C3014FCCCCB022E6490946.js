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
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 5:
                                n.pop();
                                break;

                              case 6:
                                k[i[++j]] = q;
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = {};
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                n.push(j + i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = "";
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = i[++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 36:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 38:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]] == i[++j];
                                break;

                              case 41:
                                j += i[++j];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 47:
                                return k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = o;
                                break;

                              case 49:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 52:
                                k[i[++j]] = null;
                                break;

                              case 53:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 55:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 56:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 59:
                                k[i[++j]][i[++j]] = k[i[++j]];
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
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 60:
                                throw k[i[++j]];
                                break;

                              case 61:
                                k[i[++j]] = --k[i[++j]];
                                break;

                              case 62:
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

__TENCENT_CHAOS_VM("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", false)(1204, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "Math", "max", "Number", "String", "abs", void 0, "floor", "length", "result", "points", "resPoint", "point", "operands", "map", "forEach", "ops", "paren", "whichcond", "isFinite", "trunc", "module", "exports", "formatNumber", "formattedOperands", "expressionFromParts", "expressionText", "resultText", "mapConfig", null, "placeholdPos", "direction", "verticalMode", "layout", "inputType", "picType", "kind", "which", "form", "group", "vmode", "abacusMode", "clockMode", "metric", "resolveForm", "int", "text", "answer", "renderArithmetic" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/generator/modules/forms.js:";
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