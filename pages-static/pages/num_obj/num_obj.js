try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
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
                var o, p, q, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 2:
                                k += j[++k];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 5:
                                l[j[++k]] = {};
                                break;

                              case 6:
                                l[j[++k]] = m;
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 9:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 10:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 11:
                                l[j[++k]] = j[++k];
                                break;

                              case 12:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 14:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                l[j[++k]] = m;
                                return l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 26:
                                return l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 32:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 35:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 37:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                k += j[++k];
                                break;

                              case 38:
                                l[j[++k]] = j[++k] + l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 40:
                                n.push(k + j[++k]);
                                break;

                              case 41:
                                n.pop();
                                break;

                              case 42:
                                p = [];
                                for (q = j[++k]; q > 0; q--) p.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], p, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 43:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = o;
                                throw l[j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = "";
                                break;

                              case 46:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]].call(m);
                                break;

                              case 48:
                                l[j[++k]] = o;
                                l[j[++k]] = l[j[++k]];
                                n.push(k + j[++k]);
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                break;
                            }
                        }
                    } catch (r) {
                        r = r;
                        if (n.length > 0) {
                            g = k;
                            f = [];
                        }
                        o = r;
                        f.push(k);
                        if (0 === n.length) {
                            throw i ? i(r, l, f) : r;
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

__TENCENT_CHAOS_VM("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", false)(2043, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "require", "getApp", "createNumObjEngine", "createNumberAudio", "Page", "ranges", "activeRangeIndex", "activeNumbers", "selectedNumber", "selectedImage", "objects", "emptySlots", "discoveredCount", "progressText", "progressPercent", "roundKey", "lastFeedback", "feedbackTone", "particles", "data", "engine", "globalData", "animalPic", "animalBasePath", "audio", "_syncState", void 0, "onLoad", "play", "onReady", "destroy", "onHide", "onUnload", "Number", "currentTarget", "dataset", "id", "selectRange", "tabSelect", "t", "selectNumber", "wx", "showToast", "title", "icon", "audioSrc", "_vibrate", "isNewNumber", "_createParticles", "number", "getnum", "length", "getState", "setData", "Math", "min", "max", "ceil", "push", "concat", "random", "left", "top", "delay", "vibrateShort", "type" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/num_obj/num_obj.js:";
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