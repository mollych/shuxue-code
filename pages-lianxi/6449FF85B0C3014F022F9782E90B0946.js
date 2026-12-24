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
                                k[i[++j]] = null;
                                break;

                              case 1:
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

                              case 2:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 3:
                                throw k[i[++j]];
                                break;

                              case 4:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = i[++j];
                                break;

                              case 8:
                                k[i[++j]] = {};
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 10:
                                j += i[++j];
                                break;

                              case 11:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = i[++j];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 23:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(o, l);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = q;
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 34:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] == i[++j];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 46:
                                n.pop();
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]][i[++j]] = k[i[++j]];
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
                                } catch (v) {}
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 56:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < i[++j];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 58:
                                n.push(j + i[++j]);
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] - 0;
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 60:
                                return k[i[++j]];
                                break;

                              case 61:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 62:
                                k[i[++j]] = "";
                                break;

                              case 63:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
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

__TENCENT_CHAOS_VM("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", false)(1959, [], {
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
    get parseInt() {
        return "undefined" == typeof parseInt ? void 0 : parseInt;
    },
    set parseInt(_parseInt) {
        parseInt = _parseInt;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "qpx", "Math", "max", "round", 1.5, .7, 1.9, "px", "item", "picH", .4, "boxH", "lineH", void 0, "drawImage", "fillStyle", "beginPath", "arc", .36, "PI", "fill", "floor", .9, "min", "charAt", "push", "kind", "val", "length", "P", "operands", "anim", "parseInt", .5, 1.4, "module", "exports", "cols", "faceHeight", "questions", "forEach", "ceil", "w", 1.2, "h", "faceBox", "ls", "rowHeight", "drawFace", "showAnswer", "answer", "split", .26, "textAlign", "textBaseline", "font", null, "strokeStyle", "lineWidth", "strokeRect", .42, "stroke", "fillText", "String", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/foureq.js:";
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