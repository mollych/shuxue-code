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
                var q = void 0;
                var k = c;
                var m = [];
                var r, n, o, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = q;
                                break;

                              case 1:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 3:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = "";
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 8:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 11:
                                k += j[++k];
                                break;

                              case 12:
                                l[j[++k]] = r;
                                break;

                              case 13:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 15:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]].call(q, l[j[++k]]);
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 18:
                                m.push(k + j[++k]);
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = a(l[j[++k]]);
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 22:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 24:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 26:
                                n = [];
                                for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], n, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 28:
                                return l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 31:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 33:
                                throw l[j[++k]];
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 35:
                                l[j[++k]] = {};
                                break;

                              case 36:
                                m.pop();
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (m.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = p;
                        f.push(k);
                        if (0 === m.length) {
                            throw i ? i(p, l, f) : p;
                        }
                        k = m.pop();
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

__TENCENT_CHAOS_VM("KDYCBHhiNmB4YhaaDgxONCR6MiACFBQgACAgeCBODE54SBbYCwh4OnjEAXjkAXjeATp47gF45gF4ygE6eJ4BeNwBeNgBHnjyASACCDZiIAogNmIiGHggFswHGHgMWngkCEgW8AoYeEJ4MHgCIHg4IAggOiDEASDkASDeATog7gEg5gEgygE6IJ4BINwBINgBHiDyAXgCCjZAeEQYIDYY2AaaAiggAgY2YiBgNmIWiAwIPjo+Xj7gAT7CATo+zgE+ygE+5gE6Pl4+4AE+1gE6Plo+0AE+3gE6PtoBPsoBPl46PtIBPtwBPsgBAj7KAT7wAV6AAT4OSHIuXjA8AEg8OEg+fPUBrgEIKjoqxs8CKq7uAyry7wISKrCIAxaCCkAuYngCJHIueCxegAECJgh4OnjuAXjeAXjkATp41gF45gF40AE6eMoBeMoBeOgBRCB4HCDoCvUBMjYCDBQ2ADYyIAIOFHhAICAgNng2GCCEEhaMBDIgAhIUNBogPjTTBGQEfFg+fMMDHyoqTirICNMBMhoCABQaABoyGAICLBwWAio0ABBuCAYcFhAGGhgcABw4HAg0Fr0FCHg6eMwBeOoBeNwBOnjGAXjoAXjSARx43gF43AE2AgYmIGI2NiAgeDY+IIkE5Ag8YggAUAgCPBoIBBwIBgwWCgggOiDMASDqASDcATogxgEg6AEg0gEcIN4BINwBeAIEJjZieHg2NiB4PjaHB68BCCo6KuCVAyrM7QIqhvsDEirAuQISKu7NAhagBjA8AEg8OEgIajpq+uUCapbPAmqAwgQ6au6vBGrAvQJqgLgCOmrutQRqtr8EapihBDpqxs8Caq7uA2ry7wI6arCIA2qY/Adqtr8EOmrKxQJqnvACapboAzpqnvoCapzQAmrmzQI6at7PAmq68AJqqq8EOmrAygJqysUCav6IAwJq6NcEaoTAAWh2ai5IVBJoSFhIrQGPBUBYGCACEHgaICJ8eBwEfHw+fJME2wUCggHOAvgCWJIDWLABFPIB0gJAjANK0gFAEPQCYoYDkgHkAQhqOmrUhwRq4tQDapLABDpq0osDarDiBGqW3gI6aoLAAWr8rgRq3P0DOmqw4gRqnscEapj8Bzpq7MgCari9AmrezwI6aqaJA2rgzQJqiNoDOmrglQNqzO0Caob7AzpqwLkCau7NAmqEwAE6apjuAmrolQNqqq8EOmruzQJq3s8CarTABDpqjr8EakBqoAE6aogBaowBakA6ao6WA2rsuwJqjMgCAmrWugJqhMABaHZqLkhUEmhIWEjfA8EHGBpCGghqOmqY0gJqlpwDapbPAjpqgLgCau61BGqG+wM6asbPAmqu7gNqmPwHOmqA/AJq3tACaoC4Ajpq9NwCasa2BGrm0QI6avLvAmqwiANqhMABEGh2akhUEmhIWD5I2wS9CCR9SBaNBzJ4AhYwIAA2IAxINgZQeDZAElA2AhhUEjYsaDYCEAR4IBpoNnh4AhoaaHhYeAIcMDYCIDYaaHggLAIeCCA6IO4BIN4BIOQBOiDWASDmASDQATogygEgygEg6AFEeCAceLkGxwgaaCwqdgIiCHg6eO4BeN4BeOQBOnjWAXjmAXjQATp4ygF4ygF46AFEIHgcINkEBjIgAiAUeBogPnjrBosDDEBgCDY6NswBNuoBNtwBOjbGATboATbSARw23gE23AEgAggmeGIgIHh4NiA+eLMOtQ1GYBZVCD46Pl4+4AE+wgE6Ps4BPsoBPuYBOj5ePvQBPuoBOj7UAT7qAT7CATo+3AE+Xj70ATo+6gE+1AE+6gECPsIBPtwBXoABPg5Ici5eMDwASDw4SA==", false)(776, [], {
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
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    }
}, [ "module", "exports", "getEnterOptionsSync", "getLaunchOptionsSync", "getApiCategory", "apiCategory", "Number", "scene", "shareEntry", "typeName", "decodeURIComponent", "_shareEntry", "setData", "singlePageShare", "loading", "shareEntryTitle", "roomId", "shareEntryDescription", "reLaunch", "url", void 0, "enterSharedPage" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/share-entry.js:";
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