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
        var a = function a(b, c, d, g, h) {
            return function n() {
                var j = [ d, g, c, this, arguments, n, i, 0 ];
                var o = void 0;
                var a = b;
                var k = [];
                var m, p, q, r;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++a]) {
                              case 0:
                                j[i[++a]] = m;
                                break;

                              case 1:
                                j[i[++a]] = j[i[++a]][j[i[++a]]];
                                break;

                              case 2:
                                j[i[++a]] = j[i[++a]][i[++a]];
                                break;

                              case 3:
                                j[i[++a]] = o;
                                break;

                              case 4:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                j[i[++a]] = j[i[++a]][i[++a]];
                                break;

                              case 5:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                break;

                              case 6:
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                j[i[++a]] = j[i[++a]][i[++a]];
                                j[i[++a]] = "";
                                break;

                              case 7:
                                throw j[i[++a]];
                                break;

                              case 8:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                break;

                              case 9:
                                return j[i[++a]];
                                break;

                              case 10:
                                k.push(a + i[++a]);
                                break;

                              case 11:
                                a += i[++a];
                                break;

                              case 12:
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;

                              case 13:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;

                              case 14:
                                j[i[++a]] = "";
                                break;

                              case 15:
                                k.pop();
                                break;

                              case 16:
                                j[i[++a]] = {};
                                break;
                            }
                        }
                    } catch (l) {
                        l = l;
                        if (k.length > 0) {
                            f = a;
                            e = [];
                        }
                        m = l;
                        e.push(a);
                        if (0 === k.length) {
                            throw h ? h(l, j, e) : l;
                        }
                        a = k.pop();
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

__TENCENT_CHAOS_VM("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", false)(1065, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    }
}, [ "module", "exports", "fill", "missing", "spot", "stroke", "jigsaw", "maze", "mosaic", "bins", "tendency", "train", "potential", "single", "balance", "whole", "memory", void 0 ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/engine/practice-voice.js:";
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