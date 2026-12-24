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
                var p = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = p;
                                return k[i[++j]];
                                break;

                              case 4:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = {};
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                n.push(j + i[++j]);
                                break;

                              case 16:
                                k[i[++j]] = "";
                                break;

                              case 17:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = i[++j];
                                break;

                              case 19:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                throw k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]].call(p, k[i[++j]]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 31:
                                return k[i[++j]];
                                break;

                              case 32:
                                n.pop();
                                break;

                              case 33:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = q;
                                break;

                              case 36:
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
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 43:
                                j += i[++j];
                                break;

                              case 44:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 48:
                                k[i[++j]] = ++k[i[++j]];
                                break;
                            }
                        }
                    } catch (o) {
                        o = o;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = o;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(o, k, e) : o;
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

__TENCENT_CHAOS_VM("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", false)(743, [], {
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
}, [ "module", "exports", "cols", "Math", "round", 5.4, "qpx", "ls", void 0, "rowHeight", "P", "operands", .95, 2.6, "min", .22, 2.2, "v", "x", "y", "blank", "strokeStyle", "lineWidth", 1.2, "setLineDash", "sqrt", "beginPath", "moveTo", "lineTo", "stroke", "font", "textAlign", "textBaseline", "forEach", "arc", "PI", "showAnswer", "fillStyle", "fillText", "String", "answer", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/split.js:";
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