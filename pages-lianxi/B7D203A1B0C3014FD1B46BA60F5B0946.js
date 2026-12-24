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
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 1:
                                throw k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = null;
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 6:
                                j += i[++j];
                                break;

                              case 7:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = "";
                                break;

                              case 11:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 12:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                n.pop();
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = {};
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 18:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(o, l);
                                break;

                              case 19:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 22:
                                return k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 25:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 32:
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

                              case 33:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 40:
                                n.push(j + i[++j]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = q;
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 47:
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

                              case 48:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 56:
                                k[i[++j]] = i[++j];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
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

__TENCENT_CHAOS_VM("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", false)(1728, [], {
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
}, [ "questions", "count", "length", "picItemsPerRow", "Math", "max", "ceil", "picItemH", "picInnerPad", void 0, "P", "picBoxPad", "beginPath", "moveTo", "arcTo", "closePath", "sec", "strokeStyle", "lineWidth", "stroke", "floor", "picType", "anim", .92, "drawImage", "fillStyle", "arc", .34, "PI", "fill", .8, .28, .5, "lineTo", "module", "exports", "cols", "faceHeight", "picAnswerH", "rowHeight", "drawFace", "round", "qpx", "strokeRect", "showAnswer", "font", "textAlign", "textBaseline", "fillText", "String", null, "answer", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/picture.js:";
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