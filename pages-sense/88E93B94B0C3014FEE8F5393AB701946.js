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
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 2:
                                o.pop();
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 5:
                                o.push(k + j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 10:
                                l[j[++k]] = q;
                                break;

                              case 11:
                                throw l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                o.push(k + j[++k]);
                                break;

                              case 15:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 16:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 17:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 18:
                                k += j[++k];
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
                                } catch (u) {}
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 23:
                                l[j[++k]] = p;
                                break;

                              case 24:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]].call(p);
                                break;

                              case 26:
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = null;
                                break;

                              case 28:
                                l[j[++k]] = -l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(p);
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 33:
                                l[j[++k]] = j[++k];
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 37:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 38:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 39:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 41:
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
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 43:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 47:
                                l[j[++k]] = "";
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 49:
                                return l[j[++k]];
                                break;

                              case 50:
                                l[j[++k]] = {};
                                break;

                              case 51:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 55:
                                l[j[++k]] = q;
                                l[j[++k]] = l[j[++k]];
                                o.push(k + j[++k]);
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 58:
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

__TENCENT_CHAOS_VM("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", false)(2858, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    }
}, [ "require", "audioUrl", "expandTemplate", "length", void 0, "prefix", "voicePrefix", "voice", "numberPrefix", "number", "effectPrefix", "effect", "api", "wx", null, "sound", "voiceEnabled", "destroyed", "token", "createInnerAudioContext", "volume", .31, "obeyMuteSwitch", "key", "stop", "value", "suspended", "clearTimeout", "watchdog", "destroy", "_release", "_enabled", .8, "onPlay", "onEnded", "onError", "setTimeout", "src", "play", "wordListener", "onWord", "_play", "onDone", "_speak", "map", "audioKey", "some", "Number", "isInteger", "module", "exports", "SceneAudio" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/shared/scene-audio.js:";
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