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
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 1:
                                j += i[++j];
                                break;

                              case 2:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                return k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = i[++j];
                                break;

                              case 6:
                                k[i[++j]] = "";
                                break;

                              case 7:
                                n.push(j + i[++j]);
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 12:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 15:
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

                              case 16:
                                k[i[++j]] = i[++j];
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 19:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 22:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 23:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = null;
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 32:
                                k[i[++j]] = {};
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = q;
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 40:
                                n.pop();
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 42:
                                throw k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(2727, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "fact", "module", "exports", "r", "level", "range", "tap", "pick", "groups", "each", "product", "id", "kind", "instruction", "choose", "hints", "solution", "Array", "from", "length", void 0, "concat", "blank", "int", "answer", "phrase", null, "pairs", "some", "push", "products", "shuffle", "map", "type", "index", "value", "step", "max", "values" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/content/games/multiply.js:";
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