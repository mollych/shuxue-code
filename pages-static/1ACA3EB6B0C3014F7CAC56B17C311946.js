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
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 1:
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
                                } catch (t) {}
                                break;

                              case 2:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 5:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 7:
                                l = k[i[++j]], m = k[i[++j]], p = Object.getOwnPropertyDescriptor(l, m) || {
                                    configurable: true,
                                    enumerable: true
                                };
                                p.get = k[i[++j]];
                                Object.defineProperty(l, m, p);
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 11:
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
                                } catch (u) {}
                                break;

                              case 12:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = i[++j];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] + i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = r;
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 30:
                                o.pop();
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 34:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 35:
                                j += i[++j];
                                break;

                              case 36:
                                k[i[++j]] = "";
                                break;

                              case 37:
                                k[i[++j]] = i[++j] + k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                throw k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = i[++j] - k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 49:
                                o.push(j + i[++j]);
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 51:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 55:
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

                              case 56:
                                k[i[++j]] = n;
                                break;

                              case 57:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 60:
                                k[i[++j]] = {};
                                break;

                              case 61:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 62:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 63:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 64:
                                return k[i[++j]];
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

__TENCENT_CHAOS_VM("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", false)(590, [], {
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
}, [ "totalAnimals", "Math", "max", "min", "concat", "animalBasePath", void 0, "push", "id", "tone", "src", "delay", "require", "module", "exports", "length", "mode", "operation", "random", "idleText", "inputText", "correctText", "wrongText", "topics", "index", "answer", "feedbackTone", "feedbackText", "currentTopic", "missing", "result", "expectedAnswer", "kind", "whole", "left", "right", "firstnum", "secondnum", "symbol", "_createTopics", "leftAnimals", "rightAnimals", "_makeVisuals", "total", "progressText", "getState", "slice", "floor", "reset", "selectOperation", "String", "RegExp", "test", "type", "inputDigit", "clearAnswer", "nextQuestion", "createTenBasicEngine" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/ten_basic_engine.js:";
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