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
                var m = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] = {};
                                break;

                              case 2:
                                k[i[++j]] = "";
                                break;

                              case 3:
                                m.push(j + i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                throw k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 17:
                                j += i[++j];
                                break;

                              case 18:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 19:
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

                              case 20:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 23:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 24:
                                k[i[++j]] = i[++j];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                return k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 33:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = q;
                                break;

                              case 37:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 40:
                                m.pop();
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

__TENCENT_CHAOS_VM("EBgIADgeCkAmAiwkGCZAJgIuFiQmODAWQBYCHiYGFgAUJgYwQCYCMCYAJjAWyAE8JDAWHhYmJDggFkAWAjIWABZAJAI0JhYkGCQcAjYEIjoi5gEi0AEiwgE6IsgBIsoBIogBOiLKASLOASLkAS4iygEuIsoBQiQcIhwCEBokHCAAOCYWJEAkAhIkACQsJiRAJAIWFiYkEBICGDg4IBoWIiBOFhZAHAIAHAAcBCQ6JFwkXCReOiRcJFwkXjokgAEkxAEkwgE6JMQBJMoBJNgBOiReJOQBJOoBOiTcASToASTSATok2gEkygEkXjok0AEkygEk2AE6JOABJMoBJOQBOiTmASReJN4BOiTEASTUASTKATokxgEk6AEkpgE6JOABJOQBJMoBOiTCASTIASRkHhIcJAoQABJAEgICEgASGCQcAhBEFhQCBBo8QhYUGhoCBigUAEIWGhQUAggwGgIIHhpCFhQeHgIKCBQaQhYeFBQCDAgeGkIWFB4eAg4IFBoaFh4UQiQcFhYCIiYAHIIHAkIkFhwcAh4mAhAW1gMCQiQcFhYCOCYAHPMFAkIkFhwcAjomABa6CQBCJBwWFgI8JgAc1ggAQiQWHBwCPiYAFsYJAEIkHBYWAkAmAByIAQJCJBYcHAJKJgAW0gkAGiQcFh4iEiROJCRCIDpAKgImBBZAEgIqPBYSQBICJkIwEjYSAChCEiQo4AYGEhwcYCKOA0gcDBwQFggAOBQKQCACLBoWIEAgAi4uGiA4MC5ALgISLgAuLCAuQC4CFhogLhAuAhw4JDAaGi4wQBoCMhoAGkAgAjQeGiAYICwCNkIgLC4sAhAaICwwTCQeGiAgIBAcCAA4FgpAIAJIGBwgJBikBYQKEBQIACgQAAoQABQQLAQAOCoKQBQCEhQAFCweFEAUAhYaHhRAFAIGHhoUQBoCJBweGiYELBAatAECABIcHho4JhJAEgIaGgYSGBIiAgYaEhQmTBYaBhISEgQoOihAKPwBKEAyQjwWHChAKAIqEkIoQCgCJiwwKDYoAj4sKBIoKEoyLBJCPigaICosRiwuJiQgNCwOMAgAEAQAMgQCEC4QABAsEAACKComLCgwAiQYIDoCKBAoMgBALAImEjAsNiwAQhIsPkAoQiRAmga3BRAkCAA4KApAMAISMAAwLCAwOC4gQCACFCAAIDAwyAFAFgIWHC4WQBICGDYcEhwSMDYeNiASOCo2QDYCGhIGNhg2IAIEQjYgKiACDkAQAhYwLhZAFgIcHDAWGjYgHAA0EgY2QDYCHhIGNkw0EgYqEhJAKAImEjAoNigAQhIoEigoShYcQigi7QNAIAIyIAAgQBQCShAgFBQYECBOEhI4GApAHAIaGgYcGBwgAgpKFgAeFhwgHkwSGgYcHBwoEAAG6QdQIpMNOBQKQBYCGhIGFhgWHgIIShwAIhwWHiJMIBIGFhYWOBwKQB4CGhAGHhgeIAIMShQAIhQeICJMFhAGHh4eOBwKQBQCMhQAFEAgAkIYFCAYIB4CRBIaGsytBC4alNECQiAeGhoCRgQeOh6M8AIeirgDHsjZBDoe0IIDHticAx7g3AI6HoCJAx6SnAMeoIgDOh7S+wMe4JUDHtyNAzoegsABHvyuBB7c/QM6HuCuBB6q/QIehMABOh6E5gIe1JwDHo7kAjoe+rsCHpj8Bx6M8AI6Hpq4Ah7ezwIexIEDOh6a5AIemPwHHt6YAzoezNACHs77Ax7a+wMuHr78B0IgGh4eAkwmABqvCQIaIB4aTBAYFCAgIBBCMgBAKAImLDAoNigCEiwoIEBCEiL9C+4BQAwM7AGaA7oCgAE4PqwDCMYCwgGYA4QB1gPgAZYChALQAk4SEg==", false)(986, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get parseInt() {
        return "undefined" == typeof parseInt ? void 0 : parseInt;
    },
    set parseInt(_parseInt) {
        parseInt = _parseInt;
    },
    get parseFloat() {
        return "undefined" == typeof parseFloat ? void 0 : parseFloat;
    },
    set parseFloat(_parseFloat) {
        parseFloat = _parseFloat;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "require", "Page", "setDegree", "degree", "showTip1", "showTip2", "showTip3", "optimizationChecked", "data", "getApp", "parseInt", "globalData", "shadeDegree", "setData", "optimization", "parseDegree", void 0, "onLoad", "map", "range", "selected", "concat", "detail", "value", "parseFloat", "wx", "setStorage", "key", "slider2change", "showTip1Fun", "showTip2Fun", "showTip3Fun", "changeOptimization", "showModal", "title", "content", "confirm", "clearStorage", "success" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-game/setting/setting.js:";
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