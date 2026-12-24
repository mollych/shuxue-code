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
                var n, o, p, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 1:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 3:
                                k[i[++j]] = {};
                                break;

                              case 4:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                j += i[++j];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                o = [];
                                for (p = i[++j]; p > 0; p--) o.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], o, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 9:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 10:
                                return k[i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                l.pop();
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                return k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                j += i[++j];
                                break;

                              case 19:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 21:
                                k[i[++j]] = n;
                                throw k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 23:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(m);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = n;
                                break;

                              case 28:
                                k[i[++j]] = "";
                                break;

                              case 29:
                                k[i[++j]] = i[++j];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]];
                                l.push(j + i[++j]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = m;
                                break;

                              case 34:
                                l.push(j + i[++j]);
                                break;

                              case 35:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 36:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        n = q;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(q, k, e) : q;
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

__TENCENT_CHAOS_VM("BiYeHhgmHioSEg4wBAAcBAIWIAQEQBoKuA0YMAAiIgIUIgAiLgIWABYiLi4cADQmFiIuAiaeDGUqGBhCOjoSABxcEBJYOlxYWAJYsgzcCzYSPjASRDUiEgIYEgASGAIaBDoSGDgYRhi6vwIYsO0CGObfBEYYkJUDGJrFBBjc/QMmGOLkAiYYyrQETCY6EhgwGhQoSmJgOC4CCEISTlwCCDoiXCBcEjpc6ArSAkpiMlZgAgZCEk5cAgY6IlwgXBI6XLgD3AMG4AJSwAICzAGeAkrIAkTEAjLIAjboATo6AkhcOk46AgQSIjoMVlwSVlZxCjoeNj4oOkSZAiI6AhQ6ADoSAiAAGDoSEhYATDQYOhIoGhQoSmIuVDQCCkISTlwCCjoiXCBcEjpc9gLKAUISOhgAHDoUGDgSOjg4Ajj0AowDPhQIDhoEABYEAj4sChYeGgBOGAIAEhQYKDgSAAI4XcQCOjoCSFw6TjoCCBIiOgxUXBJUVLcBPhAIDkoEAEAEAj4mCk4SAgA6EBIoWDoAAljfBIoHOjoCSFw6TjoCChIiOjweXBJIHh4uYjQeFGIWXEAATjoCBjhcOiSlBD5eRiSYATo6AkhcOk46AgYSIjoMOFwSODjXBA4aBAASBAI+EAoOHBoAFhIAHhgcFhgWXEAATjoCCh5cOi5iNB4UYiw6ADYUOiSTBAI4EQYGNiSjBD4iXhhiMgIEQhJOXAIEOiJcIFwSOly4BfcEEhAAHgASAAgoAAgmAETQBRokCgI89QHIBBAEEiYYiwMAMBAAGBAEECYY6QEAMB4AGE4YAgwYABg4FkYWgAEWxAEWwgFGFsQBFsoBFtgBRhZeFuQBFuoBRhbcARboARbSAUYW2gEWygEWXkYW0AEWygEW2AFGFuABFsoBFuQBRhbmARZeFugBRhbyARbgARbKAUYW3gEWzAEWXCYW1AEmFuYBChwYFjASABw4HEYc4AEc1gEcvgFGHMIBHOoBHMgBRhzSARzeARy+AUYc5gEcygEc6AFGHOgBHNIBHNwBJhzOASYc5gEwKAAcGBwWAgQ6GAJIGhhKHBYaGgIGOhYASBgWShwaGBgCCEgaFkocGBoaAgpIGBYuHBoYMCYAHCIcAg4cABwYAhAGGg4WAhIgHgBKGhYgIAIcEAYQKB4W+QsALhogFg4WAh4gEABKGhYgIAIiEAQQKBaHCAAuGiAWLhwYGkIaFBoCWGQOBl4kowUGJD5GJD48RgI8/AHjBB4eGCYeFlxAAE46AghUXDokvwkWXEAATjoCBFZcOiSTCyxcACQQXD5GJD48RgI8ngHBBSoYGDYuPiouROUNIi4CGC4ALhYCGgQiLhY4FkYW9q8EFqzPAhbm3wRGFpCVAxaaxQQW3P0DRhbi5AIWyrQEFpj8B0YW5PcCFrzbAhaAwARGFrD7BBbIrgQW+MACTBIiLhYqFhYgADISFhQSOFxGXN4BXMQBXNQBRlzKAVzGAVzoARY6SgAKEjpGIDxcEjyLCc0C", false)(506, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    }
}, [ "length", void 0, "inviteSound", "countdownSound", "gameBgm", "endSound", "require", "module", "exports", "getDefaultAudioSettings", "wx", "getStorageSync", "console", "warn", "loadAudioSettings", "normalizeAudioSettings", "setStorageSync", "saveAudioSettings" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG config/audio-settings.js:";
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