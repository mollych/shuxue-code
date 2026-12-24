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
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                l.pop();
                                break;

                              case 1:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 3:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 4:
                                return k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = {};
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 13:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = q;
                                break;

                              case 23:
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

                              case 24:
                                k[i[++j]] = k[i[++j]] > k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = m;
                                return k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = "";
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 43:
                                k[i[++j]] = i[++j];
                                break;

                              case 44:
                                l.push(j + i[++j]);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 51:
                                throw k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 54:
                                j += i[++j];
                                break;

                              case 55:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p;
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

__TENCENT_CHAOS_VM("JiQIAB4IAjoEAFYSAk4+EgoSAh4qJBIaKv4XyAEiggKiA5IChgGMAcICoAK+AaoBwgGEAiAkGiY0TiokPBQCABQAFCQCAlIgFCRWMAI8OAIAOAA4JAIOYBY4JDwCEDwAPE4oEhooyAdACjICOlBIMhBUUEg6VEgIVFAyODYyOl42Nho2hgZAUChsggcqKgBKJiooAEQoChQCEjgmFERCRDgaQvYFxhVOMjpMMjI8JDI2OjJmClACNDJGUBBQMkYiPFAKUAI2MhhQZFA6PGIgMhhQClACODIgUDA2MkIaNsEByhRWNJgHbNcCTlAiIkBQSFBQTiJQCjQCEihGNEQmIigaJpMBoBBQlAFsgAsmGggAFAQAHgQCJiAEBBIEBhYUADwkAkAiFiQkHgAWHCAAJiIWGiQcPhwgAEIkEgAcHCROJhwGIAAcQBwcVHgqAE4CMiwyLEYsygEsZDIsaizGASxqDCzGAVxiLHhOLCwqADxOAkB4LE5OAhBgTgBOdAJEWCR0DnROWApYAkZOdFhQIAwgelBKDErOAQp+Akh+AH4gfn4gSlAgMiBAIHogQCSgAU50fiAKbgJGIKABWFBYMlhQWLYBWFYyWLgBWFpYrgMyWO4DWLoBWFIKfgJIfgB+IH5+WEpQWDJYQFhIWGIMWEAkSiCgAX5YQlgoAH5YNmhYfgQWflYAYngsSlh+TmZiQI4BjgEKeAJEmAEkeBqYAYkDrAkKMgI6UEgyEDJQSDoyPE46PDYkMu8EPBICABIAEjwCAlJGEjw8PDoAGiZEFgIgUjIaFlYWAFoaPDIWHiQWRhI+GjY+FtAMDiQ8KAoYAhI2JBgYGDYqYjYWOBgkGCAUMDYIGBQsCAAqAAYqACwmngEIAi4IBEwIBj4kCAgUXAgKnAEAAigAVgA+MAQAThIKPCwCKE5cLCwCCFJ0TixOOHQ8dAIAdAB0LAIaUk50LEZ4AhxieDh4TnRiBpwBAHg8eAIAeAB4ogECGlJieCxGTgIqdE44TmJ4dGR0ngFOBigAdDx0AgB0AHSaAQIaUk50LEYsAgZiLDgsTnRiHGJMLDoeYmIqAD4sAixQTjJO4AFO8AFOQDJO5gFOwgFO3AEyTuYBTlpO5gEyTsoBTuQBTtIBDE7MAWR0OE5cRHRiLHR0KgA+LAIuUGIyYtgBYsoBYswBDGLoAVxEYnQsYmIqAD4sAjBQdDJ02gF00gF0yAEydMgBdNgBdMoBTkR0HmIsdCZ0KgAsAjJiMABORGIedCxiLgBqMAY+qAEqADyIAQIQiAEAiAFiAiBSlAEkYhqUAV6nCiYYCABGCAJCCAQqUABOSFBQUEo6UFAAIlAKNAISKEY0RCYiKBomkQyiBSwSZhIOYogBlAFaLGqoAWIeToABLDwsAgAsACxiAhpSdCxiRmICPE5iOGJ0LE5kTi5iBlYATgpOAj5igAFOLggqKFacAU71CwJipgFigAFOJk4qAGICMnQwAFykAXROYnR0KgAKYgJATnRiUGIyYq7IAmKe/AJitPwHPiwoABZ4VgCkAU50Yix4PngqAAosAjZOeCxiLE54YgpOAjh4LE5ONngKeAJCmAFceBqYAbUJygdUYioAfgJKWDJYRlhyWHIyWHJYclhyDFhyXEpYYn5YWCoAPn4CTFZiAlxKYlh+YmIqAAp+Ak5YYn4oSlhiPlgqADxiAlB+WGJiKABkeGI2aGJ4BD54VgA+LAJSNCAsOKABeCAkSn5YYqABPqABKgAKYgJUfqABYmRingFMVlgGbiBYOBxYYiA+IFYAPpIBAlI0Yiw4LCBiJEp+oAFYLD4sKgAKWAJWfixYKEp+LE5mSkCOAY4BTlRICFRQMjhUMjpeVFQaVNUSHS4AEtYDBgYQABJQEjISRhJmEmYyEmYSZhJmDBJmBhoAEjwSAhQSABIeAhYSHD4WAhhWFAIeHBYUPhQCJi4CEBZsBB4cFBY+FgJYLgIaFPsLDB4cFhQeEh4cQBwcThJEIhASSBISTkQSChQCEjgmFERCRDgaQtsN9AEmEggAKggCLgQATiwKPCICACIAIjACGmo2IjA+AhwKHgIIMioeBDw+MjI2IjxOFDIuAi4y4xYEIDwyEio0MjwUPDIUPDICADIAMhgCGmo2MjAwAiIKNAIIIioeBB4wIiI2Mh5kHjwiCiICJDwqImQiHjwIIho28w+5FQg+JhIIACIIAiwIBE4QCi4AGlQETiYsCiQCDDQsJBo02ReJFUomKigARCgKFAISOCYUREJEOBpCuRBpGpgB+xPFBz4WCAA+EggCPCgCACgAKCQCAlIQKCRWJBA8FAIAFAAUIAIEahwUICACBgouAggeFi5uIiAeHB4SIgoaAggiFi4YLh4iYiIcFC4kLhAoJCIILgIQABoAWLMLAGyDBg==", false)(1665, [], {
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
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    }
}, [ "Math", "max", "floor", 1.2, "qpx", void 0, "wordColW", "ceil", "String", "length", "module", "exports", "cols", "round", 1.5, "questions", "text", .8, "ls", "rowHeight", "P", .6, "font", "textAlign", "textBaseline", "fillStyle", "charAt", "measureText", "width", "push", .9, "forEach", "fillText", "showAnswer", "answer", "replace", "RegExp", "strokeStyle", "lineWidth", "beginPath", "moveTo", .55, "lineTo", "stroke", "drawCell" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/word.js:";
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