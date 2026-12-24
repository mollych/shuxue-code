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
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 1:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 5:
                                j += i[++j];
                                break;

                              case 6:
                                k[i[++j]] = "";
                                break;

                              case 7:
                                l.pop();
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = i[++j];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 12:
                                throw k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                l.push(j + i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 25:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 29:
                                return k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 34:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = m;
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] - 0;
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 41:
                                n = [];
                                for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], n, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 44:
                                k[i[++j]] = q;
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 48:
                                k[i[++j]] = {};
                                break;

                              case 49:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = l.pop();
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

__TENCENT_CHAOS_VM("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", false)(591, [], {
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
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "module", "exports", "cols", "Math", "round", 8.5, "qpx", "ls", void 0, "rowHeight", "fillStyle", "beginPath", "moveTo", "lineTo", "closePath", "fill", "strokeStyle", "lineWidth", .8, "stroke", "P", "sec", "gridCols", "gridRows", "cells", "length", "min", .9, .5, "rowH", 1.6, "push", "sort", "forEach", .6, "font", "textBaseline", "showAnswer", "String", "answer", "count", "max", "measureText", "width", .4, "textAlign", "fillText", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/cubes.js:";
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