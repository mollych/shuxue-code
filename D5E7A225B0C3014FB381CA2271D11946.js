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
                var p = void 0;
                var k = c;
                var m = [];
                var q, n, o, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = {};
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 2:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = q;
                                break;

                              case 5:
                                l[j[++k]] = "";
                                break;

                              case 6:
                                l[j[++k]] = null;
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 8:
                                l[j[++k]] = j[++k];
                                break;

                              case 9:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 12:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = -l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 13:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                return l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                n = [];
                                for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], n, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 23:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                n = [];
                                for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], n, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 31:
                                m.push(k + j[++k]);
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 35:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(p);
                                break;

                              case 37:
                                m.pop();
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 40:
                                throw l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 42:
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = delete l[j[++k]][l[j[++k]]];
                                break;

                              case 44:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 47:
                                k += j[++k];
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 50:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 51:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 53:
                                l[j[++k]] = q;
                                l[j[++k]] = l[j[++k]];
                                m.push(k + j[++k]);
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 58:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 59:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 60:
                                return l[j[++k]];
                                break;

                              case 61:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;
                            }
                        }
                    } catch (r) {
                        r = r;
                        if (m.length > 0) {
                            g = k;
                            f = [];
                        }
                        q = r;
                        f.push(k);
                        if (0 === m.length) {
                            throw i ? i(r, l, f) : r;
                        }
                        k = m.pop();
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

__TENCENT_CHAOS_VM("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", false)(1516, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    }
}, [ "require", "sound", "voice", "reduceMotion", "module", "exports", "get", null, void 0, "set", "version", "Object", "assign", "settings", "games", "recent", "seen", "completedSessions", "factVisits", "Number", "isFinite", "Math", "floor", "min", 1e12, "RegExp", "test", "keys", "length", "questions", "sessions", "independent", "hints", "lastPlayed", "map", "Array", "isArray", "levels", "filter", "game", "slice", "wx", "getStorageSync", "setStorageSync", "removeStorageSync", "remove", "load", "saveSettings", "indexOf", "Date", "now", "mistakes", "push", "level", "at", "helped", "recordQuestion", "completeSession", "saveSession", "loadSession", "clearSession", "clear", "visitFact", "JSON", "stringify", "exportData", "createStorage", "KEY", "SESSION" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/number-sense-storage.js:";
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