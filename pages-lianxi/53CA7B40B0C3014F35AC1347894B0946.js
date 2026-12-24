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
                var p = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 2:
                                k[i[++j]] = "";
                                break;

                              case 3:
                                k[i[++j]] = i[++j];
                                break;

                              case 4:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 5:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = p;
                                return k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]] * k[i[++j]];
                                break;

                              case 9:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 10:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;

                              case 15:
                                throw k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 18:
                                j += i[++j];
                                break;

                              case 19:
                                k[i[++j]] = q;
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                n.push(j + i[++j]);
                                break;

                              case 22:
                                n.pop();
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 30:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]] / k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(p, k[i[++j]]);
                                break;

                              case 34:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 38:
                                k[i[++j]] = {};
                                break;

                              case 39:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 40:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 43:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 46:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]] - k[i[++j]];
                                break;
                            }
                        }
                    } catch (o) {
                        o = o;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = o;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(o, k, e) : o;
                        }
                        j = n.pop();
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

__TENCENT_CHAOS_VM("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", false)(2154, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "require", "module", "exports", "P", "width", "height", "margin", "fillStyle", "fillRect", "textBaseline", "qr", "drawImage", "font", "textAlign", "fillText", "qpx", "options", "title", "titleH", "Array", "isArray", "subtitleFields", "length", "forEach", "measureText", "strokeStyle", "lineWidth", "beginPath", "moveTo", .45, "lineTo", "stroke", void 0, "headerH", "showAnswer", "type", "si", "secHeadH", "get", "form", "cols", "h", "rowH", "vmode", "bond", "picType", "layout", "abacusMode", "sec", "anim", "questions", "drawCell", "Math", "max", "drawPage" ], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lianxi/shared/render/page.js:";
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