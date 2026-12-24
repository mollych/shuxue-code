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
                                k += j[++k];
                                break;

                              case 1:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 2:
                                l[j[++k]] = j[++k];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]][j[++k]];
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
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = -l[j[++k]];
                                break;

                              case 6:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(o, m);
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 13:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 15:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 19:
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 20:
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

                              case 21:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = o;
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 28:
                                p.push(k + j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] >>> j[++k];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = "";
                                break;

                              case 34:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 37:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 38:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 42:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 43:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 44:
                                p.pop();
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 46:
                                l[j[++k]] = null;
                                break;

                              case 47:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 49:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 50:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 51:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = r;
                                break;

                              case 54:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 55:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 56:
                                throw l[j[++k]];
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 58:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 59:
                                l[j[++k]] = {};
                                break;

                              case 60:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 61:
                                return l[j[++k]];
                                break;

                              case 62:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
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

__TENCENT_CHAOS_VM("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", false)(627, [], {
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
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "Date", "now", "toString", "Math", "random", "slice", void 0, "require", "Engine", "makeQuestion", "questionKey", "nextQuestion", "module", "exports", "version", "game", "index", "seed", "recent", "sessionId", "ownerToken", "engine", "snapshot", "savedAt", "loadSession", "state", "done", "recordQuestion", "q", "level", "finished", "completeSession", "clearSession", "saveSession", "getGame", "Error", "rounds", "getStorageSync", "get", "setStorageSync", "set", "removeStorageSync", "remove", "createStorage", null, "length", "resume", "Number", "isInteger", "restore", "id", "Array", "isArray", "filter", "push", "open", "save", "imul", 2654435761, "next", "load", "settings", "saveSettings", "configure", "createSceneProgress" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/shared/scene-progress.js:";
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