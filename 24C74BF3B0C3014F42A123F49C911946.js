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
                var n = void 0;
                var j = b;
                var o = [];
                var p, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                k[i[++j]] = {};
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]][i[++j]] = k[i[++j]];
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
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = p;
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 7:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = "";
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 22:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 24:
                                o.push(j + i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 31:
                                throw k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 33:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 37:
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

                              case 38:
                                k[i[++j]] = p;
                                k[i[++j]] = k[i[++j]];
                                o.push(j + i[++j]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 42:
                                k[i[++j]] = delete k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 44:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = null;
                                break;

                              case 46:
                                return k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 48:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 50:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = i[++j];
                                break;

                              case 52:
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
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 53:
                                o.pop();
                                break;

                              case 54:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(n);
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 57:
                                j += i[++j];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        p = q;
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

__TENCENT_CHAOS_VM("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", false)(453, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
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
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "audio", null, "clearTimeout", "audioTimer", "stop", "destroy", void 0, "soundRequest", "task", "abort", "data", "voiceState", "setData", "wx", "createInnerAudioContext", "obeyMuteSwitch", "Date", "now", "onError", "onPlay", "onEnded", "currentTime", "setTimeout", "src", "play", "hidden", "hintFiles", "Object", "create", "voiceFailed", "downloadFile", "loaded", "statusCode", "tempFilePath", "url", "timeout", "success", "fail", "module", "exports", "hint", "Math", "floor", "random", "feedback" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/hands-on-audio.js:";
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