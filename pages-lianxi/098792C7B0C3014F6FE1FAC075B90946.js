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
                                k[i[++j]] = i[++j];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                n.pop();
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 8:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                return k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = "";
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 25:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 26:
                                k[i[++j]] = {};
                                break;

                              case 27:
                                k[i[++j]] = q;
                                break;

                              case 28:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 29:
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
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 31:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 33:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 42:
                                k[i[++j]] = null;
                                break;

                              case 43:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 47:
                                k[i[++j]] = i[++j];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 49:
                                j += i[++j];
                                break;

                              case 50:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 52:
                                n.push(j + i[++j]);
                                break;

                              case 53:
                                k[i[++j]] = o;
                                break;

                              case 54:
                                throw k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                j += i[++j];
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

__TENCENT_CHAOS_VM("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", false)(463, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ void 0, "require", "numberToChinese", "module", "exports", "String", "showType", "mode", "mapConfig", "Number", "numCount", "range", "max", "min", "digitCount", "Object", "assign", "Error", "code", "Math", "pow", "isInteger", "int", "includes", "push", "length", "slice", "sort", "join", "text", "answer", "rules", "pick", "placeholdPos", null, "form", "title", "cols", "Array", "from", "count", "questions", "generateTextMisc" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/generator/modules/text-misc.js:";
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