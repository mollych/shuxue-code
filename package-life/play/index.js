try { require("../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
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
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 5:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 8:
                                return k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 12:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 18:
                                k[i[++j]] = null;
                                break;

                              case 19:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = q;
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = i[++j] - k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = l;
                                break;

                              case 26:
                                j += i[++j];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = "";
                                break;

                              case 29:
                                throw k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 34:
                                o.push(j + i[++j]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 40:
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

                              case 41:
                                k[i[++j]] = {};
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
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
                                } catch (u) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 48:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 49:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 53:
                                o.pop();
                                break;

                              case 54:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = i[++j];
                                break;

                              case 57:
                                k[i[++j]] = i[++j] + k[i[++j]];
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

__TENCENT_CHAOS_VM("QiACPiIGIDwuIgYSEkIWAl4yNBZCFgJMGAYWQhYCDBIYFgAWMhIYFrwDtBkyYhBiLjQIAC4UCAJeKBQCNjIoQigCDigAKEI2AhASKDYSNjIScBIMRig2EjYiKBooEgISYCgSMhICFnA2UEIWAg4WABZCGAIUJhYYbBgmFiISJjYYchhkJmAoEhgYAhpCEgIOEgASQiYCGBYSJmwmFhIiEhY2JjAmZBYGKBgmKB4UChgCQhICCiASYgYYIDIgECBCFAIuKgYUQhQCMBooFD4iKgYaHCQkLhAIAC4gCAIgFAQAGgoiAkwuHBQAAiocECA2HipiBiIqQioCTiIGKnAqAGYeIgYqKipCFgIuEgYWQhYCMDI0FkIWAloYNBY+MBIGMhguLjY4OkIyAi4qBjJCMgIwNDgyODIOMmJCPAIyFDg8ADwyFCgSKgY0PEI8AjQ8ADxCNAI2Kjw0GjQUAjhCMgIsLAYyQjICIigsMkI+AjgyKBRiNBQyZhIqPDQ0NC4aBAAgIAQCFgoeGgBCKAJuEB4oLiggADgqaCrYASrSASrMAQ4qygFCLAIsIgYsQiwCIhwiLEIsAmQiHCwCLCgqIj4UEB4GLCwsHhYKEgI8GAAMHhggHgYSHkIeAj4SBh48IBIGEhIYVpwChgNIEgBIJgBIJABIMgBEEGo0wAYyLhAuKhw6HEIcAmQkZhw2NCQuJFgAFBAkZmRKQiQCUBwGJBokEgIiCCQSZhAcBiRCJAJcFGYkGBScBZACMiQQJBgizAHEBDIqcDQALDIQNCIqMiIiGCKoAaAEIBAEACIKHgJCQBoAIBocIGAGHiAgEABCHgJGGiAeZhwaIAYaGiROTBBaVCBSTjJiEGI2EApCMgIsGAYyQjICIhYYMjY0FkIWAlwwNBYYMJMKxQJwMgAcOhAyNP8FUAJQTq4DAEwQWlQgUk4yYhBiQiQCZhRmJBgUBvwCSCQGOBxoHMYBHNABHMoBJhzGARzWASQAHDgcaBzUARzeARzSAQ4c3AFOJAIcOBxoHMIBHNwBHOYBaBzuARzKARzkAU4kBBxCHAJoEiQcbBQSJGQYFKwBUCAcBAAeChQCQkAQACAQIiBgBhQgIBwAQhQCRhAgFGYiECAGEBBCJAJkEmYkWhA0EhAQEN4UnQwyEhAStAH0AvwCqAKEAmY2lAPYAooDsALoAogCxgECIBR0HI4CggMQUjo07QguVEQAQhICalpUEjYgBkISAlxSZhJCbAJcVmYSGFavBpoVGBRBnQEuEgQALhoSAEIUAj4QGhQEFBAaEBRCHAIAHAAcOCxoLFwsXCxeaCxcLFwsXmgsgAEsxAEswgFoLMQBLMoBLNgBaCxeLOQBLOoBaCzcASzoASzSAWgs2gEsygEsXmgs0AEsygEs2AFoLOABLMoBLOQBaCzmASxeLIIBaCzkASzkASzCAWgs8gEs0gEs3AFoLMYBLNgBLOoBaCzIASzKASzmAVQwHCxCLAIALAAsOBxoHFwcXBxeaByMARyGARxyaBxuHGAciAFoHG4cYhyEAWgcYByGARxmaBxgHGIcaGgcjAEcchyCAWgcjAEcYhxsaBxqHG4cbGgcbBxiHGRoHG4cYBxyaBxoHGwcXFYc1AEc5gEiLBw2LiJCIgICHC4iThIAHEIcAgQiLhxOJgAiQiICACIAIjgcaBxcHFwcXmgcXBxcHF5oHIwBHIQBHHJoHIgBHGIcbGgcjAEcYByEAWgcYByGARxmaBxgHGIcaGgcjAEcchyIAWgcjAEchAEcbmgcigEcjAEcbmgcZhyIARxmaBxqHGAccmgcaBxsHFxWHNQBHOYBLCIcQhwCBiIsHE4kACJCIgIAIgAiOBxoHFwcXBxeaBxcHFwcXmgcZBxoHIYBaBxuHGgchAFoHIwBHGYchAFoHGAchgEcZmgcYBxiHGhoHIwBHGgcZGgcggEcYhxkaBxmHIwBHGhoHHIchgEccmgcYhxiHHJoHGgcbBxcVhzUARzmASwiHE4yACxCLAIILAAsQhwCCiIsHBocHgIMcCgYYhweKFAAKKsVBCgeIiwcKDYYHkIeAh4eAB4aKBwCLBoiLAIiJBZgIiwWFgIkSCwGcCoCTiwAKnAQBE4sAhBwEAZOLAQQYCIWLCwCJmAiLBgsAigKFipgIiwWFgIqOCxiIhYsYigcIlwiAjoAHOoFACgiHFwcAkAAIuMQACgcIlwiAkQAHKkVACgiHFwcAkgCMiKHDAAoHCJcIgJKAjIcmw8AKCIcXBwCLgISIp8VBCgcIlwiAk4AHIoFAigiHFwcAjIAIvgIAigcIlwiAmAAHJEPACgiHFwcAmwEJjIi8AICKBwiXCICPgQyJBzDEwAoIhxcHAJyACL2BAAoHCJcIgJ2ABxEACgiHFQ0HigyKBAoQhgCTjIGGEIYAl4SNBhmMDIGEi4uNiIKQh4CLCYGHkIeAiIkJh42HCQaJB4COEIgAjgmHB5gJB4mJgJ0OB5oHtoBHt4BHsgBDh7KAQ4eekIWAjAsHBZKFh4sOCxoLEws2AEsygFoLOwBLMoBLNgBDix6Sh4WLEIsAlIsACxCFgJaEBwWVBYsEEoQHhYGJCYQJC5GCABIUABkWAQARAQCIgpOUAAGQhICVCRGEkISAlYcJBI2QhxCHAJiEkIcNmQSQhICWBxCEjZKHEIcAiwSBhxCHAIiJBIcNmYkQiQCXBxmJBgc4Ry9FTYQCDZACkI0AgwqEDQiIioAGCLxFPkULhYIADYUCkIgAlAiBiAaIBgCIkIkAkwmBiRuJCYWIBgkbC4iBiBCIAI8LgYgGC7BHskRNiAKQhwCLC4GHEIcAiIQLhw2IhAaEBwCOEIsAjguIhw4JGgkmPwHJIC4AiTutQRoJNLOAyS+1AMk9rQDFiTglQMkzO0CGC4kYBAcGBgCcDgcaBxeHOABHMIBaBzGARzWARzCAWgczgEcygEcWmgc2AEc0gEczAFoHMoBHF4c4AFoHNgBHMIBHPIBaBxeHNIBHNwBaBzIARzKARzwAWgcfhzaARzeAWgcyAEcygEcekIkAjAuIiRKJBwuOC5oLkwu2AEuygFoLuwBLsoBLtgBDi56ShwkLkIuAlIuAC5CJAJaKCIkVCQuKEooHCQGEBgoEEISAj4kBhI8ECQGYmIuEggANiwKQioCUioAKkIaAlQUEhpCGgJWMBQaQhoCWBQwGlQaKhRYFBoCNhwUQhQCLBoGFEIUAiIqGhQ2KCpCKgJaFCgqWiIcFCIiIocgoxpCEgJkJGYSAFY0JBhWwxnZGA==", false)(482, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    }
}, [ "require", "makeSet", "act", "voiceUrl", "Array", "from", "length", "Math", "PI", "n", "sin", "x", "cos", "y", void 0, "Page", null, "s", "rounds", "clockNumbers", "voiceFailed", "voiceState", "data", "start", "mode", "level", "wx", "setNavigationBarTitle", "title", "onLoad", "ready", "listen", "onReady", "hidden", "onShow", "stop", "onHide", "onUnload", "set", "showRound", "setData", "Number", "currentTarget", "dataset", "value", "challenge", "done", "round", "next", "action", "voice", "warn", "includes", "feedback", "interact", "hint", "path", "onShareAppMessage", "query", "onShareTimeline" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-life/play/index.js:";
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