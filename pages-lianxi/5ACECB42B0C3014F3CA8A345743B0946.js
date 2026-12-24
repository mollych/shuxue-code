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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = {};
                                break;

                              case 3:
                                n.push(j + i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = i[++j];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 8:
                                k[i[++j]] = o;
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 10:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 12:
                                k[i[++j]] = null;
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 14:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 15:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                n.pop();
                                break;

                              case 20:
                                j += i[++j];
                                break;

                              case 21:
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

                              case 22:
                                throw k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 33:
                                k[i[++j]] = q;
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] - 0;
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 39:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 44:
                                return k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = "";
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 48:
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

__TENCENT_CHAOS_VM("FBAAFBoABvoPJijsAkxQAgAqFFBSPipMGgICICwaQCCgDPoRUowBoANMngECONAD7gKeAQyMAYwB0AM0oAOMAbQCoAOsAbQCjhW6FAAUCAAgKggCGAQAIAoAJhgAVBomFCpSFhpMEgIOEgASTBoCGDASGlIyFkwaAho2FBpANvoMlBgEvgNS7gK+A0y6AwIaigLuAroDQIoCrAqKCkyeAQIw0AP6Ap4BLljQA/oCTNADAjKeAfoC0ANE0AOOAiqMAZYB0AMKWJ4B+gKMAWhMjAECNJ4B+gKMAUSMAY4CKtADlgGMAQyMAWicAQpYngH6AtADjAFMjAECNtAD+gKMAS5Y0AP6AijIFioAErgFBCIQABJcEhYSRhJmEmYWEmYSZhJmHBJmIhoAEkwSAhQSABIAHgIWBBwAFgIACBQEPBwWFBQCHioCEBaPAwQ8HBQWFgJUKgQQGhSYDAxgHBYUYBIeHBAcWBwg0AMCKowB2AEA8gGMAWD6AtADjAFcjAEWjAHmAYwB6gGMAcgBFowB3gGMAdYBjAHqAUzQAwIIngHuAtADAvIBjAGeAUDyAa4GzAYIQBIoog5E7AIknAP2AuwCIlLMAfYCGvYCpALMAVJu9gIa9gLuAcwBUsAB9gJE9gIiKuwClgH2Agj2AgRKNCr2Aj6eAewCNJQCngFEngEkKjRongFKngEq9gI+9gI0ngFS9gIOzgFuAEDOAfgMxg/SAowBIqoDrAEkiAFC8AGCAcoDKgBQAgpMHgIEIiweSCZQIiikAlKeAZQDTOwCAjqMAe4C7AIMngGeAYwBNJQDngF2lAOcA3b+DPoPAJ4BAiwAjAECPGD6Ap4BjAEIjAEANKADjAG0AqADrAG0AsIO7g1S7gK+A0y6AwIaigLuAroDQIoCzgSsBCA0Ak7sAtgBANQD7AJg+gI07AJS3gL6AkzsAgJQhgHeAuwCTKQDAlKkAwCkAxjsAjg07AJuQDTeBPQCUsoCkgJAygLYAYwEFLwBACjiBCAUCAAsCAISCkweAgBIFB5ASJYCngEI7AIAXiLsAiAinAMg3wPkAlIWJkweAg4eAB5MIgIQUB4iEiI2GEocIkYKIlAeHBZYIiCMAQIs7AICPpID7AJg+gKMAewCTOwCAkCMAfoC7AIeCJYBaHCcAZIDjAH6AiiCDUBI6QmQBgD2AgJOXJ4BFp4BRp4BygGeAWQWngFqngHGAZ4Bak6eAcYBNJ4B+gL2Ap4BTJ4BAlD2AvoCngFMngECUp4BAJ4BUOwCngHAATT2AvoC7AKUAlLKAjQoxgFMHgIAUBQeVkhQAEBI9wqCBVIQblDWAqQDENQDhgHeAtYClAJSygLUAyiGAUyeAQI4jAHuAp4BVvIBjAEAQPIByAbsCUDyAcAG5AlG7AIkZuwC7ALsAl4k7AKwAySsAbADjwP6DQiKAhJSrAGKAkzkAQIGXO4C5AFAXP4EwAlSrAGKAkzkAQIGXO4C5AFAXOIEpAlG7AIi4AHsAuwC7AJeIuwCICKcAyC7B3dKJCA+UjYkTCgCBkAUKEBAwAbpB1wQUNYCpAMQ1AOGAd4C1gKUAlLKAtQDKGFS7gG8AUzsAgIojAG4AewCUpICjAEAjAECKlzsAhbsAkbsAsQB7AJwFuwCxAHsAsoB7ALGAU7sAmiuA+wC+gKMAewCIOwCAiyMAQIurgOMAWD6AuwCjAEIjAEANLICjAHwArICrAHwAmTuBkDOAf0FzQYUyAIAUqQCyAJMygMCJrwB2ALKA0C8AacBkQZIGjI2NiYaGDAaMBImTCYCHDQqJgwmGjRYJkyMAQIw7AL6AowBLp4C7AL6AkzsAgIyjAH6AuwCROwCsgIqngFo7AIKngKMAfoClgGeAUyeAQI0jAH6Ap4BDJ4BlgFwROwCsgIq0ANo7AIKngKMAfoCngHQA0zQAwI2ngH6AtADLp4CngH6AijuAkISLBIIKgRSPipMGgICICwaQCDRA4gCJPoCCADSAggCigEIBCRICAbYAggIuAEICiC0AQQA2AEEAmQKTJ4BAiDsArgBngFSdOwCTOwCAiK+A7gB7AJAvgPVCbcPUpwDXADsArQBAFSeAewC7gJ0UiqeAUieASqcA1JwngFIngEqrAFSnAGeATqeAUhwCOwCBEqMAZ4B7AI+7ALSAowBlgHsAjbsAooBDFJo7AJM7AICJMgC2ALsAkDIAowB5QNMjAECOp4B7gKMAVbyAZ4BAEDyAaML7QgIUDxMHgIEIiweSCBQIkokID5SNiRMKAIGQBQoQEBK3w1GjAGyAogBjAGMAYwBNLICjAHwArICrAHwAo0E/AFAzgGsAvMEUqQCyAJMygMCJrwB2ALKA0C8AZMG/QpSRkBcIhYi0AEi6gEi3AEWIsgBIuQBIsoBHCLIAUxQAggeFFACUCIeQFDBDfwFTJ4BAjCMAfoCngEu7AGMAfoCTIwBAjKeAfoCjAFEjAGUAyrsApYBjAEK7AGeAfoC7AJoTOwCAjSeAfoC7AJE7AKUAyqMAZYB7AIM7AJonAEK7AGeAfoCjAHsAkzsAgI2jAH6AuwCLuwBjAH6AiirDgieAQA0jgKeAZYDjgKcA5YDoxPlEAieAQA0lAOeAXaUA5wDdrEBygFA8gGxDvsLDs4BwAEAWs4BzgFAzgGrDfsNCFwSKMkEGPYCOM4B9gJuQM4BLc0HTIwBAjDQA/oCjAEuwgPQA/oCTNADAjKMAfoC0ANE0AOgAyqeAWjQAwrCA4wB+gKWAZ4BTJ4BAjSMAfoCngEMngGWAXBE0AOgAyrsAmjQAwrCA4wB+gKeAewCTOwCAjaeAfoC7AIuwgOeAfoCKLsWTIwBAg6MAQCMAUzsAgJCngGMAewCCOwCDkzQAwIO0AMA0ANMNAIY+gHQAzQANAJESPYCNCowNPoB0AP2Agr2Ap4BjAHsAjRS4gL2AgD2AgJGXDQWNOABNPABNEAWNOYBNMIBNNwBFjTmATRaNOYBFjTKATTkATTSARw0zAEM7ALiAjQysgHsAvoC9gLsAgDsAgJIXPYCFvYCxgH2AsoB9gLcARb2AugB9gLKAfYC5AEysgH2AvoC7AL2AgD2AgJKXOwCFuwC2gHsAtIB7ALIARbsAsgB7ALYAewCygEysgHsAvoC9gLsAgjsAgBeJOwCsAMkrAGwA9kQMEaeAY4CMp4BngGeATSOAp4BlgOOApwDlgPnF6kVCDYSKKELEDRYNAAiAgxMUAIEHixQSCYiHiiZEQ==", false)(-1, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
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
    }
}, [ "cols", "contentW", "qpx", "gridCols", "gridKind", 2.4, 2.2, "Math", "min", void 0, "module", "exports", "round", "gridRows", "ls", "rowHeight", "P", "sec", "cells", "full", "showAnswer", "strokeStyle", "lineWidth", .8, "beginPath", "moveTo", "lineTo", "stroke", "blockRows", "blockCols", 1.6, 1.4, "strokeRect", "max", .52, "font", "textAlign", "textBaseline", null, "fillStyle", "fillText", "String", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/grid.js:";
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