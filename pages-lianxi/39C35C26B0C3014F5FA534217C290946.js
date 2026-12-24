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
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 1:
                                m = [];
                                for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(l, m);
                                break;

                              case 2:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 3:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 4:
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

                              case 5:
                                j += i[++j];
                                break;

                              case 6:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = q;
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] == i[++j];
                                break;

                              case 15:
                                k[i[++j]] = i[++j];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                j += i[++j];
                                break;

                              case 16:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 19:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 20:
                                k[i[++j]] = {};
                                break;

                              case 21:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 27:
                                o.push(j + i[++j]);
                                break;

                              case 28:
                                o.pop();
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = "";
                                break;

                              case 35:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 36:
                                throw k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = l;
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 41:
                                return k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] % k[i[++j]];
                                break;

                              case 43:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 48:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                return k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 53:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 54:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 55:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 57:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 58:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 59:
                                k[i[++j]] = i[++j];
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

__TENCENT_CHAOS_VM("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", false)(2963, [], {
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
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    }
}, [ "mark", "wrap", "prev", "next", "length", void 0, "abrupt", "Number", "isInteger", "batchSize", "signal", "aborted", "cancelToken", "cancelled", "Object", "assign", "Error", "code", "Promise", "setTimeout", "worksheet", "stop", "apply", "schemaVersion", "engineVersion", "seed", "request", "sections", "unsupported", "items", "String", "exam", "showType", "name", "examName", "mode", "modeName", "rules", "colNum", "cols", "count", "examId", "sectionId", "modeId", "ruleVersion", "modeVersion", "options", "mixedNumber", "generateOne", "content", "presentation", "sectionMeta", "question", "questions", "push", "JSON", "stringify", "questionId", "includes", "require", "normalizeRequest", "validateOutput", "deriveRandom", "replayLegacy", "parse", "module", "exports", "generateSync", "generate" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/generator/index.js:";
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