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
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = q;
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = i[++j];
                                break;

                              case 14:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 15:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = {};
                                break;

                              case 16:
                                k[i[++j]] = {};
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 19:
                                n.pop();
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = "";
                                break;

                              case 22:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = i[++j];
                                break;

                              case 24:
                                k[i[++j]] = o;
                                break;

                              case 25:
                                return k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 28:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 30:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 32:
                                throw k[i[++j]];
                                break;

                              case 33:
                                j += i[++j];
                                break;

                              case 34:
                                n.push(j + i[++j]);
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(o, l);
                                break;

                              case 37:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 39:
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
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = n.pop();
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

__TENCENT_CHAOS_VM("EBhAGBoYPEKMBwgaCAACFAoEEgIuGBoSTgAS8gsCKB4YGhIyHgZkcJwCLPIBlgEGjgJIngKgApYDhgIKggHoAQQyAggyADIqNEo0qgE0nAE0lgFKNJwBNJ4BNK4BSjScATS+ATSGAUo0mAE0ngE0hgFKNJYBNL4BNKgBSjSyATSgATSKAQAcMjRAHDwcNAIKKjJKMsYBMtgBMt4BSjLGATLWATJaCjLsAUYyYhw0MjICDgQ0Agw0ADRQGjQsHDIaDhQAHBwaAhAqMkoyxgEy2AEy3gEKMsYBRjLWARwaMjICEgQaAgwaABoINCQAABYaND4cMhYWAhQaMgI+HBYyFgIWKjRKNOQBNMoBNMIBRjTIARwWNDQCGFIcNDI0IgAcBBwCGhwAHAQ0AhwyHDQsNBYCHjQWLk4KKhQiJBIWgAEEIhoyHDQWMhoELgIgNBYuLi4AHHgIJCAABEJAACIkQkxCHCI6IkICIkI0Fi4iCCIgAAQuQAA0Ii4SGEI0QvwBGBoIAEQIAj4EABgmBAI2BARABAYYIAQIQj4AHCYACCQ2ACo0SjTGATTeATTcAUo06AE0ygE03AEKNOgBSAgcJEQ0LkICFi4ELgIgNBYuLi4CJBgiHDQWLiQCOBwqHEocaBxgHGIEJAIMJAAkCC5AAAA0JC4kLhw0OC79Bs8CHBAARJMHJkLaAgIwGCA0FEICIjRCOEICJD40QjBCAiYqLkouUC5ALlJKLkAu7JcDLkBKLlAuQC5SCi5ACi6MyAJSNEIuFi4CKEJC+AEMIjhCDEIiMFI0LkIyNAYcCAAkADQkABwILggCBiwIBBIAHBQAHCIACCoEAAIoCiAcGjKgBjY0eBwyNDSiBjYyPBw0MjKkBjY0HhwyNDSmBjYyChw0MjKoBho0AlIcMjQ0EgAcCBwSAAQ0JAAyHDQ4MpMIhQkEGAIAGAAYKh5KHoIBHnAeakoeigEeZB5ySh5gHmgehAFKHmAehgEeZkoeYB5iHmhKHowBHoYBHooBSh5mHnAeaEoeYh5gHmZKHnAeYh5ySh6CAR5gHnJKHmgebB5cCh7UAQoe5gEAEhgeBB4CAhgSHjQQABgEGAIEGAAYCB4CBjwSFAIsTgIQGr0DBj4SFBoaAkROABT3CwJSEhoUUhgeEjASMhIIMggAPCwQAjAqIkoiltwDIr7SBCLE3QRKIpj8ByLW4QIissYCCiLslwNGIujXBCwQIiICMioQShDGARDYARDeAQoQxgFGENYBLCIQIgI2IEoURAI0SkQQEAIiBDQCIiQyED5KECQkAiQEOAIkLjIkUkokLj4sIkpKAj4cIgg8LlACOComSibEASbYASbCAQom3AFGJtYBLlAmNgI6GjoAUi42Og4iAC4uPAI4KjpKOugBOvABOugBUi5QOhYWAjwoKOyXAx4uFigiAi4uFBgCOC5QJkwCOhomAlIuNiY0IgQuLC4+AjguUDoWQgI8OjqMyAJSLhY6NCIGLj4sSiIiAkIcSgQ8LlICNCo6SjrcATrqATraAT4uRDoWAkAEUAIMUABQBCACIiYyEAAQUCYeLhYQSgAuLhROAjQuRDpIAkAEOgIMOgA6BB4CJEQyJFAkOkQuFiQ0SgIuUiwiSjIs", false)(453, [], {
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "deriveRandom", "module", "exports", "Error", "engineVersion", "String", "seed", "sectionId", "examId", "ruleVersion", "modeId", "modeVersion", "Array", "from", "length", "int", "hour", "minute", "text", "answer", void 0, "generate", "map", "title", "form", "kind", "face", "t", "bi", "s", "tokens", "expected", "blanks", "build" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/practice/service/clock.js:";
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