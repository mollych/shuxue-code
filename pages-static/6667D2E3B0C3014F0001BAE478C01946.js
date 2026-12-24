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
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 2:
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
                                } catch (t) {}
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 5:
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

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 9:
                                k[i[++j]] = n;
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 17:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = i[++j];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = q;
                                break;

                              case 25:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 26:
                                return k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = {};
                                break;

                              case 28:
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                return k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 33:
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
                                } catch (v) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 36:
                                o.pop();
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = null;
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 47:
                                o.push(j + i[++j]);
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 49:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 52:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 53:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 54:
                                k[i[++j]] = "";
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 57:
                                throw k[i[++j]];
                                break;

                              case 58:
                                j += i[++j];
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

__TENCENT_CHAOS_VM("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", false)(1350, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "Math", "max", "min", void 0, "floor", "push", "concat", "id", "src", "delay", "require", "label", "rightMode", "module", "exports", "LEVELS", "animalBasePath", "totalAnimals", "length", "Array", "isArray", "randomValues", "slice", null, "random", "activeLevelIndex", "leftCount", "rightCount", "leftImageSrc", "rightImageSrc", "leftItems", "rightItems", "correctSymbol", "selectedSymbol", "roundKey", "feedbackTone", "feedbackText", "levels", "activeLevel", "getState", "createQuestion", "Number", "selectLevel", "String", "type", "selectSymbol", "nextQuestion", "createCompareEngine", "resultForSymbol", "symbolFor" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/big_or_small/engine.js:";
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