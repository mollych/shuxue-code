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
                var l = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = "";
                                break;

                              case 1:
                                return k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = {};
                                break;

                              case 5:
                                l.pop();
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 8:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 12:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 14:
                                j += i[++j];
                                break;

                              case 15:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(p, k[i[++j]]);
                                break;

                              case 18:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 19:
                                throw k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                l.push(j + i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 28:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 33:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                j += i[++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 39:
                                k[i[++j]] = p;
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 41:
                                k[i[++j]] = q;
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = i[++j];
                                break;
                            }
                        }
                    } catch (o) {
                        o = o;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = o;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(o, k, e) : o;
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

__TENCENT_CHAOS_VM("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", false)(912, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "require", "imageAsset", "themes", "defaultTheme", "module", "exports", "length", void 0, "gameThemes", 1.18, "Math", "max", "w", "h", "x", "y", "width", "height", "title", "board", "top", "bottom", "art", "prompt", "key", "compact", "landscape", "url", "background", "layout", "compositions" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/shared/production/layout.js:";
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