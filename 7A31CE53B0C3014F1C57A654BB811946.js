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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                return k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 12:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 13:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 14:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 24:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 25:
                                k[i[++j]] = "";
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = i[++j];
                                break;

                              case 29:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 30:
                                o.push(j + i[++j]);
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                return k[i[++j]];
                                break;

                              case 33:
                                o.pop();
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 37:
                                j += i[++j];
                                break;

                              case 38:
                                throw k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = {};
                                break;

                              case 40:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 41:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 52:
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

                              case 53:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 55:
                                k[i[++j]] = q;
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 58:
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
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(1301, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "mark", "wrap", "prev", "next", "mountCanvas", "sent", "abrupt", "width", "height", "stop", void 0, "apply", "scale", "offsetX", "offsetY", "Math", "min", 1.5, "isPadLayout", "Object", "assign", "ctx", "setTransform", "dpr", "require", "module", "exports", "canvasViewport", "x", "y", "toPoint", "Promise", "wx", "createSelectorQuery", "select", "fields", "size", "exec", "canvas", "round", "resizeCanvas", "boardWidth", "boxSize", "sideSize", "sudokuLayout" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/gameTablet.js:";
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