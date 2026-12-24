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
                var o = [];
                var q, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 1:
                                l[j[++k]] = "";
                                break;

                              case 2:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = q;
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 5:
                                throw l[j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 10:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 16:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 17:
                                l[j[++k]] = null;
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 19:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 20:
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 22:
                                return l[j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 24:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 28:
                                o.pop();
                                break;

                              case 29:
                                l[j[++k]] = p;
                                break;

                              case 30:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 31:
                                k += j[++k];
                                break;

                              case 32:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 33:
                                l[j[++k]] = q;
                                l[j[++k]] = l[j[++k]];
                                o.push(k + j[++k]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 37:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 39:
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

                              case 40:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 44:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 45:
                                o.push(k + j[++k]);
                                break;

                              case 46:
                                l[j[++k]] = {};
                                break;

                              case 47:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 48:
                                l[j[++k]] = j[++k];
                                break;

                              case 49:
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
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 51:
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
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;
                            }
                        }
                    } catch (r) {
                        r = r;
                        if (o.length > 0) {
                            g = k;
                            f = [];
                        }
                        q = r;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(r, l, f) : r;
                        }
                        k = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(1264, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "Number", "isInteger", void 0, "stop", "destroy", "api", "wx", null, "cache", "settings", "sound", "voice", "queue", "dead", "watchdog", "generation", "fx", "createInnerAudioContext", "volume", .72, .26, "onEnded", "_next", "onError", "require", "audioUrl", "createAudioCache", "prototype", "configure", "clearTimeout", "shift", "src", "setTimeout", "play", "read", "pause", "Array", "isArray", "forEach", "concat", "preparePulse", "resolve", "peek", "module", "exports", "Audio", "numberParts" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/services/audio.js:";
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