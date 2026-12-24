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
                var p, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] < i[++j];
                                break;

                              case 3:
                                j += i[++j];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 5:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = "";
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(l);
                                return k[i[++j]];
                                break;

                              case 10:
                                throw k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 14:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 16:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 19:
                                k[i[++j]] = p;
                                break;

                              case 20:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                m.push(j + i[++j]);
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 25:
                                k[i[++j]] = null;
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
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

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 33:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 34:
                                k[i[++j]][i[++j]] = k[i[++j]];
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
                                } catch (u) {}
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 38:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 40:
                                k[i[++j]] = i[++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 44:
                                m.pop();
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 46:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 48:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 49:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 50:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 51:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 52:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 53:
                                k[i[++j]] = {};
                                break;

                              case 54:
                                k[i[++j]] = l;
                                break;

                              case 55:
                                return k[i[++j]];
                                break;

                              case 56:
                                k[i[++j]] = p;
                                k[i[++j]] = k[i[++j]];
                                m.push(j + i[++j]);
                                break;

                              case 57:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                m.pop();
                                break;

                              case 58:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (m.length > 0) {
                            f = j;
                            e = [];
                        }
                        p = q;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(q, k, e) : q;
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

__TENCENT_CHAOS_VM("ZhQiAC4eFEIekBrcLIAC+gEgqAKCA7wCjgPAAfQCTIgCiAICfEoeCAAwBAA+EgQCGAoaMAAQIgwiygEizAEMIswBIsoBDCLGASLoARYoGh4iVCICEhoeIg4WGg4mFkImlB+6KVRGAgIwNEZgSDA0WAaWEVgGuB9UHgIgHgAeVBQCKioeFGI2KkI23CuKESz+ImYgSAAIGigCECYMJuABJuQBDCbKASbMAQwmygEm6AEMJsYBJtABDCbKASbIAQwmpgEm3gEMJuoBJtwBGibIARY4IBomWFhIOjpKLkAAMDYAVCQCMDoaJBYeLjA6SBQUPAAW5hoERBAAFgIQFq45AhwAFjwEECQWiQMCRBIAFgYQHBIWwBEEJAAWVBYCVhYAFhAaDBqGARpoDBqMARpgDBpgGmoMGmIaaAwahAEaYAwahgEaZgwaYBpiDBpoGowBDBqCARpkDBpyGmwMGmwaiAEMGmIaZgwahAEacgwabBpsDBpgGnIMGmgabAwaXBrUARoa5gFWFBYaVBoCWBYUGigiABZUFgJaFgAWZhoCXGoUZiACTjwEIiQmwBYEXBQgJkomAl4gJAAKFCYgIAJiPAQkEiaIKARcFCAmSiYCAiAcAAoUJiAgAnI8BBwSJvIEBFwUICZKJgJ0IBIAXBQmIFwWGhRIFBQ2NAgAQgAoQgA0SkAIAjQIBCBEAChEADQcHgAcACAuAEoUBAAgBAJKMAQEIgQGSioECEoECko6BAw0FABUGgIgGgAaVCwCIjIaLGAsMhpcNEAsKB4ALEosHgA0AiQqMgIaMiw0GjwGFCAeGpYjAEQcABoUFB4wHEQiICpKQhriCAAuABpKGh4ANAI6ACwaNDQuACJILBo0SjQeACwCPFpINCxI2C7eCkIWuinXByYwFDBKJCIAHBIAVhgkHEggIFQ8Aho0IDxUPAIKKjQ8QirGFcQTEigWABQoFA5ORGJKEkJKmC74E0gsLCZGFEZCFoEB4BRKLDgAKi4AEB4MHuABHuQBDB7KAR7MAQweygEe6AEMHsYBHtABDB7KAR7IAQwepgEe3gEMHuoBHtwBGh7IARYULCoebhRCEqUBvg1KKAgAEggCSkAEAEwEAg46ClQqAhwuKCpCLpQnjAhYBtYGVBoCGiIeGlQaAh4gIhpiJiBCJvgakBtmGAJqKioANipOGDYGqBlKLB4AKC4AEBQMFOYBFN4BDBTqARTcARoUyAEWOCwoFEooLgAwAiZKLC4APgIoOBAsPlI4ECgUEEoQLgAmAigyKFI4KBA+KEooGgAQMgAIPhACVjgoPg4kOEhCQnBGIka9A1gG6hhUKgJoRCgqDk5EYkoSQkqqKooQcCAYIMQPZiAQAC4kIFhIOjo+GAQAFgoUGAAuGhRuGkooCAAiCAJKRAQAQAQCSkgEBBAEBkosBAg2BApKIEQAMAIGACYgMDBAABggJjBCILoYkhxCNIAJ3wxwIEIg+gdKIDoAPBgAVjggPFhIQEBCGpQPvCNIFBRIGBhUSAIgSABIVD4CUFBIPmo+ZjoCUhAQDBCyvwQQpsEEDBCw4gQQhJoDDBDslwMQwJcDDBCqswMQrpwDGhD2rwQKPjoQEAJUEDoMOtwBOt4BDDrcATrKAVw+EDoiKFBIPkggIFQwAi4uGjBONC6QA2I0NEI0+QGWEVRGAgZKLEZCSvIOkhlKLgQAHAQCSjgEBCIEBkoYBAg0BApKGgQMJAQOShYEEDIEEg4gCkosLgAqAigAHiwqKhwAGCweKkIs/wfJEizhBFQwAgRGNDBgFEY0WAb6E1QUAg4UABRKKhoAHgIUOCwqHlYQFCxKLDgAFC4AEB4MHuYBHt4BDB7qAR7cARoeyAEWECwUHjwKLho0JBYesiYCZhQyAFYQHhRIJiZCLgbAHFQqAmZEKCpCRPMJkwZKNB4AGgJEOCw0GjwUHB4gLkJKOhQwKhrmBQAiSCw0GkoQHgA4AkpmGEQAQhjmCPYiSjg2AD4uAFYkOD5IQkI2UAgAMAACMABQUAgCIBIAKBIAUBxGABgAHEIAFgAgJgAOHghKTgQAHAQCZjgEBA4qCjwOMBZOJhgSHFCNDwZERgBQDDAWRiYSTlDHBwQYAFBUUAJIPh5QHiQ+BEIkqgbuHDY+CAAYAAIYAD4yCAIgLgBKJAQAOgQCSj4kADQYAFYWPjRKNDoAPhgAVhY0PlQ+AiA+AD5UNAIiFj40QhaoC8YDJjwUPKABxAMG2AOQAYoD1AK4AWCYAYwBMMAD+gLAAhwcEAAcABwSACQAICIALJoeWAaFFVhIQkJKMhoAHDYAZhYSABYqMhwWbioSMCoALjAuVBwCIBwAHFQWAiIeHBZCHu4Quw5UFAIOFAAUSigYACwCFDg4KCxeJBQ4ODIACBQ4Ako4RgAsAkg4KDgsaCwUKCwsLI8N2wRKEgQAFgQCZiIEBA4QCkoeEgAkAmAAHB4kJBYAGBgcJEIYxxCOH2Y2GABCNroK5xhKOgQAPAQCShgEBBYEBkoyBAhGBApKNgQMLgQOSh4EEBoEEmYsOgAuOCxCOK4e5gFIQEBUFAIgFAAUVCwCUCAULGosSiQCUhYaAAosJBYWAlQQJAwk3AEk3gEMJNwBJMoBXCwWJCIYIBQsDhAYSCYmVD4CID4APlRIAlAoPkhCKJsMjB1KJAgAFAgCShAEABoEAjoYCi4QAFYmLhQOKCYOHChCHLALvBxIQkJsPlBQBDg6HlBoJD46JCQk9hb6DEoyRAAaAihaFjIaFukT+AFCNPENngVUKgJqGE4qQhjJDaMRSBYWDkgYChA4GEgeAG5IJiAUIEgwMEosCAA6CAIOMgo4Riw6DjRGQjSYFKQCQkptwAdKGggALAQASiYEAhwEBEoqBAZABAhKNgQKLiwAVCQCBjAuJCQkJgAoMCQorg20EUoiEAAcHgBWGiIcSBgYCBooAkoyLAAmAkg4IDImGBYaIEIWshPfHVQ8Agg0IDxqPGYUAgoqGAJQGDwUUCIqNCA8SBYWEBAMEOQBENIBDBDOARDQARoQ6AEGjhZUGgIcJh4aQibBFPQVSEBA+gHsAwJwLiyCA9ABhgKOApQB0AHqA5ICdMADmgPqA6gC1gHoAxS8AmY8SgAQNAw04AE05AEMNMoBNMwBDDTKATToAQw0xgE00AEMNMoBNMgBDDSmATTeAQw06gE03AFMNMgBKjwgNDRKABA8DDzmATzeAQw86gE83AEaPMgBFio0IDxUPAIaKiA8QiqnGKAFZjBIABAgDCDmASDeAQwg6gEg3AEaIMgBNBIwKCAiBvIRVC4CMDAaLmI0MEI0owqDICylE0oWGAA0AmBUPgIgPgA+VDwCIiA+PGA8ID5cFjQ8KC4APEo8LgA0AiQqFgIgFjw0IDwGGC46IIUKAA4mIEogLgA0AkQ4PCA0Iio8ICZKPC4AIAI6ODQ8ICIqNDwmSjQuADwCSlIqMjQ8Mko8LgA0Ak5yIDw0KiA8SEBAQjbcCPURcCZWJuAGSiY2ABpEABAgDCDgASDkAQwgygEgzAEMIMoBIOgBDCDGASDQAQwgygEgyAEMIKYBIN4BDCDqASDcARogyAEWPiYaIFhYSDo6PARATCSjDwQOGigQFgwWXhbmAQwW6AEWwgEMFugBFtIBDBbGARZeDBbaARbgAQwWZhZeQhKxBv4CSiQEABwEAmYYJAAuIhhCIuIJbBBGDEbmAUbeAQxG6gFG3AEaRsgBaEpGOkpKSswQzxVmIBIAFiYgHhZINDRINDRCKuUH5wlwMDgw+x1YBvsUSBISShwWABgCFlIiQBwYQFhIQkIs1RlKIEQAMAImWhIgMBKyDPMFNiYaAC4CKC4AKBAsDCzarwQs5t8EDCzUnAMs+oMEDCzakgMs/JQDDCyY/Acs7q8EDCyaxwQsqq8ENBwmJC4sSCIiSjAmAC4CLDIkUjQkMC4kSi4mADACFjI+UjQkLjAkYjQaQjSDDJcYEBAMEO4BEOQBDBDeARDcARoQzgEG3gxKFjYAHAJgODIWHAIuADIyLgBCMsIH4xEQIgwi2q8EIubfBAwi1JwDIvqDBAwi2pIDIvyUAwwimPwHIt7PAgwi8sIDIrDiBAwi3NsDIprHBBoiqq8EBqACQibZHtwLJjwUPFRGAggwLEZqRmYSAgoqHAJCHEYSQiJKMCxGSEBASiIeABoCJgAWIhoaFAAYEBYabhBCHukBkyFIOjomIBQgDhAYSCYmSh4EACQEAmYUBAQOEgpKFh4AIgIGABoWIiIkABgQGiJCEIsBiARKJCYAMAIsAC4kMDAcABgoLjBCKOMD2xxwPDI8hwJYBvELSCYmKEIAIko6HAA+MABWUDo+Sj44ADowAFZQPjpKOhIAPgJIWlA6PlDwAbcREio0ABQqFFQoAkAoAChULAJCOCgsYCw4KEo4GAAoAj44FDgoRigsFAQSKPQDQhKJJKUVNhYIADYAAjYAFhYIAiASACgSABYgLgBKGgQAJAQCDiIKShY2ABwCHFoeFhwepxazA0ogHgAiAhIAHCAiIhQAGBocIkIanRCKBEpQMAA+AgZqOlxQPjpEFgA6CDAWHEI6+ggAJgA6SjowAD4CCHRQOj4+LAIKKkgAEEg+LBAiGlA6PmY+GABWGj5ISCAgbhBCKMUHvSBIHBxKGBwAFAI+VCACQCAAIFQaAkIWIBpgGhYgUiIaGBQaSBISVDQCDjQANFQ8AhQUTjxWLjQULNEEVBQCFlZOFEJW2AKDMEoqNgAWAhJmHBIAUjAcKhYcShw2ABYCEFQqAkwqACo8CDYuEiQyrAEAUDjwLhYUKjI4UjAUHBYUSCwsMkZcLDpGLIcLVEYCAkg0RkJItzHhJnAYLBhCZhgeAC4kGFhIQkJIICBUKgIaGCgqVCoCZC4YKkIunR/jAiYYFBhIGBhCJE6tCUoeBAASBAJKFAQEEAQGShweACACYAAiHCAgEgAYGiIgQhr/BI0kUDoEOCIeOgajB1QUAhY0ThRUFAIYPDQUYFY8NFgGxxMOUhJKIEQAMAImOCYgMGgwJlIwMDDzFgZKMEAAJgI+VCACQCAAIFQyAkJKIDJgMkogUhYyMCYySjJAACYCFFQwAkwwADAwShAAILDqARYaMEogUhYaMiYaVBoCTiZSGmAWJlJKJkQAGgImODImGmgWMlIWFhbhK40ZJhYUFkImmw+DD2Q2FhBUGAJsGAAYVCoCbkgYKlAqCFQwAmwwADBUPAJwODA8YDw4MEA4KjwiPEgYOGQ4NjwQPAw8XDzaAQw84AE8ZmQ2ODwWPCQaNmIePEgcHEgmJkJKmxf7DEoaSgAsQgA4GBosDkgYChA4GEgeAG5ISiweADQCPDgaLDQ8BBwgNO8RACJIGiw0BqkkDkpOQkqTG+USSh4EACgEAkoiBAQaBAYOKgpKIB4AFAIGACwgFBQoABgQLBRCED7DAUgiIkggIEggIEo4PAAsAkY4KDgsThIoAEISgwydLkoUIgAsHgBWGBQsVCwCICwALFQUAlAYLBRCGPsesQ42GAgAPAAoPAAYIB4ASjoEABYEAko0BAQmBAZmFAQIPAw6Fh40JjwYtRwCKB4AGEoYFgAuAixmMB4AXBguMCyxCFQwAiAwADBUGAIqPjAYahhKHAIyNhQAVBA8ACo2EAoYHCoqAjRQHJBOXBgqHEocAjYqHgAKGBwqKgI4PAIeHMstAFwYKhwiHD4wGA5AHEocFgAgAiwAGBwuHB4AGCIYHEIi+xS3JEogCABKBAAOVApUFAIOFAAUVDQCEDwgNF5AFDw8AhIyFFJAFCA8FFQ8AgY0IDw6TjRSAgYyIlI0FCA8FA40TkI0zQzdHA==", false)(1529, [], {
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
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ null, "stop", "destroy", "reading", "setData", "speaking", void 0, "clearTimeout", "promptTimer", "pendingPrompt", "timer", "task", "abort", "data", "visible", "done", "wx", "createInnerAudioContext", "obeyMuteSwitch", "sound", "prefetchedSound", "downloadFile", "pending", "statusCode", "tempFilePath", "url", "timeout", "success", "fail", "onError", "onPlay", "started", "Date", "now", "onEnded", "currentTime", "length", "src", "setTimeout", "play", "showToast", "title", "icon", "require", "forestUrl", "module", "exports", "read", "effect", "readQuestion", "effectsOn", "drag", "circleBatch", "warned", "Math", "floor", "random", "feedback", "stopEffect" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG package-brain/engine/speaker.js:";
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