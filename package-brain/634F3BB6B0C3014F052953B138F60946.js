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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 5:
                                n.pop();
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 8:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(o, l);
                                break;

                              case 9:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 11:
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

                              case 12:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 14:
                                k[i[++j]] = {};
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 22:
                                k[i[++j]] = null;
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = i[++j];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 26:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = null;
                                break;

                              case 29:
                                throw k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = q;
                                break;

                              case 38:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                j += i[++j];
                                break;

                              case 39:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 41:
                                return k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 43:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 46:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 48:
                                n.push(j + i[++j]);
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 50:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 51:
                                j += i[++j];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 54:
                                k[i[++j]] = "";
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(1566, [], {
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
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    }
}, [ "x", "y", "Math", "max", "ceil", "hypot", void 0, "require", "cellAt", "clientX", "clientY", "module", "exports", "question", "activity", "data", "done", "phase", "act", "work", "kind", "earned", "model", "wrong", "clean", "feedback", "setData", "delay", "next", "workEvent", "currentTarget", "dataset", "op", "i", "Date", "now", "suppressDragTap", "suppressCellTap", "Number", "workTap", "touches", "box", "preview", "drag", "pos", "n", "from", "follow", "hits", "workStart", "left", "top", "width", "height", .02, "last", "moved", "selected", "items", "options", "tile", "dragging", "workMove", "changedTouches", "dropZones", "findIndex", null, "workEnd", "workCancel" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/play/interaction.js:";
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