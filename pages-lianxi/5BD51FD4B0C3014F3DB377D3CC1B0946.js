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
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                o.pop();
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 5:
                                k[i[++j]] = {};
                                break;

                              case 6:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 15:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(n, l);
                                break;

                              case 16:
                                k[i[++j]] = null;
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 22:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 25:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = "";
                                break;

                              case 29:
                                return k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 37:
                                throw k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = --k[i[++j]];
                                break;

                              case 39:
                                o.push(j + i[++j]);
                                break;

                              case 40:
                                j += i[++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 44:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 52:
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

                              case 53:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = n;
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 58:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 59:
                                k[i[++j]] = i[++j];
                                break;

                              case 60:
                                k[i[++j]] = q;
                                break;

                              case 61:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] - 0;
                                k[i[++j]] = ++k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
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

__TENCENT_CHAOS_VM("OExQkAwWpgF6chwCXhwAHCB+chgCYk4eGCQYfk4yGByUJXKuAQJSaKABrgEI1gFosCY4tgFQlCUmHggAHAgCKApyEgIWEgASciQCGCASJAYkAlByIgJSGhwiRCIkGjQaIBIiciICVCAcImQiGiA6IlpuMAZ6VAByUgIAEnpSClIGggECAjhOdE7GAU7SAU7kAXROxgFO2AFOygFeUoIBTjRuEnpSelJcblJSUmJcUmRuciYCFEJWJiJMXEIyTN4GvgpyUgIKElZSOFJmUvoBDnoSVlJcFhR6UnoUADJ6iB2CHgZ+pAEARhh+ZGJuGEQYcq4BAlJooAGuAQjWAWi+I3IqAh7KARoqdioEFN4BygEqXMoBjAHeATbKAQbKAQI0Bt4BngEAEhDeAVTKAd4B3gECNkjKAQIQygFeVN4BygFyygECOt4BVMoBLhDeAVRy3gECRMoBVN4BbN4BAka0Ad4BInbeAQByhgICFoYCAIYCctoBAkgshgLaAUTaASosKgo2gAK0Ad4B2gEQygFUctoBAkLeAVTaAS4Q3gFUFhD4ATIQhAi2GzJu0ASEHQZaAh5sEgIoJBJWFnwkXmRaJFDSEQYoFAByIAIAEiggCiAGEAICOBh0GOgBGPABGOgBNiAQGBgCBBAWAF4gGBA0EBIoIDggYBAgFgAgJBBwHjoeaAAWxggCLBAAFmgAFowPBiwcABZoBCQiFuISDiwSABY4FnQWRhZmFmZ0FmYWZhZmZhZmLCQAFjgWdBZGFsoBFmR0FmoWxgEWamYWxgEsIgAWchYCShYAFgYaAkwKGAYgAk52JgheGCAmBiYCVmgAINMHBF4YJiAGIAJqaAoQHBIkIibCGwxeGCAmXhYaGHAYOhg8Ek5wFmQSOBJ0EswBEuQBEsIBZhLGAXIWAgIkZBYwFhIkMhbwCIQHchICCFJWEjQSUlZcViwSEhL2ATBSEiwyUoUHhh0aXmhQJAISMgIYGngyGsIY3Bs4fjBufmRYbm4yboUH3QlIZgAmZmSCATRmasABcggcvAGCAcABMrwB/ArADgbaAQIcON4BdN4B4AHeAfAB3gFAdN4B5gHeAcIB3gHcAXTeAeYB3gFa3gHmAXTeAcoB3gHkAd4B0gFm3gHMAWS0ASLeARIgtAFU2gG0AbQBAio42gF02gHYAdoBygHaAcwBZtoB6AESINoBVLQB2gHaAQIsFiBsXlTaAWxy2gECLrQBVNoBctoBAgTeARraAUAgtAFU3gGMAYACUNIUHg5wvgE+SmBeTBguYmIYUBhyGAIUYkQYMmIGxBQGGEIAbE4CZn5O1gFkTlB+Bn6cAQA4ygEeDpABRE6wAdYBfsoBYhhwOjo6WlIwBlJUADpSWG6AATJupQOOFQbeAQIcONoBdNoB4AHaAfAB2gFAdNoB5gHaAcIB2gHcAXTaAeYB2gFa2gHmAXTaAcoB2gHkAdoB0gFm2gHMAWS0ASLaARLaAbQBVN4BtAG0AQIqON4BdN4BxgHeAcoB3gHcAXTeAegB3gHKAd4B5AES2gHeAVS0Ad4B3gECLAK0AcIBANoBtAFeVN4BtAFytAECLt4BVLQBQNoB3gFU+AE2gAIIENoB5hF4FkoWvAKkAqQBDHigASCsAqQBIMoBvAP2AowCmAEGVggADFQADEgAFmIKDBIALFQAEjgSLEgAEmgESFQSnAcAFjASSBIAXBJyJgIUQlYmIkxcQjJM3Qb9AhZO1gEEjAFOTE5OCNYBTtIWOCR0JMYBJNIBJOQBdCTGASTYASTKAXJaAgISZFowWiQSMlqrCwYGJAIcOFp0WuABWvABWkB0WuYBWsIBWtwBdFrmAVpaWuYBdFrKAVrkAVrSAWZazAFkElZaEloSQiQSEgIeciQCImJCJHIkAgQuZCQ0JGJCLnIuAiRiJC4WWmJeZBJiCHxamgUGFgIcOCR0JOABJPABJEB0JOYBJMIBJNwBdCTmASRaJOYBdCTKASTkASTSAWYkzAFkEhQkEiQSQhYSEgIechYCFhYAFnIuAiA+Fi5yLgIiYkIuclQCEBBkVDRUYkIQchACJGJUEHJeAiJUQi5yLgISWmQuNC5UQlpyagIkWi4QDi4+FmJabFoCJmJaVlxaLmIkWl5kEloIfCT8Ajh6ULkUPMoBoAGyARYaygE4ygF0ygHMAcoB5AHKAcIBZsoBxgFyhgICAioahgIwhgLKASoyhgLcBoQOMjzcEIkVehJwMhISEhZwEnJSAhQ0TlIiQHA0MkDLDKoCMrwBpgKrBQwQAAwcAAwSAAwkAAwiAE7nBgBQkw8WPIABMjzsD/kVEEIIAE4IAlYIBBZQCnIuAhYuAC5yEgIYJC4SbBICGhYSVjQSJC4WFhQSdhIAYnQScBJyUgIUNE5SIkBwNDJAiw5qJhYEABQEAiIKOCAGKBYAMCQgKFgkJDIkyREuFlp0cmICHhJkYlxaWhJ8Wgh0WssCcB46Hjp0bk5yyAFufk4mdk4EFBh+TlxOWBhQTgZOAmg4GHQY2gEY0gEYyAF0GMgBGNgBGMoBEmIYkAFOGC5CAGJwkAG+ASRiPlBKsAEWYNYBBl64AQByGAJkPKgBGDI8jQP3Az68AdYBDDK8AaUB9wg4UBpeaFAkAhIyAhgaeDIakAmqDHrKAbIB/gHKAcoBygEWsgHKAXKCAQIUjgGgAYIBIvQBsgGOATL0AaEF/gwQVAgAoAEIAowBCAQQgAIIBiIICGwIChD4AQgMngEEAMIBBAIWGApy2gECFtoBANoBcsoBAhgq2gHKAWzKAQIahgLKASI0ygEq2gGGAhZ8ygFIygEAsgHKAXKCAQIUjgGgAYIBIvQBsgGOATL0AcUG2gsGGBoAKH4YkAFE1gFsGAJmThjWAVxmfk4mZmSCATRmasABcggcvAGCAcABMrwBlQbRAgaGAgIcOCp0KuABKvABKkB0KuYBKsIBKtwBdCrmASpaKuYBdCrKASrkASrSAWYqzAFkygF8KhIuygFUhgLKAcoBAio4hgJ0hgLGAYYCygGGAtwBdIYC6AGGAsoBhgLkARIuhgJUygGGAoYCAiwWLmxeVIYCbHKGAgIeygEahgJ2KgQU2gHKASpcKowB2gHAASpyKgIu2gFUKnLKAQIQ3gEaygFsygECMLQBygF8bsoBgAK0AUBK2gFU3gHAAcoBckYCLsoBVCpyKgIS3gEaKmwqAjLaASp8ZCqAAtoBQErKAVTeAcABKgYqAjQSSmxUKmwqAjYC3gECOEreAV5UKt4Bct4BAjrKAVTeAS5KygFUcsoBAjzeAVTKAWzKAQI+2gHKASJktAGMAdoBDkreAVS0AYACcrQBAkDeAVS0AXKGAQIetAEahgJkhgKMAbQBbBYCPrQBygEibsoBhgK0AQ5K3gFUygGAAnLKAQJC3gFUygEuSt4BVAZgAjZI3gECSt4BXlQq3gFQUAZ6SABcenoshAF6LEgAenp6XIQBenp6Flx6ciYCFEJWJiJMXEIyTKsXyxMW3gGMAXK0AQIe2gEatAFc3gHeAdoBjAHeAVDNB3A6OjpyegIMUlZ6QnpcAg4SUlZ6FHJ6Ag5SEno4emZ6XjRuUhJ6FnhuWhgwBjhUAHJuAgA2OG4KXgZuAgI4enR6zAF65AF6wgFmesYBGl5uemgCEHoAGFB4elDNGJ8JMm6nH/8hXl4kGjQYNjheQnoUAmIYelx6ciYCFEJWJiJMXEIyTMsZ6xU43gF03gHGAd4B0gHeAeQBdN4BxgHeAdgB3gHKAXIqAgLKARoqMCreAcoBMir3H/EYBm5IAFxubixSbixIAG56blxSbm5uYlxuZFJyJgIUQlYmIkxcQjJM2xr7FhCQAQgAWAgC0AEIBBByCAYeCAioAQgKEKQBBAAaBAJCBAQmuAEEBpwBBAieAQpyGAJYTqgBGBagAU5yTgJaGKgBTnJOAlR+oAFObk4YfnZ+BBQYTn5cftABGLABfnJ+Alx6Hn4yer0liRFyGAJitgEeGFASOBpQnwMITGTVGUYYHLYBFmQYchgCCk6mARg4GGYYlpcBNH5OpgEYVBh+ABaAARgGGKQBAEZ+GKYBFiR+DH4AFkR+cn4CZG6oAX4ybrcZpyE6jAE4emZ6lpcBMG56LDJuryW3AwYYGgAofhiQASTWAWI0fsgBfnJ+AhQYRH4yGJ8MjR0=", false)(1380, [], {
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
}, [ "push", "t", "s", void 0, "charAt", "indexOf", "slice", "split", "n", "d", "length", "Math", "round", .78, "font", "w", "max", "measureText", "width", .4, 1.7, "textAlign", "fillStyle", "fillText", .92, .96, "strokeStyle", "lineWidth", .7, "beginPath", "moveTo", .08, "lineTo", "stroke", "arc", .72, "PI", "module", "exports", "cols", 3.4, "qpx", "ls", "rowHeight", "P", "rowH", "text", "String", null, "answer", "showAnswer", .25, "textBaseline", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/frac.js:";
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