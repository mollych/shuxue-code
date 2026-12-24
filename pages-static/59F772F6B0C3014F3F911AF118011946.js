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
            return function s() {
                var k = [ d, g, c, this, arguments, s, i, 0 ];
                var n = void 0;
                var j = b;
                var o = [];
                var r, l, m, p;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 5:
                                throw k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 7:
                                k[i[++j]] = n;
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = "";
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                j += i[++j];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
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

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = r;
                                break;

                              case 27:
                                k[i[++j]] = i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 30:
                                l = k[i[++j]], m = k[i[++j]], p = Object.getOwnPropertyDescriptor(l, m) || {
                                    configurable: true,
                                    enumerable: true
                                };
                                p.get = k[i[++j]];
                                Object.defineProperty(l, m, p);
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] + i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                return k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 43:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 45:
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

                              case 46:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 47:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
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
                                break;

                              case 48:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 51:
                                k[i[++j]] = {};
                                break;

                              case 52:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 53:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 55:
                                o.push(j + i[++j]);
                                break;

                              case 56:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 58:
                                o.pop();
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 61:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 62:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 63:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 64:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 65:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 66:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 67:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        r = q;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(q, k, e) : q;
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

__TENCENT_CHAOS_VM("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", false)(353, [], {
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
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    }
}, [ "Math", "max", "min", void 0, "push", "concat", "id", "tone", "src", "delay", "totalAnimals", "animalBasePath", "require", "module", "exports", "length", "mode", "maxTotal", "random", "idleText", "inputText", "correctText", "wrongText", "topics", "index", "answer", "feedbackTone", "feedbackText", "currentTopic", "missing", "expectedAnswer", "floor", "left", "leftAnimals", "right", "rightAnimals", "whole", "total", "progressText", "getState", "slice", "reset", "Number", "selectRange", "String", "RegExp", "test", "type", "inputDigit", "clearAnswer", "nextQuestion", "createNumberBondEngine" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/number_bond_engine.js:";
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