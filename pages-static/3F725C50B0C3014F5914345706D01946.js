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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 4:
                                j += i[++j];
                                break;

                              case 5:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 11:
                                k[i[++j]] = i[++j];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 15:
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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = {};
                                break;

                              case 17:
                                o.push(j + i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = n;
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = "";
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 26:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                throw k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = q;
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 42:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 44:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 46:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 49:
                                o.pop();
                                break;

                              case 50:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 56:
                                return k[i[++j]];
                                break;

                              case 57:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 61:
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

__TENCENT_CHAOS_VM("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", false)(832, [], {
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
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set;
    },
    set Set(_Set) {
        Set = _Set;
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
}, [ "Math", "floor", void 0, "require", "shuffle", "min", "max", "map", "concat", "label", "columns", "slots", "module", "exports", "LEVELS", "QUESTION_TEXT", "length", "animalBasePath", "totalAnimals", "random", "activeLevelIndex", "answer", "result", "imageSrc", "items", "roundKey", "feedbackTone", "feedbackText", "levels", "activeLevel", "filter", "visible", "visibleCount", "getState", "push", "id", "src", "delay", "forEach", "Set", "sort", "row", "indexOf", "column", "createQuestion", "Number", "selectLevel", "String", "RegExp", "test", "type", "inputDigit", "clearAnswer", "nextQuestion", "createCountEngine" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/count/engine.js:";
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