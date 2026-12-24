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
            return function r() {
                var l = [ e, h, d, this, arguments, r, j, 0 ];
                var s = void 0;
                var k = c;
                var o = [];
                var q, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = j[++k];
                                break;

                              case 1:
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
                                break;

                              case 2:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = delete l[j[++k]][l[j[++k]]];
                                break;

                              case 4:
                                k += j[++k];
                                break;

                              case 5:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 9:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 11:
                                l[j[++k]] = null;
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = q;
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = {};
                                break;

                              case 17:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 18:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 19:
                                return l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = "";
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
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
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 26:
                                l[j[++k]] = s;
                                return l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 28:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 30:
                                throw l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 32:
                                o.pop();
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 34:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 36:
                                o.push(k + j[++k]);
                                break;

                              case 37:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            g = k;
                            f = [];
                        }
                        q = p;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(p, l, f) : p;
                        }
                        k = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(111, [], {
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    }
}, [ "Object", "freeze", "meteor", "bomb", "ufo", "slime", "beam", "ship", "crystal", "terrain", .6375, .5797, .5578, .5, .4656, .4375, .4125, .4016, .3984, .4109, .4234, .4688, .4938, .5656, .5828, .65, "module", "exports", "SPRITE_PATHS", "TERRAIN_SURFACE", "create", null, "createImage", "keys", "forEach", "push", "onload", void 0, "onerror", "src", "get", "length", "destroy", "createSpriteBank" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-game-1/core/art-assets.js:";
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