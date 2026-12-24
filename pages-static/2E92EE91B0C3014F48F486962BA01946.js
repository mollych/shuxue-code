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
                                throw k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 8:
                                j += i[++j];
                                break;

                              case 9:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 11:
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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = "";
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = i[++j];
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 19:
                                return k[i[++j]];
                                break;

                              case 20:
                                l = k[i[++j]], m = k[i[++j]], p = Object.getOwnPropertyDescriptor(l, m) || {
                                    configurable: true,
                                    enumerable: true
                                };
                                p.get = k[i[++j]];
                                Object.defineProperty(l, m, p);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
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

                              case 31:
                                o.pop();
                                break;

                              case 32:
                                o.push(j + i[++j]);
                                break;

                              case 33:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 41:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 46:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 49:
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

                              case 50:
                                k[i[++j]] = r;
                                break;

                              case 51:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 52:
                                k[i[++j]] = n;
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 57:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]] = {};
                                break;

                              case 59:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 60:
                                k[i[++j]] = k[i[++j]] > i[++j];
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

__TENCENT_CHAOS_VM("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", false)(110, [], {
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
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
}, [ "Math", "max", "min", void 0, "slice", "floor", "length", "concat", "maxTotal", "firstnum", "result", "symbol", "imageBasePath", "push", "id", "state", "visible", "src", "altSrc", "delay", "require", "module", "exports", "topics", "random", "imageCount", "idleText", "inputText", "correctText", "wrongText", "Error", "index", "answer", "feedbackTone", "feedbackText", "roundKey", "imageIndex", "currentTopic", "total", "secondnum", "formulaText", "visualItems", "progressText", "getState", "reset", "String", "RegExp", "test", "type", "inputDigit", "clearAnswer", "nextQuestion", "createArithmeticEngine" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/arithmetic_engine.js:";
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