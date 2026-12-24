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
                var p = void 0;
                var j = b;
                var l = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                j += i[++j];
                                break;

                              case 1:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = p;
                                break;

                              case 3:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = q;
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(p, k[i[++j]]);
                                break;

                              case 7:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 8:
                                throw k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 10:
                                k[i[++j]] = {};
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 13:
                                l.pop();
                                break;

                              case 14:
                                return k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], m, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = "";
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                l.push(j + i[++j]);
                                break;
                            }
                        }
                    } catch (o) {
                        o = o;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = o;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(o, k, e) : o;
                        }
                        j = l.pop();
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

__TENCENT_CHAOS_VM("GBICABIAEiYeEh5oHoYBHm4SHoQBHowBHoYBEh5uHmwehAESHmAehgEeZhIeYB5iHmgSHowBHmQeggESHmIeiAEechIeaB5uHmISHmQehAEeZBIeah5gHnISHmgebB5cBh7UAQYe5gEMIBIeHhAAIBQgFh4CAiYSEhLgARLCARLOARISygES5gESWhIS5gES6AESwgESEugBEtIBEsYBKiAeEhYSAgQmHhIe4AEewgEexgESHtYBHsIBHs4BEh7KAR5aHtgBEh7SAR7MAR7KASogEh4eGgAgGCACBiAAIBYeAggUEhYWAhQiBBAaFBwEKhIWFCogHhIEEhwSLCwIACgIAiwQBAASBAIKIgoYNAIKNAA0GDgCDBg0OBg4Ag40GDgYOAIQGDQ4FjgQACAmGDQ4LA4mBugCGCYQADgmLAowOBg4Ago4ADgYJgIMGDgmGCYCDjgYJhgmAhAYOCYgJhg4MCgOJiQGJhYcFgIQAAIaAC70ARoApQUmJhIm0AEm6AEm6AESJuABJuYBJnQSJl4mXibGARImyAEm3AEmXBIm3AEmxAEm6gESJuoBJlwm3AESJsoBJugBJl4SJuYBJtABJuoBEibOASbCASbcAQYmXhgYEgA4GCwoGCY4JjgGOF4oJhg4JDgwKCgYJjgmOBI4XDjaATjgAQY4ZigWGDgcFiYmHCYIEhASaLwBwgPuA94CugM6TgiSA64CggLCAQagAYYBjAIqwgLIA7oD3gPOAQ==", false)(328, [], {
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
    }
}, [ "require", "measure", "life", "module", "exports", "Object", "prototype", "hasOwnProperty", "call", void 0, "voiceUrl" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG config/qimeng-voice.js:";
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