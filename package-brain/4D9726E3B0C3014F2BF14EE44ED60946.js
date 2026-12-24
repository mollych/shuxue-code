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

__TENCENT_CHAOS_VM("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", false)(1334, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    }
}, [ "module", "exports", "welcome", "tendency", "train", "potential", "single", "balance", "whole", "circle", "order", "memory", "paint", "link", "postage", "route", "sort", void 0 ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/engine/voice.js:";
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