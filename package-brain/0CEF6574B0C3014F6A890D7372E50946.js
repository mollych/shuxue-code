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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                j += i[++j];
                                break;

                              case 3:
                                k[i[++j]] = {};
                                break;

                              case 4:
                                k[i[++j]] = "";
                                break;

                              case 5:
                                return k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 7:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 11:
                                k[i[++j]] = i[++j];
                                break;

                              case 12:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                l.pop();
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = m;
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 24:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 26:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = "";
                                break;

                              case 27:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                throw k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 33:
                                l.push(j + i[++j]);
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = q;
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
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

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 40:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = Array(i[++j]);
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

__TENCENT_CHAOS_VM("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", false)(2014, [], {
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
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "map", "key", "name", "tip", "art", "intro", void 0, "skill", "id", "Math", "floor", "district", "module", "exports", "modes", "abilities", "districts", "levels", "progressKey", "length", "wx", "getStorageSync", "Array", "isArray", "readProgress", "icons", "codePointAt", "toString", "iconPath" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/engine/catalog.js:";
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