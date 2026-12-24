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
                var n = void 0;
                var k = c;
                var m = [];
                var r, o, p, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 1:
                                throw l[j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 3:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]].call(n, l[j[++k]], l[j[++k]]);
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 7:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 8:
                                m.push(k + j[++k]);
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = "";
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 12:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 13:
                                return l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 22:
                                k += j[++k];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 24:
                                m.pop();
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(n, l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 31:
                                l[j[++k]] = null;
                                break;

                              case 32:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 34:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 37:
                                l[j[++k]] = n;
                                break;

                              case 38:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 39:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 40:
                                o = [];
                                for (p = j[++k]; p > 0; p--) o.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], o, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = r;
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 46:
                                l[j[++k]] = {};
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (m.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === m.length) {
                            throw i ? i(q, l, f) : q;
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

__TENCENT_CHAOS_VM("SjoOOCA6HgIiGiQAADgeGho4Vi4IAFAEACQEAlYqBAQ0BAZUBAgUMCQw5gEw6AEw5AEkMNIBMNwBMM4BRhQuOEYwFExG6gmuCwQQABoAQhIAELAPMCzeCxIQTAAWKDoAOBAoSDI4MrgB+AZIMigy6gmaET44SDI4MpwB3AYGSAAgFjQCCDQANBYUAgoSNBQWFAIMNBIUFhQCDhI0FBIUTAASKDoAPBASNBQoTBCbAW0SIBoAFiQCJCosJBYkAiYyLCQIECAqMhoQEhQ6ABYSAhQoFBIUEjQSXDYQKBQSHBIAKBASLhooEig6ABYSAhYQKBIWEgIGFBoSXhIUAjYUECgSBh4AFBQUJBRcFOwBFN4BJBTSARTGARTKAUQUXBIaFAYWABIWEgIYFDISFhICGhAUElAKFh5IRjoSpQQCNigQFBIaKBYyAhwQLDJMEPAEkgtKFBwSAjQuEjImFDQgJiZMJtwKaBQwJDDGATDeATDaASQw2gEw3gEw3AEkMFww3AEw6gEkMNoBMMQBMMoBTjDkATBcUiowHhoqJiIeAEwi2gwOXCAspQRMIsUE0AMSEggAQjoABjoAEgRIAB4AQhYALi4IKEwEAEYEAjwKFhICBhQuEiomFAJMJu0BhgwWFAISFAAUFD4kPpIBPtwBPuwBJD7CAT7YAT7SASQ+yAE+QD7mASQ+4AE+ygE+ygEkPsYBPtABPkAkPuwBPsIBPuQBJD7SAT7CAT7EASQ+2AE+ygE+dDQ+QBIwVABSRj4wFDBEMFw+RjAWMAIkRi4wUjA+RjpGFDACRhYoAhIoACgUECQQmgEQ0gEQ5gEkEOYBENIBENwBJBDOARBAEOYBJBDgARDKARDKASQQxgEQ0AEQQCQQ6AEQygEQ2gEkEOABENgBEMIBJBDoARDKARB0NBBAEhQ6AFISEBQ6FCgSAhQUKhoqGhBWFAgALAgCGgQALiIKFjICCDIAMhYkAgoqMiQWJAIMMiokFiQCDioyJBQkJCTcASTqASTaASQkxAEkygEk5AE8ICoyLCRMIKEIgwZcOAxGAhw4Ri4gAiAWRgIeFC5GEkZQADYwFC5GCkYwAExGNKcLCjIeBEwy9AWfBmB0zAH4AYgBaIABkAOkAQ48iAOOAyrGARZGAhYwLkYSRlAAFhQCBj5GFDY6MC4+DjggOh4CIhokAAA4HhoaOBI+KgAWMAIkFC4wIjA+FBYwEjA0ABYUAiY+LhQIFDAWPkgmFCbaA4sGUAAikAUEBhAAIlAEEhAiiQcCBhoAIhYiAigiACIUGCQYcBiEARhwJBhwGIoBGIgBJBhmGGQYhAEkGGAYhgEYZiQYYBhiGGgkGIwBGIoBGIgBJBiKARiKARhwJBhqGGYYaiQYbBhgGIwBJBiMARhgGHIkGGgYbBhcThjUARjmATogIhgGEgAgFiACKiAAIBIYAixcIh4eAi4UEAAiHhQSFAIwUAIQHsMFBA4iFB4eAjIUGgBAIh4UFAI2UAIaHqQDBgAiFB4AIBgiSiIaIhw0AiAuNCyhDhQyJDJcMuwBMt4BJDLSATLGATLKAUQyXCoUMhYyAiAgLDJSECogGhBYIgIiXEYMMAIkRjAWMAImFiwCJhQuMCA+FCAUPkBGMBQUAhwORhQmFAIiMCQAAEYUMBpGFCokKsYBKt4BKtoBJCraASreASrcASQqXCrcASrqASQq2gEqxAEqygEkKuQBKlwq2AEkKtIBKsIBKtwBNCrOARoqKB4IACgIAhAKFhgCABgAGBYcAgIwGBw2IjAYHkwi3QwmWiIeyAFMIpkRgwlMMrMBxw1MJvkC7QxMIiHtDFYkCAAYCAIiCARUFAQAEgoWFAAUKEQoXCAkKFIoIBgYICYCNAAgJiIIJhYoIBom", false)(64, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    }
}, [ "Number", "isInteger", void 0, "length", "Object", "prototype", "hasOwnProperty", "call", null, "Error", "split", "slice", "parts", "map", "audioKey", "indexOf", "key", "templateKey", "number", "quantity", "require", "module", "exports", "numberKey", "audioKeyForPart", "expandTemplate", "value", "sentence" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-sense/shared/speech-template.js:";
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