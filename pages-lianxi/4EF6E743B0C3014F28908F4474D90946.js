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
var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a;
};

var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [], f = 0;
        while (f++ < d) {
            a.push(c += e);
        }
        return a;
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, c = 0, e = 0, g = [];
        for (;e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, c++ % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0;
        }
        return g;
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a);
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b));
        }
        return f;
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [ e, h, d, this, arguments, s, j, 0 ];
                var m = void 0;
                var k = c;
                var n = [];
                var r, o, p, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = {};
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                k += j[++k];
                                break;

                              case 3:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 6:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 7:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 11:
                                l[j[++k]] = new l[j[++k]]();
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = null;
                                break;

                              case 16:
                                o = [];
                                for (p = j[++k]; p > 0; p--) o.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], o, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 17:
                                l[j[++k]] = "";
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 19:
                                l[j[++k]] = r;
                                break;

                              case 20:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 25:
                                return l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = j[++k];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 32:
                                k += j[++k];
                                break;

                              case 33:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;

                              case 37:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 41:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 42:
                                n.push(k + j[++k]);
                                break;

                              case 43:
                                l[j[++k]] = m;
                                break;

                              case 44:
                                throw l[j[++k]];
                                break;

                              case 45:
                                n.pop();
                                break;

                              case 46:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (n.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === n.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = n.pop();
                        f.pop();
                    }
                }
            };
        };
        return d ? e : b;
    };
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(1030, [], {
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
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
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
    }
}, [ "Object", "assign", "Error", "code", "sectionId", "examId", "modeId", void 0, "require", "validateOptions", "JSON", "parse", "stringify", "module", "exports", "length", "engineVersion", "schemaVersion", "seed", null, "String", "Array", "isArray", "items", "Set", "map", "has", "add", "Number", "isInteger", "count", "exams", "ruleVersion", "modes", "showType", "questMode", "find", "modeVersion", "message", "exam", "mode", "normalizeRequest", "fail" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/generator/normalize.js:";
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