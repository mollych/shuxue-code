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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 1:
                                k += j[++k];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 3:
                                p.push(k + j[++k]);
                                break;

                              case 4:
                                l[j[++k]] = j[++k];
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 8:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 11:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 12:
                                p.pop();
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]];
                                return l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = o;
                                break;

                              case 15:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = null;
                                break;

                              case 17:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 19:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 21:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 22:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 26:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 27:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                break;

                              case 30:
                                throw l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 36:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                return l[j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 42:
                                l[j[++k]] = "";
                                break;

                              case 43:
                                l[j[++k]] = {};
                                break;

                              case 44:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 46:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(o, m);
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 48:
                                return l[j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 51:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 53:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 54:
                                l[j[++k]] = r;
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 56:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 58:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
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

__TENCENT_CHAOS_VM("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", false)(1423, [], {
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
    get NaN() {
        return "undefined" == typeof NaN ? void 0 : NaN;
    },
    set NaN(_NaN) {
        NaN = _NaN;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ null, "trim", "Number", "NaN", "includes", "isInteger", "length", void 0, "Array", "isArray", "some", "Error", "answerPositions", "num", "answerPosition", "audio", "autoConfirm", "counts", "count", "printCounts", "printCount", "map", "require", "Object", "prototype", "hasOwnProperty", "call", "module", "exports", "STORAGE_KEY", "restorePreferences", "String", "type", "desc", "nums", "moreNums", "legacyLessCounts", "lessNums", "indexOf", "numIndex", "printNums", "printNum", "printNumIndex", "easys", "easy", "findIndex", "nanIndex", "audioOptions", "faShengs", "faSheng", "faShengIndex", "autoConfirmOptions", "queRens", "queRen", "queRenIndex", "toSettingsData" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/practice/service/preferences.js:";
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