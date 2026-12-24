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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 2:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 4:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 5:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 6:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = {};
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 9:
                                return l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = "";
                                break;

                              case 11:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 15:
                                l[j[++k]] = r;
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 19:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                break;

                              case 20:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 22:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 24:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 26:
                                k += j[++k];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 28:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 29:
                                l[j[++k]] = null;
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = delete l[j[++k]][l[j[++k]]];
                                break;

                              case 32:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 34:
                                throw l[j[++k]];
                                break;

                              case 35:
                                p.push(k + j[++k]);
                                break;

                              case 36:
                                p.pop();
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 38:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = o;
                                break;

                              case 42:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                return l[j[++k]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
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

__TENCENT_CHAOS_VM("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", false)(1284, [], {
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
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "decodeURIComponent", void 0, "Object", "assign", "routeEncoding", "keys", "forEach", "RegExp", "test", "require", "resolveLegacyEntry", "module", "exports", "source", "online", "examId", "engineVersion", "ok", "path", "params", "implementation", "grade", "entry", "code", "message", "resolvePracticeRoute", "filter", null, "map", "encodeURIComponent", "String", "join", "buildPracticeUrl", "normalizeRouteOptions" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/practice/service/routes.js:";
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