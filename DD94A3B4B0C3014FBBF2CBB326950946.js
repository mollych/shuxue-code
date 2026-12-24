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
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 2:
                                l[j[++k]][j[++k]] = l[j[++k]];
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
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = r;
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 7:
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

                              case 8:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 9:
                                p.pop();
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = null;
                                break;

                              case 13:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 14:
                                l[j[++k]] = a(l[j[++k]]);
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 15:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = "";
                                break;

                              case 17:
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
                                } catch (w) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 21:
                                k += j[++k];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 23:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 25:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 29:
                                l[j[++k]] += String.fromCharCode(j[++k]);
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
                                } catch (x) {}
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                return l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = {};
                                break;

                              case 34:
                                throw l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 36:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 42:
                                p.push(k + j[++k]);
                                break;

                              case 43:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 44:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 45:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 47:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 48:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 50:
                                return l[j[++k]];
                                break;

                              case 51:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = j[++k];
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

__TENCENT_CHAOS_VM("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", false)(1842, [], {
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
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    }
}, [ "require", "createServerClock", "module", "exports", void 0, "send", "JSON", "stringify", "event", "data", "suspend", "start", "stop", "wx", "offAppHide", "offAppShow", null, "close", "url", "Object", "assign", "connectSocket", "id", "onAppShow", "onAppHide", "receive", "connect", "getSocketTask", "ready", "clockReady", "serverNow", "Date", "now", "emit", "bind", "createWSClient" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG game-room/core/ws-client.js:";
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