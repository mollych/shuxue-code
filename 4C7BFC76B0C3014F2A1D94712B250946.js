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
        var a = function a(b, c, d, g, h) {
            return function n() {
                var j = [ d, g, c, this, arguments, n, i, 0 ];
                var o = void 0;
                var a = b;
                var k = [];
                var m, p, q, r;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++a]) {
                              case 0:
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;

                              case 1:
                                k.pop();
                                break;

                              case 2:
                                j[i[++a]] = o;
                                break;

                              case 3:
                                return j[i[++a]];
                                break;

                              case 4:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                break;

                              case 5:
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;

                              case 6:
                                j[i[++a]] = m;
                                break;

                              case 7:
                                j[i[++a]] = j[i[++a]][i[++a]];
                                j[i[++a]] = {};
                                j[i[++a]] = j[i[++a]][i[++a]];
                                break;

                              case 8:
                                j[i[++a]] = j[i[++a]][i[++a]];
                                break;

                              case 9:
                                j[i[++a]] = {};
                                break;

                              case 10:
                                j[i[++a]] = j[i[++a]][j[i[++a]]];
                                break;

                              case 11:
                                a += i[++a];
                                break;

                              case 12:
                                throw j[i[++a]];
                                break;

                              case 13:
                                j[i[++a]] = "";
                                break;

                              case 14:
                                k.push(a + i[++a]);
                                break;

                              case 15:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;
                            }
                        }
                    } catch (l) {
                        l = l;
                        if (k.length > 0) {
                            f = a;
                            e = [];
                        }
                        m = l;
                        e.push(a);
                        if (0 === k.length) {
                            throw h ? h(l, j, e) : l;
                        }
                        a = k.pop();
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

__TENCENT_CHAOS_VM("ECACABQgACAOHAICJCICHBIaEB4CBBoYCBhsGMoBGGQIGMwBGMQBGMQBCBhwGMgBGGgIGMYBGHIYYggYZhhoGGYIGGgYahhmCBhmGGAYygEIGGQYwgEYYggYYBhoGHIIGGQYZhhuHhhmGGYaHhgQGAIGGhAIEGAQyAEQbAgQxAEQxgEQzAEIEGwQYBBoCBDIARBiEGIIEHAQzAEQaggQyAEQzAEQYAgQxAEQxgEQbAgQygEQxAEQYggQbhDMARDMAQgQaBDEARBmHhBgEG4aGBAQEAIIGhgIGGQYaBhkCBhiGGIYcAgYaBjEARhiCBhoGHAYYAgYyAEYxAEYbggYchjGARhqCBhyGHAYxAEIGGIYZBhsCBhuGGAYxgEIGMwBGMwBGMYBHhhoGMYBGhAYEBgCChoQCBDCARBoEMQBCBBsEGAQaggQcBDGARBoCBDMARDIARBiCBBkEHAQyAEIEGYQwgEQygEIEGwQbBBiCBBqEMoBEMYBCBDEARDCARByCBBkEMIBEGgeEGYQxAEaGBAQEAIMGhgIGGIYZBhqCBjMARjKARjMAQgYxgEYyAEYxAEIGHIYxgEYZAgYZhjIARhmCBhuGMwBGMoBCBjEARjGARhmCBhyGMgBGHAIGMIBGGoYaAgYyAEYcBhgHhjCARhoGhAYEBgCDhoQCBBkEGAQwgEIEGIQbhBmCBDCARBsEMwBCBBiEGYQbAgQZhBoEMoBCBBiEHAQZggQcBBgEMYBCBByEHAQcAgQahBkEGYIEMwBEHIQaB4QaBDKARoYEBAQAhAaGAgYYhjGARjGAQgYchjGARhqCBjIARjKARhoCBjKARhkGGgIGGwYYBhuCBhsGGwYxgEIGGoYcBjKAQgYwgEYxAEYaggYxAEYZBhqCBhiGGoYyAEeGMgBGMgBGhAYEBgCEhoQCBBiEMIBEMoBCBDEARBoEMwBCBDIARDIARBgCBByEGwQZAgQahBqEHIIEMgBEMgBEMoBCBDMARBoEMYBCBBsEMYBEMwBCBDEARBiEMgBCBBuEGoQbh4QbBDKARoYEBAQAhQaGAgYwgEYZBhiCBjEARjCARjCAQgYbhhyGHIIGMwBGGIYzAEIGGAYchjCAQgYahhmGHIIGGwYbBhqCBjGARhsGMgBCBjKARjMARhyCBjEARjGARjCAR4YYBhgGhAYEBgCFhoQCBBgEGgQxAEIEHAQZhBoCBDKARDKARBoCBBoEGAQxAEIEGoQZhBwCBBiEGQQbggQbhBoEMoBCBBsEHAQbggQbhBqEGQIEGwQbhBqHhBiEHIaGBAQEAIYGhgIGMwBGGAYcggYchhoGGwIGGgYZhhuCBjEARhqGHIIGMwBGMQBGGoIGGIYxAEYxgEIGGoYZBjKAQgYcBhiGGoIGGIYZBhuCBhuGMgBGGYeGHAYchoQGBAYAhoaEAgQZhBqEGgIEMQBEGoQYAgQzAEQzAEQbggQyAEQYhBoCBBgEMwBEGIIEMQBEMoBEGoIEGYQahByCBBmEMwBEMIBCBBkEGIQyAEIEMYBEGgQaB4QZhDEARoYEAAkIhoOGgJgIhACHhoYCBhwGHAYbAgYwgEYYhjMAQgYYBhgGGwIGMQBGMoBGMIBCBhmGGAYbggYxgEYzAEYygEIGHIYxgEYzAEIGMgBGMoBGG4IGGoYYBjGAQgYbBjIARhsHhjMARjCASIQGBAYAiAaEAgQxgEQxgEQzAEIEGIQaBDCAQgQaBBuEMwBCBBkEHIQcAgQbhBoEMoBCBBwEGQQcAgQYBByEGIIEHIQchBqCBDCARDEARDMAQgQxAEQygEQZB4QcBBqIhgQEBACIhoYCBjGARhiGMgBCBhyGGQYaAgYZBhuGGwIGMwBGMgBGGwIGMIBGMIBGGYIGMQBGMgBGMwBCBhyGHIYzAEIGG4YzAEYyAEIGGoYzAEYygEIGMoBGGgYxAEeGGAYYCIQGBAWAgQaGAgYbhhwGGQIGGgYbhjGAQgYwgEYahhgCBhmGGwYYAgYchjIARjMAQgYchjIARjKAQgYahhiGGgIGMgBGGYYYAgYyAEYYhhoCBhqGHAYzAEeGGgYciIeGBAYAiQaHggezAEecB5gCB5mHswBHmoIHsgBHsQBHsYBCB5qHsYBHmQIHmweYh5oCB5yHsIBHswBCB7IAR5mHnIIHmYeZh7KAQgeZh7MAR7EAQgeYB5yHmIeHsIBHmYiGB4QHgImGhgIGGYYaBjMAQgYyAEYbBjCAQgYxAEYcBjEAQgYygEYahhyCBhgGHAYcAgYahhuGGIIGGoYYBjGAQgYxgEYcBjEAQgYcBhkGMoBCBhsGMYBGGYeGG4YbCIeGBAYAigaHggeYh7EAR5mCB5kHsoBHmYIHm4ewgEexgEIHnIeah5iCB5kHnAezAEIHmQezAEebggewgEeygEebggecB7IAR5sCB5oHmQeYAgeah7GAR7IAR4eaB7IASIYHhAeAioaGAgYxgEYxAEYcggYZBhsGMQBCBjCARjGARhuCBjMARjCARhkCBhmGGIYcAgYygEYygEYyAEIGMIBGGoYxgEIGG4YzAEYygEIGGQYygEYcAgYxAEYYBjEAR4YzAEYYiIeGBAYAiwaHggewgEeygEebggebh5qHsgBCB5iHmQeZAgech5sHnIIHswBHmoeYggeYB7MAR5qCB5yHmoeaggezAEeygEebggeYB5wHmAIHsQBHswBHmQeHnIexgEiGB4QHgIuGhgIGMwBGGQYxgEIGGgYZhjMAQgYchjEARjKAQgYbBhyGMoBCBjMARhuGMoBCBhyGGAYaAgYZhhuGMQBCBhuGMwBGGQIGMIBGHIYwgEIGMQBGMIBGGQeGMIBGMIBIh4YEBgCMBoeCB5kHnIebAgexAEeygEezAEIHsoBHswBHmwIHsYBHmQecggeYB7IAR5mCB7EAR5oHnAIHmgeYh5yCB7GAR5sHmoIHsgBHsoBHmIIHmgewgEeYh4eyAEeyAEiGB4QHgIyGhgIGHIYYBjEAQgYygEYbhjIAQgYahhyGHAIGGQYzAEYzAEIGMwBGHIYwgEIGMQBGG4YxAEIGMwBGGIYcAgYYhhsGMYBCBhyGHIYcAgYYBjEARjCAR4YaBjEASIeGBAYAjQaHggezAEeZh5iCB7KAR5sHswBCB5kHsIBHmQIHmYeZh7EAQgeah5uHswBCB5iHmQebAgezAEeyAEeyAEIHsQBHmwexAEIHmweYh5wCB5wHmoexgEeHm4eaiIYHhAeAjYaGAgYYBhyGHIIGMoBGMwBGMIBCBhkGGIYygEIGMIBGGoYxgEIGMgBGGgYxAEIGMQBGGAYYAgYYhjEARhyCBhoGG4YygEIGGgYxgEYaggYzAEYzAEYcB4YchhsIh4YEBgCOBoeCB5kHmIeZggebh7CAR7EAQgebh5qHmwIHmYezAEeyAEIHnIebh7KAQgeYh7IAR7EAQgeYB5uHmIIHsYBHmYezAEIHsIBHnAexAEIHsQBHsgBHmgeHmIeZCIYHhAeAjoaGAgYzAEYYhjMAQgYxAEYaBjCAQgYbhhiGGQIGMgBGGAYcggYyAEYZhjKAQgYZhjKARhmCBjMARjIARjCAQgYZhjIARjGAQgYahhuGMQBCBhoGGgYbB4YZBhwIh4YEBgCPBoeCB5iHmweYggebh5gHmAIHmoexgEeYggezAEeZh5yCB7GAR7EAR5uCB5yHswBHmoIHmYexgEeaAgewgEexAEewgEIHmweygEeygEIHsIBHnIebB4exAEeygEiGB4QHgI+GhgIGGwYZhhgCBhwGMIBGGYIGGQYxgEYzAEIGGwYZBhoCBjGARhuGMgBCBhsGGYYzAEIGGIYZhhkCBhqGMQBGHIIGMoBGMoBGHAIGGoYYhjEAR4YahhkIh4YEBgCQBoeCB5mHnAeYggeYB7EAR7IAQgeygEeYB7CAQgecB7MAR7EAQgexAEeah5yCB5kHmIeyAEIHsYBHsQBHsQBCB5gHmQeZAgezAEebB7IAQgebB5iHsQBHh7MAR7EASIYHhAeAkIaGAgYZhhoGGoIGGAYYBhmCBjMARhoGHIIGMIBGGIYwgEIGMYBGGAYZAgYaBjCARhoCBhuGG4YzAEIGGIYbhhwCBhuGMIBGGoIGMgBGGYYbh4YzAEYxgEiHhgQGAJEGh4IHmoeYh5iCB5uHsQBHnAIHnAebh7KAQgeygEexAEeYggexAEeYh7MAQgeaB5kHmYIHsgBHmYeZAgeYh5uHmYIHmoeyAEecAgewgEech7GAR4ebh5yIhgeEB4CRhoYCBhuGMwBGMoBCBhkGGYYxAEIGGYYbhhkCBjMARhoGGQIGHIYxgEYyAEIGMQBGMYBGHIIGGYYahhkCBhiGGAYbggYaBjMARjIAQgYbBjGARhgHhjCARjMASIeGBAYAkgaHggeZB7EAR5uCB5kHsYBHmIIHmIeYh5yCB5mHnIeaAgebh5sHnAIHnAeZB5iCB5oHsQBHnAIHsIBHm4eaggewgEeygEewgEIHsoBHsYBHsoBHh7GAR7CASIYHhAeAkoaGAgYwgEYZBhkCBjEARhmGGgIGGIYxAEYcAgYxgEYxAEYzAEIGMgBGG4YYAgYahhmGMgBCBhoGMwBGG4IGMQBGGwYbAgYygEYxAEYxgEIGMIBGGwYZh4YahjEASIeGBAYAkwaHggeah5wHsoBCB5iHsgBHmAIHmQewgEeygEIHnIeyAEecggeZh5oHmoIHsIBHsIBHmwIHsoBHmQebAgeygEewgEeygEIHswBHmAewgEIHmoeygEexgEeHsIBHmAiGB4QHgJOGhgIGGYYahhkCBjEARhsGHIIGGYYYhhwCBhuGMwBGMoBCBjEARhsGHIIGGgYbBjIAQgYygEYchhuCBhiGGwYzAEIGMQBGGIYygEIGMYBGMgBGMwBHhjCARhkIh4YEBgCUBoeCB7MAR5wHsYBCB5mHm4eaAgeYh7EAR5yCB7KAR7EAR5wCB7GAR5mHsYBCB5uHmwebAgeYh7CAR5yCB5mHsIBHm4IHsoBHnAeaggeygEebB5gHh5mHm4iGB4QHgJSGhgIGHIYxAEYbAgYzAEYygEYZggYahjIARhmCBhmGGIYcAgYxgEYchhkCBhqGHAYxAEIGG4YzAEYyAEIGMwBGMoBGGoIGGQYzAEYaggYchhiGMYBHhjCARjIASIeGBAYAlQaHggexAEeZh7KAQgecB7MAR7GAQgeah7KAR5sCB7MAR5kHmIIHnIeZh5qCB7EAR7MAR7KAQgebh5uHmAIHsgBHmQeZAgezAEeZh5iCB7KAR5wHsoBHh7GAR5kIhgeEB4CVhoYCBhuGMIBGMQBCBjMARhoGMgBCBhmGHAYzAEIGGQYaBhyCBjGARhiGHIIGG4YzAEYaAgYygEYbhjIAQgYxgEYxAEYZggYZhhyGMQBCBhgGGQYxAEeGGoYZCIeGBAYAlgaHggewgEeaB5iCB7EAR5uHsgBCB5wHsQBHmwIHmIeah7IAQgezAEeZB5kCB5sHmQebAgeygEewgEewgEIHmoecB7MAQgeYh5gHsIBCB5gHmgexgEeHnIebiIYHhAeAloaGAgYchjGARhyCBjMARhwGGQIGHIYwgEYzAEIGMQBGHAYcAgYZhhqGHAIGMgBGMQBGMgBCBjKARhiGGoIGGwYYhhkCBjEARhgGHAIGGIYzAEYaB4YYBhmIh4YEBgCXBoeCB7MAR7IAR7KAQgexgEecB7CAQgeyAEezAEeZAgeygEecB5oCB5uHswBHmoIHswBHmQewgEIHswBHnAeZAgecB5kHmwIHnIecB5oCB5wHnIecB4eZB5kIhgeEB4CXhoYCBjEARjCARhgCBhsGGAYxAEIGMYBGG4YyAEIGMwBGMIBGMYBCBhwGHAYyAEIGMoBGMIBGGwIGGwYZhjEAQgYzAEYYhjCAQgYaBhwGGIIGGAYyAEYwgEeGGQYygEiHhgKJBoiIBwkBCQGJK4BrgO0ApwCKtQCjAIg1AMeZEBQ6AG+A5QDwgLGAVzEASYcCAIWqz0MIBgg", false)(3921, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    }
}, [ "module", "exports", "compare", "longer", "sort", "blocks", "small", "gap", "ruler", "read", "broken", "scale", "weight", "correct", "measure", "pour", "guess", "fillBoth", "count", "shape", "edges", "turn", "overlap", "readClock", "hands", "less", "more", "changeLess", "changeMore", "done", "set-breakfast", "set-bus", "set-lunch", "set-read", "set-plant", "set-bed", "buy-bread", "change-bread", "buy-pear", "change-pear", "buy-milk", "change-milk", "buy-pencil", "change-pencil", "buy-book", "change-book", "buy-ball", "change-ball", "life", void 0 ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG config/qimeng-voice-map.js:";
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