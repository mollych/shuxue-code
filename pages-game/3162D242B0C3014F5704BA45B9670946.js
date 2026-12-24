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
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 5:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 7:
                                k[i[++j]] = "";
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = m;
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 18:
                                return k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 21:
                                l.pop();
                                break;

                              case 22:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = i[++j];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = null;
                                break;

                              case 29:
                                l.push(j + i[++j]);
                                break;

                              case 30:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = "";
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 32:
                                k[i[++j]] = {};
                                break;

                              case 33:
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

                              case 34:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                return k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] === i[++j];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 36:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 37:
                                k[i[++j]] = q;
                                break;

                              case 38:
                                j += i[++j];
                                break;

                              case 39:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 40:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 49:
                                throw k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(1411, [], {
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
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get NaN() {
        return "undefined" == typeof NaN ? void 0 : NaN;
    },
    set NaN(_NaN) {
        NaN = _NaN;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "String", "RegExp", "test", "Number", "NaN", void 0, "match", "reduce", "Array", "isArray", "filter", "length", null, "isFinite", "indexOf", "includes", "isSafeInteger", "require", "module", "exports", "s", "value", "items", "map", "f", "push", "answer", "join", "questionText", "n", "done", "e", "resolveServerQuestions", "solveQuestion" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-game/core/duel-questions.js:";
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