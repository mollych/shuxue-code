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
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = null;
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 6:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 8:
                                n.pop();
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 13:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 21:
                                throw k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = q;
                                break;

                              case 26:
                                k[i[++j]] = {};
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 29:
                                j += i[++j];
                                break;

                              case 30:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                return k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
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

                              case 35:
                                n.push(j + i[++j]);
                                break;

                              case 36:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 38:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 42:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = i[++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 49:
                                k[i[++j]] = "";
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(499, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "module", "exports", "cols", "rowH", void 0, "rowHeight", "P", "qpx", "showAnswer", null, "answer", "String", "font", "textBaseline", "text", "indexOf", "textAlign", "fillStyle", "fillText", "measureText", "width", "slice", "Math", "max", "round", .5, 1.8, "strokeStyle", "lineWidth", "beginPath", "arc", .78, "PI", "stroke", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/text.js:";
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