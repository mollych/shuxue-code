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
            return function q() {
                var k = [ d, g, c, this, arguments, q, i, 0 ];
                var r = void 0;
                var j = b;
                var l = [];
                var p, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                return k[i[++j]];
                                break;

                              case 1:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] >= i[++j];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 5:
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
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 7:
                                k[i[++j]] = i[++j];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = i[++j] - k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 10:
                                k[i[++j]] = r;
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] - 0;
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 13:
                                k[i[++j]] = p;
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                j += i[++j];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < i[++j];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 18:
                                l.push(j + i[++j]);
                                break;

                              case 19:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = {};
                                break;

                              case 21:
                                l.pop();
                                break;

                              case 22:
                                throw k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = --k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 25:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 27:
                                k[i[++j]] = i[++j] - k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 33:
                                j += i[++j];
                                break;

                              case 34:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;
                            }
                        }
                    } catch (o) {
                        o = o;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        p = o;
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

__TENCENT_CHAOS_VM("ICAKOgBiOg46AiI2Omg2FGiADZQIACggIgo6ABY6DjoKIhA6GhAWGrwF/gMWLkRQLi4uIkQuTEQoTMQDxgcWTCAYTExMIiBMMiAmMq4MqA0yNAIYNDZIDDJCGEhCwAemCCAsCigASigOKAoiJigSJhYSxgiWBxY6Lig6OjoYLjoeLhAezArSBBYoED4oKCgQEChEFiYeEEQCHrIBigSgAn4IzAKmASyEA8gBiAGiAtgDHOYBEMYBRLwCTJwBFhokGBoaGhgkGhwkQByqBCYWEEoWEBAQIkoQHkoUHrgIiwIWGkAmGhoaIkAaREAMRLYN9QIgKgomADomDiYWIhQmPBQqPO4M8AYeKCYQBiAoKAIERkooKCg4LgIGKC4mLgIIRDg4ViguODg4AgooOBA4AgwcKDggQkZKKLcCMi4mNC4SFjQSAhbWA/EDABYeYkQ0BhBiYgIELkJiKGo4VAIGalREPAIIREpKVmo8SjhYAgpqWDQeAgwmah4QPjYuQmowaAIEakJiKGI4QAIGYlQ0OgIIJmI8Sjg4AgpiWEQqAgwcYh4QNmpCYqIMMjoCLjpGHi4QAh6gBiYWKCYkKCgoIiYoEiYWEtoDqgIWOhA8Ojo6IhA6GhAWGlORAiA0ChoAKBoOGgQiQBpEQAxE0gnZBkgaQCQGQhoaAgQqKBooGjgWAgYaFkAWAghELi5aGhYuOC4CChouJC4CDBwaLkISKigapwUAOhoaLBoWJhQ0JiYmIhQmPBQqPJ4IoAIeLkQ0NGIuKAJi3QP8CQBCAGIWJh5KJiYmCB4mQCAUFEYiHiACItgBZQBKHjQyGAYaNDQCBEY6NCg0ODACBjQwMjACCEQiIlY0MCI4IgIKNCIYIgIMHDQiGiRGOjS0BBY0Mj40NDQiMjRKMgxK1wj7ASAkCi4AQi4OLgIiRC5MRChM3wXdATIoAhAoNkQWJh4QRB7jBosEADpIJhQeBjYmJgIEEjomKCY4OAIGJjgUOAIIRBwcWiY4HDgcAgomHB4cAgwcJhw2GhI6JuECHjo2VgQQOhYCEL4FbEgQIEoGOBAQAgRMLhAoEDhGAgYQRiBGAghEIiJaEEYiOCICChAiSiICDBwQIjgwTC4QtQkWOlZgOjo6IlY6LFYULJcBggJIOhAuBhg6OgIEJBY6KDo4LAIGOiwQLAIIRDg4WjosODg4Ago6OC44AgwcOjgYNiQWOskLDjoCIlY6LFYULJUChAFATCAUOhBMAiJKEB5KFB6fAuMMIBIKNAA6NA40AiIyNEoyDErpDI0GFjQYEDQ0NBAYNEgMMkIYSAJCuQXTBCS5BipCJgAuFjo2Ijo6OiI2Omg2FGivAZsGMBoCABoAGjwYAgIoHAoWAhAAEKEBABwWEAoQAhIAFrEIABwQFgoWAhQAEPkNABwWEAoQAhYAFpMPABwQFgoWAhgAEOUFABwWEAoQAhoAFukPABwQFgoWAhwAEN0MABwWEAoQAh4AFrgCABwQFiYaGBwUHAAcMiYCHiZAIBQURiIeIAIilQbTCDIaAiQaRhwkQAIc3wnjDR4QNlYGVBAQAgQ6YhAoMDhkAgYwZDZmAghESEhWMGZIOEQCCjBEVhQCDCYwFFQ+HjpiMDBeAgQwYhAoEDgaAgYQZFYcAggmEGZIOCoCChBENlgCDBwQFFQeMGIQiQYILjQMYC4uLi4INC4SFjQSAhavCvcRIDoKTAAuTA5MFiIgTDIgJjK1BbsE", false)(915, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    }
}, [ "module", "exports", "push", "firstnum", "symbol", "secondnum", "result", void 0, "addInFive", "subtractionInFive", "addInTen", "subtractionInTen", "addInTwenty_bujinwei", "addInTwenty_jinwei", "subtractionInTwenty_butuiwei", "subtractionInTwenty_tuiwei" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/topics.js:";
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