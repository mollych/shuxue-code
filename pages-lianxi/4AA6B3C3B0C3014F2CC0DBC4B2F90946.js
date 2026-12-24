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
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 1:
                                k += j[++k];
                                break;

                              case 2:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 3:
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

                              case 4:
                                l[j[++k]] = r;
                                break;

                              case 5:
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

                              case 6:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 7:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 10:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 11:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                return l[j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = null;
                                break;

                              case 17:
                                return l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 19:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = delete l[j[++k]][l[j[++k]]];
                                break;

                              case 23:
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
                                } catch (w) {}
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = {};
                                break;

                              case 26:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 27:
                                throw l[j[++k]];
                                break;

                              case 28:
                                p.push(k + j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 33:
                                p.pop();
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 36:
                                l[j[++k]] = j[++k];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = "";
                                break;

                              case 40:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 41:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 42:
                                l[j[++k]] = "";
                                break;

                              case 43:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = o;
                                break;

                              case 46:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 47:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 48:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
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

__TENCENT_CHAOS_VM("DCQIAB4EACAEAgwWBAQcHgAiIABYEBYAKhoiECgQHCQaIhBALAISLAAsQD4CFCYsPkA+AhYYKD4aPiYsGCY4PhQ43AGEB4wC7AKoAViYA4YC0gGEAsACUja8A8ABngFSygK+AbgDoAOIAUAeAgAeAB5UIEYgigEg8AEg4AFGIMoBIMYBIOgBRiDKASDIASBARiDOASDKASDcAUYgygEg5AEgwgFGIOgBIMoBIJ4BRiDcASDKASBARiDMASDqASDcAUYgxgEg6AEg0gE0IN4BINwBXCIeIDYiFDgGrgUUOIwC1icMJggAEggCKAQAGCoKVCJGIswBIuoBItwBRiLGASLoASLSATQi3gEi3AFWIBIeHiIgJh4eFB6PAuAFYhYIABAEABoKQCACBiAAIEAeAiQcIB5AHgImIBweQB4CKBwgHlgeEABAEgICEgASKiQSFhwSHCAeJBIiEFgWCABeEgAOEgAWGBQKBgISFrABBCIWQCYCBiYAJkA+AggYJj5APgIaPgA+VCxGLI4BLIoBLJwBRiyKASykASyCAUYsqAEskgEsngFGLJwBLL4BLIwBRiyCASySASyYATQsigEsiAFcLj4sYD4QAhwAPhAsTBAYJi4+NhAMSAgAJAgCQgQAWBhCAEAQAgYQABBAPgIILhA+Mj5gLEACCkg2AgAsQDZYNgIOQEACDCYkQAAsNiY6Ji4QPkgsQCwCED4kLCgsGCY+GCgsJjgoFDjjBPMGDBYIABgIAh4EAFgaBAJYJh4AQCgCNhQmKEwQFCYWGBQQwwOyJUA+AhYYKD5APgIYJhg+SjgmAiY4OBQ4xQOEIghQNlBYHAgAWB4IAl4iAA4iAB5iIAQAEgQCFgpAHgIiEBweBgYgEiIeiQkCGhgQHB5aHiIeWCIoAEAgAgIgACAqHiAmACIeEloeIh4MNggAKggCHgQAWBQEAjAaCiAeAEAsAk4WNiwqLCAWFCziIqghBBQAOgA4AARWAEwAGAA4+QFCAgIGAhhQ2wcELhQAUABQkQYCLjoAUAQUOlClAgQYHlAKAhhQsQcCOABQQFACKlAAUFQiRiJqImAiakYiciJiInJGImAibiKEAUYiYCKGASJmRiJgImIiaEYijAEiZiJsRiJmIowBIm5GImIiYCJgRiKEASJqImZGInIiYCJyRiJoImwiXDQi1AEi5gEqSlAiDlYASkBKAipKAEpUIkYihgEiiAEickYihgEiciJkRiJoImAihAFGImAihgEiZkYiYCJiImhGIowBIoIBIoQBRiKMASKCASKMAUYiggEiaCJuRiKCASJmInJGInIiYCJyRiJoImwiXFIi1AEWIuYBUEoiGlBAUAIqUABQVCJGImoiggEihAFGIm4iciJoRiJqImoihAFGImAihgEiZkYiYCJiImhGIowBImYihgFGIogBImIijAFGIoYBImoiZEYijAEiaiJqRiJyImAickYiaCJsIlxSItQBFiLmAUpQIkJKQEoCKkoASlQiRiJyInIicEYihgEiigEiZEYiiAEiZCKEAUYiYCKGASJmRiJgImIiaEYijAEijAEijAFGIooBIoIBInBGIoIBIogBImpGImQiigEihAFGInIiYCJyRiJoImwiXDQi1AEi5gEqUEoiDkwAUEBQAipQAFBUIkYijAEiigEiYkYiZiKGASJuRiJqImgihAFGImAihgEiZkYiYCJiImhGIowBInIicEYibiJqIoIBRiKMASJqImZGInIiZCJuRiJyImAickYiaCJsIlxSItQBFiLmAUpQIiRKQEoCKkoASlQiRiJgImIickYiigEiZCJqRiKEASJgIoQBRiJgIoYBImZGImAiYiJoRiKMASJsIm5GIowBInAiaEYiiAEihAEibkYiYiJwIoYBRiJyImAickYiaCJsIlxSItQBFiLmAVBKIiZQQFACKlAAUFQiRiKKASJqImBGIoQBImAibEYiaCJsIoQBRiJgIoYBImZGImAiYiJoRiKMASJwImZGImwiiAEibEYiigEiaCJiRiKKASJmInBGInIiYCJyRiJoImwiXFIi1AEWIuYBSlAiEkpASgIqSgBKVCJGImwiggEihgFGIoIBIoIBInJGImgiYCKEAUYiYCKGASJmRiJgImIiaEYijAEiYCKGAUYiggEihgEihgFGImIiaCJuRiKGASJkImxGInIiYCJyRiJoImwiXFIi1AEWIuYBUEoiSFBAUAIqUABQVCJGImAiciJwRiJuInIiZEYihgEibiKEAUYiYCKGASJmRiJgImIiaEYijAEibCKMAUYiigEiYiKMAUYiggEihgEiYEYibiJqIoQBRiJyImAickYiaCJsIlxSItQBFiLmAUpQIkRKQEoCBkoASkAiAixQSiIgIhpOUEoiDhgATl5OIFQiJCJiTgAiVCJGImIiXCJiDk4CIlQiRiJiIlwiYiQiYk4EIlQiRiJiIlwiZg5OBiJUIkYiYiJcImgOTggiVCJGImIiXCJqDk4KIlQiRiJiIlwibjxODCIiInAOTg4iVCJGInAiXCJiDk4QIlQiRiJwIlwiZA5OEiJUIkYicCJcImYOThQiVCJGInAiXCJoDk4WIlQiRiJwIlwiag5OGCJUIkYicCJcImwOThoiVCJGInAiXCJuDk4cIlQiRiJyIlwiYg5OHiJYIlYAQFACMEoiUE5SHk5KSiRORk5iTlxOZA5KAE5UTkZOYk5cTmQkTmJKAk5UTkZOYk5cTmokTmJKBE5UTkZOYk5cTmokTmRKBk5UTkZOYk5cTmwOSghOVE5GTmJOXE5wPEoKTk5OZA5KDE5UTkZOak5cTmIOSg5OVE5GTmpOXE5iJE5iShBOVE5GTmpOXE5kDkoSTlRORk5qTlxOZFJOYjxKFE5OTm4OShZOVE5GTm5OXE5iPEoYTk5Ocg5KGk5QTk5iTmIOShxOUE5OYk5uDkoeTlBOTmJOcg5KIE5QTk5kTmwOSiJOQE4CMlAaTk5SHkpQUAxKRkpqSlxKZg5QAEpUSkZKakpcSmgOUAJKUEpKYkpqDlAESlRKRkpiSmpKXCRKYlAGSlRKRkpiSmpKXCRKZFAISlRKRkpiSmpKXCRKZlAKSkBKAjROQkooUh5QThBOEFBQZjxOAFBQUGwOTgJQVFBGUGxQXFBiDk4EUFRQRlBsUFxQZA5OBlBUUEZQbFBcUGYOTghQVFBGUGxQXFBoDk4KUFRQRlBsUFxQag5ODFBUUEZQbFBcUGwOTg5QWFBMAEBKAjYiUEpOUh5OIiICTiROaiIATgYETFZO/xsEKFIeIk5eTgxQIiJiImgOTgAiUCIiYiJsDk4CIlQiRiJiImwiXCQiYk4EIlQiRiJiImwiXCQiZE4GIlQiRiJiImwiXCQiZk4IIlAiImQiaA5OCiJAIgI4SiQiKFIeTkpeSg5QTk5iTmAOSgBOVE5GTmJOYE5cJE5iSgJOVE5GTmJOYE5cJE5kSgROVE5GTmJOYE5cJE5mSgZOVE5GTmJOYE5cJE5oSghOVE5GTmJOYE5cJE5qSgpOUE5OYk5wDkoMTkBOAjoiJk4oUh5KIl4iBlBKSmRKYg4iAEpQSkpkSmYOIgJKUEpKZEpuDiIESkBKAjxOREooUh4iTl5ODFAiImIiZA5OACJUIkYiYiJkIlwkImJOAiJUIkYiYiJkIlwkImROBCJQIiJiImYOTgYiUCIiZCJkDk4IIlQiRiJkImQiXCQiYk4KIkAiAj5KEiIoUh5OSl5KAlBOTmROYA5KAE5ATgJAIkhOKFIeSiJAIgJCIgAiWEoCRGBOUAJGPhYUAE5QFhYCSABOFh5YFgJKPlA6AE4WUFACTD4WOABOUBYWAlAGBDgYUMUgBABOFlAYUk4AIkpOWk4iTkAQAgYQABBAPgIILhA+Mj5MGC4QPigwMBgYAhYsPjAYMj4+LgIePi4wLgIgQBoCFhAoGEgYABImEBgAPi4mIj5ALAIGLAAsQBYCCCAsFkAWAhoWABZUMEYwqgEwnAEwpgFGMKoBMKABMKABRjCeATCkATCoAUYwigEwiAEwvgFGMKYBMJABMJ4BRjCuATC+ATCoAUYwsgEwoAEwigFcEBYwYBYiAhwAFiIwTCIgLBAWNiJYIhQAQBYCAhYAFkAQAk4gNhAqEBYgRCAiEBAgIjYqIhBYFBoAQCYCMCgUJhwQKBQWGBA=", false)(649, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get TypeError() {
        return "undefined" == typeof TypeError ? void 0 : TypeError;
    },
    set TypeError(_TypeError) {
        TypeError = _TypeError;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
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
    }
}, [ "TypeError", "String", void 0, "Object", "assign", "count", "presentation", "presentationRandom", "content", "Array", "isArray", "questions", "length", "Error", "code", "sectionMeta", "question", "forEach", "prototype", "hasOwnProperty", "call", "require", "create", null, "generateCommon", "generateNumberSpecial", "generateFraction", "generateUnitsClock", "generateGeometry", "generateWord", "generateTextMisc", "generateGrid", "generateGame24", "module", "exports", "register", "registerSection", "fromSection", "hasGenerator", "showType", "generateOne" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/generator/registry.js:";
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