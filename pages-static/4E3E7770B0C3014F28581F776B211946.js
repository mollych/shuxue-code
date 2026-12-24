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
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 2:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = i[++j];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 7:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 18:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = q;
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                k[i[++j]] = m;
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 24:
                                l.push(j + i[++j]);
                                break;

                              case 25:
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

                              case 26:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 27:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 28:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 32:
                                j += i[++j];
                                break;

                              case 33:
                                l.pop();
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 35:
                                throw k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = {};
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]] + i[++j];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = "";
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 45:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 49:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 50:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 53:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 54:
                                return k[i[++j]];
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

__TENCENT_CHAOS_VM("CFYALkZEABwCImBGHBAcYAJiYEJYVhwYNDZgLmBEABwCKkYGHD4cYEYKShwcAixQRlZkBhxWHAIuUlZQRlZkBhxWVgIwOBwAUEYcGAZWHC4cAjZWAihgSlYaVgIkJmBWMgIUVoQDBDwgJmBWUEYgZAYcICACPggcAk5WHFBGVmQGIFZWAjxSIAAgjMcCII7kAiDEjgNeIMT0A14gQBYcAjImIBwcAhAUYEocHCYgYFBGHBgGVhxqRhwCVFJWAFbkAVbCAVbcAV5WzgFeVsoBZEYcVjwCViBGVkpGOCAAODQAUC4IEhgEADAEAjoEBGBEBAZQSAoaGgIiIi4aAjIiAAwyqAoGDDKkHLYcYFQIADgUAFheBABEBAJOCg4UAAYKNAY2AiouQl4AVgJSVgBWHFhWVAxYxQScARIsCAAkCAImBABqIhoCNFIqACrKASraASrgAQAq6AEq8gEqWhogAjIQKiAuGCYAKAI6FhgoUigoKFoYECoWKBoeAjIoGCA8ICgYJCAiGiAiCFgAQOkFbCwWZgIAZgBmGgICProBZhoIGgAaXgIMpgEQXmZepgGWAWimAboBZhpeCnimAaYBAjY4XgAYBqYBXiJYGlBYeFC8E6IjMgAuthcGDhAALjIALrgiAg4kAC4aLgIOLgAuUhwAHFwcXBxeAByAARzEARzCAQAcxAEcygEc2AEAHF4c5AEc6gEAHNwBHOgBHNIBABzaARzKARxeABzQARzKARzYAQAc4AEcygEc5AEAHOYBHF4c3gEAHMQBHNQBHMoBABzGARzoARymAQAc4AEc5AEcygEAHMIBHMgBHGQAHFwc1AEc5gEcGC4cDhIAGGoYHAISOC4EahosAhBSIgAiYiJaImJeImBkGiwiIgIICBQCZBoiFBQCDAgqFBgaFCoOLgAaahowAhBSKgAqYipiKlpeKmReKmBkGiwqHgIICCoWZBoiKhYCDAgqKBgaFCoOLgIaZBgcLi4CFGQYLiouAhYIKjBkGC4qKgIYUi4ALl4u4AEuwgEALs4BLsoBLuYBAC5aLuYBLugBAC7CAS7oAS7SAQAuxgEuXi7SAQAu2gEuwgEuzgEALsoBLl4uwgEALtwBLtIBLtoBAC7CAS7YAS5eZBgqLi4CGlIqACpeKuABKsIBACrOASrKASrmAQAqWirmASroAQAqwgEq6AEq0gEAKsYBKl4q5gEAKugBKsIBKugBACrSASrGASpeACraASrgASpmACpeKtwBKuoBACraASrEASrKAVoq5AEqXhguKi4qAhwuAgAuAC4aKAIcHC4qGBgqHA4yABgWGAIeGAAYHAIgaiouAmwyCBIyJBAa1woAGCouGhgYHCoqKmwqKiIIGgA+Ei4aBjIiEk4yMgwy4hH0ES4aqAEAXgIAXgBeGmICXowBXmIuYhYAKgIcZmIqVipmYi5mFgBiAha6AWZiSmYqugE8ugGMAV5mCGYALowBFgCcAQIWXowBYhCMAV4CYl4augFmjAFQRF5SXhqMAQIyugFejAEuGhYAYgIYKhpiUmIAYsIBYtwBYtIBAGLaAWLCAWLYAWgaugFeKmIa4gECMmIajAFSKgAqXCrgASrcASgqzgG6AWIaRCpQfroBGjgCMroBXowBLioWAGICGhoqYjxiugFeGhpMAjIaYowBUowBAIwBXIwB2gGMAeABKIwBZroBGmKWAYwBUOgBugEaugECOIwBBroBPhqMAZYBTowBGk4ajAFQsAEaGogBAjgaBroBTroBZlCUAboBGBqWAboBGroBAjoaBroBNBoaAlCUARpkBroBGhoCLFCUAZYBZAYalgEaAi5QlAF+ZAYafhoCMDi6AQBQlAG6ARgGGroBIiRmbCSWAWzUE4MNEpIBCAB0BACoAQQCYBYEBFA6ChpiAlJiAGIcZmKSAVCWAWYuZnQAYgIqXgZiPmJmXlAQYhZiAiheEGJiAloUZl5iYmZelgEMYskFkghcHggAEAgCaiIYAjRSHAAcygEc2gEc4AEAHOgBHPIBHFoaEgIyFBwSPBIUHBAgIhgSIlIaABrslAMajNsEGuDIAgAa4JUDGq7tAhpAGl4CMqYBGl48MKYBGpYBQPAJUqYBAKYB4JUDpgGu7QKmAUAaGgIyXqYBGlIaABpAGprGAhqG+wNeGoC4AigawqwDMF6mAZYBGkCkCUwQJBAQAiQQGjICDC40Mh4WJC4MFuYFoxAKKkoSGABgIhgAahoUMAA6RiIaFDoUEkYqDiAAFC4UIABGAhISFEYaRgIkFBJGMgQYOhrUDgQ8IhQSGg40ACJqIhoCKggUAGQiGhQaAixkIhoUGgIuUhJkIhoSEgIwOBoAZCISGhoCNi4SOgAeNAA4HhQcHhI4GhACJDgeRjIARo0EBDwSOB5GZCIaEhICOEgaZCISGhoCOmQiGhQaAjxSFAAU8sIDFIC4AhTUuAIAFOCVAxSu7QIUmPwHABTY0AIU9q8EFObfBAAUmPwHFJbcAxTQygIAFNLJAxSkjgMUvtgEZCIaFBQCPggaAk4SGmQiFBISAlAyBjQYIBTeBgBkIhIUFAJYMgRENBL1FQJkIhQSEgJqMgY0RCAUjQcCICISFCIWGgI2XgYaGgIKPqYBXhpqGroBAjRSZgBmygFm2gFm4AEAZugBZvIBZloWZAIyKmZk1AECOkSMAQbUAdQB1AFaaGIqZowB1AEaNgIy1AFiZDxk1AFiWBgaugFkPIYBpgFeGlAaWDQaGgIiWBpQWHhQtwGuDk6IAvYDCMICNMQBlAM6SrACYgpIhgKqA7ABGhACCjYsEDwcNiwkQKcGGmICXGIAYlJmAGacAWbqAWbaAQBmxAFmygFm5AFeZkAaXgIyGmZeUowBAIwBQIwB0gGMAeYBAIwBQIwB3gGMAeoBAIwB6AGMAeYBjAHSAQCMAcgBjAHKAYwBQACMAegBjAHQAYwBygEAjAFAjAHCAYwBxgEAjAHoAYwB0gGMAewBAIwBygGMAUCMAeQBAIwBwgGMAdwBjAHOAV6MAcoBKIwBQCoaZpIBjAEWtgECMowBKl5eAhAUGhBeXowBKho2GmJeRhoSKggAFggCKAgEUCQKFiYCACYAJh4CAj4sJh4WHgIAHgAeEgIEPiIeEmgSIh4oKmgiLCYWEmwiUJoBMBiiASYwapoBpgECVFIaABrmARrKARrYAQAaygEaxgEa6AFkmgGmARoaAmRkmgEalgEaAmZkmgEafhoCaBiaARroAS4aAj4yAj6mAQYaIJoBGqYBmgEIEgA+Si4SQIsKSEpAkwoSLAQAEgQCOAQEUCIKLhAsACQCKkoGJD4cEEpQGhwWHAJAHAAcSgJCVBAcSkoCOEIGSjxOEBxCGkICIhBOQlBQEGoQQgISYE4sABgQQk4uFAIqHgIqTgYkZBAkTk4CRBgQThouTgJGJAIoQhokGBBOQi5CAixEAixOBkIYEEJOLk4CLlICLkIGThgQTkIuQgIwRgIwTgZCGBBCTi5OAjYoAjZCBk4kEE5CGAI4QhIASE4aXAI4JAZKOhxCTiRkEEocHAJIZBAcUBwCSlJKGiQCMk5KJFJCKEJeJk5KUEIaWAIyQiYkLiQ4AE4CFEokTjwkQiZKGBAcJC4kAk4cAgAcABwaSgJMQhxKLko4AEwCFCZKTixKUCYIJsgBSk5KJjwmQhxOGBAkJi4mAjogAjokBiYYECYkLiQCPGQCPCYGJBgQJCYuJgI+SAI+JAYmIBAmJBASJAgAIggCHAQAEiAEAiocABIcAEgmOhASJiRIJmoSKAImJBIoIigCKBYgABwYFiQYEigYYhgqECYSbBgWZgIwugEGZmYCCj4augFmamaMAQI0UmIAYsIBYtwBYtIBAGLaAWLCAWLYAV5iWhZeAjIqYl7UAQI6RKYBBtQB1AHUAVpomAEqYqYB1AEaUgIy1AGYAV48pgHUAZgBJGRmjAGmAaYBAmBkZqYBfqYBAmJSjAEa0gECMtQBjAFeCF4wFpgBAgCYAQCYASoCBD5imAEqCComaGRimAEkKkoqXmQEZGTaAWTmAWhe1AGMASpkGGamAV48wAEaugFmUGYkNGZmAiIkZmwklgFsvwKXIzgQADgkADgSADgyADCEAUJAzSJgNAgAUDgKODYAUCw2GjYCCBA0NlAkEBoyAgwuNDIeFiQuDBb/DYkkYBoCPk6mAbABUJoBpgEYBhqmAQqiAQYmAjwMsAGJFcUVJi5GLg==", false)(2630, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    }
}, [ "Math", "max", "min", void 0, "start", "push", "end", "require", "label", "ranges", "totalNumbers", "totalAnimals", "animalBasePath", "audioBasePath", "random", "module", "exports", "length", "map", "index", "numbers", "activeRangeIndex", "selectedNumber", "selectedImage", "objects", "concat", "id", "emptySlots", "collected", "roundKey", "lastFeedback", "isNewNumber", "Object", "keys", "activeRange", "activeNumbers", "discoveredCount", "progressText", "round", "progressPercent", "getState", "Number", "type", "range", "selectRange", "includes", "Error", "floor", "src", "delay", "number", "imageSrc", "audioSrc", "selectNumber", "createNumObjEngine" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-static/pages/num_obj/engine.js:";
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