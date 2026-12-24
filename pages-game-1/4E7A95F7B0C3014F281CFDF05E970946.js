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
                var q, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                return l[j[++k]];
                                break;

                              case 3:
                                l[j[++k]] = null;
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]][j[++k]];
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
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 5:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = "";
                                break;

                              case 7:
                                l[j[++k]] = null;
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 11:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 12:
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
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 19:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 21:
                                l[j[++k]] = q;
                                l[j[++k]] = l[j[++k]];
                                p.push(k + j[++k]);
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 28:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 30:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 33:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 34:
                                k += j[++k];
                                break;

                              case 35:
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
                                } catch (w) {}
                                break;

                              case 36:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 37:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = "";
                                break;

                              case 38:
                                l[j[++k]] = o;
                                break;

                              case 39:
                                return l[j[++k]];
                                break;

                              case 40:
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
                                } catch (x) {}
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = j[++k];
                                break;

                              case 42:
                                l[j[++k]] = q;
                                throw l[j[++k]];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 44:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(o, m);
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 46:
                                l[j[++k]] = {};
                                break;

                              case 47:
                                p.pop();
                                break;

                              case 48:
                                p.push(k + j[++k]);
                                break;

                              case 49:
                                l[j[++k]] = new l[j[++k]]();
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 51:
                                l[j[++k]] = a(l[j[++k]]);
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = a(l[j[++k]]);
                                break;
                            }
                        }
                    } catch (r) {
                        r = r;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        q = r;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(r, l, f) : r;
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

__TENCENT_CHAOS_VM("JBoCABoAGgAYAgJcHAgWAlAAEIAWABwWECYaGBwQHBwAJggAOiAAQCAAJhQIAjoeADIsBAAWBAIgEgomLAAWJuQLrg4WFqgJpgYMiAESiAHMAYgB6gGIAdwBEogBxgGIAegBiAHSASiIAd4BKIgB3AEkJAIUqAFyJGokqAEUUogBJCJSUhZSwhKABAAUEAAWFIAYoAsyEgQAFBIASh7gDRbUAhwSHOYBHNIBHNwBChzKASACQlgIHhYcIBAUThAeuAOAAowB8AGmAoQCnAGCAsAClgGAA+ABYIQYXkTZAlIcAETiDUyIATyoAQYkmgGoAWhmiAEkImZmFmamA+AJFhTcFvwJKig0KMoGXhAwMBASEiYQLBIwJiQiEF4QMDAWIuQF1AYMLhIuzAEu6gEu3AESLsYBLugBLtIBKC7eASgu3AEkKAIKIBooZiggHC4oHNoD3gUWHNID1gUyMggAHgQAICoKKB4AAi4oNBouNhwaHH8zDB4SHswBHuoBHtwBEh7GAR7oAR7SASge3gEoHtwBJCICEiYcImoiJhQYHiIiGBgWGLgFyg40RowBRgYQdGwkvAQAAogBJDRyiAEiUnIWUpICyQRglgckiAECFCRyiAFkiAEkcjQsiAEkiAECFiRyiAFkiAEkcjRoiAEkiAECGBxyiAEWHKAKyQM8JAaMAZoBJESPAVQSEjIoBAAaBAIgMAoeKAAkLAI2Fh4sRgAswBMCViIWHiwsKAAkFgI6HiwWZCIeLAAiGgAWIpQH3QMMWhJa5gFa0gFa3AEoWsoBNEJaJEQCDj6aAURaZj4GFmb5BMoTFlK0DI0CYNsENCIaJCgCCiQiKFwQGiwCDBIyFhLrBJAENBAKDBISEuoBEtwBEsgBEhLKARLMARLSARIS3AESygESyAEkGgIEGgAaZhQaGhIUGogRihBMqAE8JASIAZoBJGgWqAGIASIWFhYWmgHnAQAWEgACEBYQICBgpAoAFhoAJB4CPBwWHmQkHBZeDhAaABAQFBQQICBUKCgQGBgQMDAyFgQAEAQCMjQEBBQWABYUiQe1CA4QGgAQEBQUPIgBBFqaAYgBNEJaJEQCDj6aAURaZj4GFmbvB9QQBiJOIjIcBAAWBAIAKAQEICQKJhwAShKIBCDoAhASEOgBEOQBENIBEhDCARDcARDOASgQ2AEKEMoBFAJKWAgSIBAUGCYAFBYARgIcEK4NAFIgogIuGBQQIAAgKAAMEBIQ0AEQygEQwgEoEOwBKBDyARwYIBAQEBAMEhIS2AES0gESzgEoEtABKBLoASYQLBIwJiQiEF4QMDAQKCgAjAECEETFByokogEkvQY4JAISJE4SACI0AAIeIjQcHiIYHBYYhAfRCDIoBAASBAIAJAQEIBwKFigASh7YCSbwASASIOYBINIBINwBCiDKARQCQFgIHiYgFCIWICoiIhIARgIoFKcMAFIgrAEuGiIUIDYaKhrFBMoLDB4SHswBHuoBHtwBEh7GAR7oAR7SASge3gEKHtwBLBoAJBYCPBwsFmYWHCIeFiLXBecEKiIyIvYJDiIQACJeBDAQADAkJgIwJgAmRggWHiwgGo4GAC4kJhoUQB4AJCQWACQaAjQmJBoAGh4AMBAmJBoQKCgyIAQAEgQCNBgKOB4AFh40GhZAIAAWFhIAAhoWEBYWIIIBHIgBAgw0JEImLIgBQiSIAQIaqAEsiAEkiAECHHCoAYgBLCRwqAFeggEkcAIeqAFocCSOAQIcEqgBiAEAiAECICwkEqgBiAGCASRWAh4SaHAkqAECIjgSqAEAIgIkHn6CASIsJDgSRn4kkAECHn5ocCRqAiJwfqgBAEACIFKoAdAPPjhkqAEeEoIBOCwkcH6IARIkEgImcCwSMCRwLGgkKAImcGgSJBICKH5yEjAkcGh+JH4CKnAsfjAkcCyCASRwAix+LHA+cGSoAR6oAYIBcABwAi4eEqgBcDAkfiwSOBIAJBJOJCocGBz4Bl4OEBoAEBAUFGDlBCQiAhIeHCJkIh4cQhAAIl4EMBAAMDgkAogBJE6IARYYzwk9MhoEABYEAiAcCiAaAEoU6AIQ9AMkEiTmASTCASTuARIk6AEk3gEk3gEoJOgBCiTQAR4CRlgIFBAkHhggFhjxEQYAHhYADCQSJNoBJMoBJMgBEiTSASTqASTaARwYHiQQEhIyHgQAJAQCMhQEBBIEBgAaHgAkFgIyIhoWABYkAFYQIhoWEBQAFhC/DIcNSBAAJgBIIgAWAEgYACAASBIAJAA0KApGACq7DgAYEAAqAhAqyRICJgAqRgYSIBAq3AMEGCIAKgQSJCrXFgQWACpQBCQgKucQABgAKg4qIAAqOCoCFCpCEgAUJBQCPhQAFGIqFEIkACpcKjIUAiwsGAAmKhQsCCwCRAYiFiYU6woAKiwUCBQCSAQiJiz/AwAqFCwILAJMBiIWJhTpDQAqLBQIFAJOBBIYLN8IACoULE4qJBYCBBYAFk4WVCIiMhgEABwYAEoe/AIQgAUSEhLoARLkARLSARISwgES3AESzgEoEtgBChLKARYCRlgIHhASFiAcTiAEIhAAIgYWThYAICQADBQSFNgBFNIBFM4BKBTQASgU6AEcGiAUEBgYABYIACQQAjgQABAcFBAWThRUHBxUGhoyXggAZAgCNJoBCDIQBAB0BAIabAQEFAokJAIOqAGaASRaFqgBBBYWsRKhGhZm/xTFDg==", false)(168, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set;
    },
    set Set(_Set) {
        Set = _Set;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    }
}, [ "module", "exports", "wx", null, void 0, "vibrateShort", "type", "length", .12, "createWebAudioContext", "createOscillator", "createGain", "currentTime", "frequency", "setValueAtTime", "gain", 1e-4, "exponentialRampToValueAtTime", .018, "connect", "destination", "start", "stop", .02, "setTimeout", "delete", "add", "forEach", "clearTimeout", "clear", "close", "Set", .1, .11, "correct", .075, "wrong", .085, "gameOver", "destroy", "createSoundController" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-game-1/core/sound-controller.js:";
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