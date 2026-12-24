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
                var l = void 0;
                var j = b;
                var m = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] = l;
                                break;

                              case 2:
                                k[i[++j]] = i[++j];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 7:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 8:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 9:
                                throw k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 13:
                                m.pop();
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 16:
                                k[i[++j]] = "";
                                break;

                              case 17:
                                j += i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 23:
                                m.push(j + i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 28:
                                return k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 30:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 32:
                                n = [];
                                for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], n, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] = q;
                                break;

                              case 39:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 40:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 41:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = {};
                                break;

                              case 44:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 46:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (m.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = m.pop();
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

__TENCENT_CHAOS_VM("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", false)(35, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    }
}, [ "Number", "Math", "floor", "split", "map", void 0, "join", "replace", "RegExp", "require", "module", "exports", "String", "trim", "spokenText", "identity", "match", "value", "slice", "length", "find", "Boolean", "push", "apply", "s", "n", "done", "f", "e", "pieces" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/engine/read-prompt.js:";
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