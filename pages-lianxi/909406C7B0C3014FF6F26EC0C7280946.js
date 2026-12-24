var t = require("../@babel/runtime/helpers/objectSpread2.js"), n = require("./4016C206B0C3014F2670AA017BFA0946.js"), r = {
    ">": 1,
    "<": 1,
    "=": 1
}, e = {
    "+": 1,
    "-": 1,
    "−": 1,
    "×": 1,
    "÷": 1
};

function i(t) {
    for (var n = [], r = "", e = function() {
        "" !== r && (n.push({
            t: "txt",
            s: r
        }), r = "");
    }, i = String(null == t ? "" : t), a = 0; a < i.length; ) {
        var l = i.charAt(a);
        if ("(" === l && " " === i.charAt(a + 1) && ")" === i.charAt(a + 2)) e(), 
        n.push({
            t: "blank"
        }), a += 3; else if ("○" === l) e(), n.push({
            t: "circle"
        }), a++; else if ("{" === l) {
            var u = i.indexOf("}", a);
            if (u < 0) {
                r += l, a++;
                continue;
            }
            var o = i.slice(a + 1, u).split("/");
            e(), n.push({
                t: "frac",
                n: o[0] || "",
                d: o[1] || ""
            }), a = u + 1;
        } else r += l, a++;
    }
    return e(), n;
}

function a(t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n].t;
        if ("blank" === r || "circle" === r) return t;
    }
    for (var e = 0; e < t.length; e++) {
        var i = t[e];
        if ("txt" === i.t) {
            var a = /(^|[^0-9a-zA-Z])x([^0-9a-zA-Z]|$)/.exec(i.s);
            if (a) {
                var l = a.index + a[1].length, u = t.slice(0, e);
                return l > 0 && u.push({
                    t: "txt",
                    s: i.s.slice(0, l)
                }), u.push({
                    t: "blank"
                }), l + 1 < i.s.length && u.push({
                    t: "txt",
                    s: i.s.slice(l + 1)
                }), u.concat(t.slice(e + 1));
            }
        }
    }
    return t;
}

function l(t) {
    var n = /^(\d*)\{(\d+)\/(\d+)\}$/.exec(String(null == t ? "" : t));
    return n ? {
        w: n[1],
        n: n[2],
        d: n[3]
    } : null;
}

function u(t) {
    return r[t] ? "sign" : e[t] ? "op" : "num";
}

var o = {
    text: 1,
    compose: 1,
    frac: 1,
    expr: 1,
    vertical: 1,
    clock: 1,
    split: 1,
    bond: 1,
    angle: 1,
    cubes: 1,
    shape: 1,
    solid: 1,
    picture: 1,
    abacus: 1,
    pexpr: 1,
    foureq: 1,
    word: 1
}, s = {
    angle: 1,
    cubes: 1,
    shape: 1,
    solid: 1
};

function c(t, n) {
    var r = {
        t: "fracblank",
        hasW: "" !== t.w
    };
    return "" !== t.w && (r.wbi = n.length, n.push({
        kind: "num",
        expected: t.w
    })), r.nbi = n.length, n.push({
        kind: "num",
        expected: t.n
    }), r.dbi = n.length, n.push({
        kind: "num",
        expected: t.d
    }), r;
}

function f(t) {
    if (t.text) return t.text;
    var n = t.operands || [], r = t.ops || [];
    if (3 === n.length && 2 === r.length && 1 === t.paren) return "(" + n[0] + " " + r[0] + " " + n[1] + ") " + r[1] + " " + n[2];
    if (3 === n.length && 2 === r.length && 2 === t.paren) return n[0] + " " + r[0] + " (" + n[1] + " " + r[1] + " " + n[2] + ")";
    for (var e = "", i = 0; i < n.length; i++) e += (i ? " " + r[i - 1] + " " : "") + n[i];
    return e;
}

function p(t) {
    for (var n = 1; t-- > 0; ) n *= 10;
    return n;
}

function h(t, n) {
    if (n <= 0) return String(t);
    for (var r = p(n), e = String(t % r); e.length < n; ) e = "0" + e;
    return Math.floor(t / r) + "." + e;
}

function g(t, n) {
    for (var r = [], e = t.length - 1; e >= 0; e--) {
        var i = t.charAt(e);
        i >= "0" && i <= "9" ? (r.unshift({
            t: "b",
            bi: n.length
        }), n.push({
            kind: "num",
            expected: i,
            one: 1
        })) : r.unshift({
            t: "c",
            ch: i
        });
    }
    return r;
}

function v(t, n) {
    var r = String(null == n.answer ? "" : n.answer), e = i(f(n)), a = e.length ? e[e.length - 1] : null, l = a && "txt" === a.t ? a.s.replace(/\s+$/, "") : "";
    "=" !== l.charAt(l.length - 1) && e.push({
        t: "txt",
        s: " = "
    }), e.push({
        t: "blank",
        bi: 0
    });
    var o = (n.ops || []).indexOf("÷") >= 0 ? "choice" : u(r);
    return {
        title: t.title || "",
        form: "vertical",
        tokens: e,
        blanks: [ {
            kind: o,
            expected: r
        } ]
    };
}

function d(t) {
    return String(t).replace(".", "").replace("-", "").length;
}

function b(t, n, r) {
    if ("×" !== t) return 0;
    var e = String(n), i = String(r);
    if (e.indexOf(".") >= 0 || i.indexOf(".") >= 0) return 0;
    if ("0" === i.charAt(i.length - 1)) return 0;
    var a = /0*$/.exec(e)[0].length;
    return a < e.length ? a : 0;
}

function k(t, n, r, e, i) {
    for (var a = [], l = 0, u = 0; u < n.length; u++) {
        var o = n.charAt(u);
        o >= "0" && o <= "9" ? ("copy" === r || l === e ? (a.push({
            t: "b",
            bi: i.length
        }), i.push({
            kind: "num",
            expected: o,
            one: 1
        })) : a.push({
            t: "c",
            ch: o
        }), l++) : a.push({
            t: "c",
            ch: o
        });
    }
    return {
        op: t,
        b: 1,
        cells: a
    };
}

function x(t, n, r, e) {
    e = e || "";
    var i = (n.operands || []).map(String), a = (n.ops || []).map(function(t) {
        return "−" === t ? "-" : t;
    }), l = String(null == n.answer ? "" : n.answer);
    if (a.length !== i.length - 1 || a.length < 1) return null;
    if (a.indexOf("÷") >= 0) return null;
    if (r && 3 !== i.length) return null;
    var u = [], o = 0;
    if (2 === i.length) {
        if (!e) return null;
        var s = i[0], c = i[1];
        if ("×" === a[0] && d(c) > d(s)) {
            var v = s;
            s = c, c = v;
        }
        u.push({
            top: s,
            op: a[0],
            bot: c,
            resStr: l,
            botPad: b(a[0], s, c)
        });
    } else {
        "dig" === e && (e = "copy");
        var x = 0;
        i.forEach(function(t) {
            x = Math.max(x, function(t) {
                var n = String(t).indexOf(".");
                return n < 0 ? 0 : String(t).length - n - 1;
            }(t));
        });
        for (var S = i.map(function(t) {
            return function(t, n) {
                var r = (t = String(t)).indexOf("."), e = t, i = "";
                for (r >= 0 && (e = t.slice(0, r), i = t.slice(r + 1)); i.length < n; ) i += "0";
                return parseInt((e || "0") + i.slice(0, n), 10) || 0;
            }(t, x);
        }), w = function(t, n, r) {
            return "+" === n ? t + r : "-" === n ? t - r : Math.round(t * r / p(x));
        }, A = 0, E = 0; E < a.length; E++) "×" === a[E] && A++;
        if (A > 0) {
            if (r || 3 !== i.length || 1 !== A) return null;
            if ("×" === a[0]) {
                var q = w(S[0], "×", S[1]);
                if (q < 0) return null;
                var O = w(q, a[1], S[2]);
                if (O < 0) return null;
                u.push({
                    top: i[0],
                    op: "×",
                    bot: i[1],
                    resStr: h(q, x)
                }), u.push({
                    top: {
                        echo: 1
                    },
                    op: a[1],
                    bot: i[2],
                    resStr: h(O, x)
                });
            } else {
                var y = w(S[1], "×", S[2]);
                if (y < 0) return null;
                var $ = w(S[0], a[0], y);
                if ($ < 0) return null;
                u.push({
                    top: i[1],
                    op: "×",
                    bot: i[2],
                    resStr: h(y, x)
                }), u.push({
                    top: i[0],
                    op: a[0],
                    bot: {
                        echo: 1
                    },
                    resStr: h($, x)
                }), o = 1;
            }
        } else if (2 === r) {
            var I = w(S[1], a[1], S[2]);
            if (I < 0) return null;
            var M = w(S[0], a[0], I);
            if (M < 0) return null;
            u.push({
                top: i[1],
                op: a[1],
                bot: i[2],
                resStr: h(I, x)
            }), u.push({
                top: i[0],
                op: a[0],
                bot: {
                    echo: 1
                },
                resStr: h(M, x)
            }), o = 1;
        } else if (1 === r) {
            var z = w(S[0], a[0], S[1]);
            if (z < 0) return null;
            var N = w(z, a[1], S[2]);
            if (N < 0) return null;
            u.push({
                top: i[0],
                op: a[0],
                bot: i[1],
                resStr: h(z, x)
            }), u.push({
                top: {
                    echo: 1
                },
                op: a[1],
                bot: i[2],
                resStr: h(N, x)
            });
        } else for (var j = S[0], P = 0; P < a.length; P++) {
            if ((j = w(j, a[P], S[P + 1])) < 0) return null;
            u.push({
                top: 0 === P ? i[0] : {
                    echo: 1
                },
                op: a[P],
                bot: i[P + 1],
                resStr: h(j, x)
            });
        }
        if (Math.abs(parseFloat(u[u.length - 1].resStr) - parseFloat(l)) > 1e-9) return null;
    }
    for (var F = [], T = [], C = function(t) {
        var n = 0;
        return t.forEach(function(t) {
            String(t).split("").forEach(function(t) {
                t >= "0" && t <= "9" && (n += +t);
            });
        }), n;
    }(i), W = 0, Z = null, B = 0; B < u.length; B++) {
        var K = u[B], Q = B === u.length - 1 ? l : K.resStr, X = [];
        K.top && K.top.echo || X.push({
            op: "",
            v: K.top
        }), X.push({
            op: K.op,
            v: K.bot,
            pad: K.botPad || 0
        });
        var D = X.map(function(t) {
            if (t.v && t.v.echo) return {
                op: t.op,
                e: 1,
                cells: Z
            };
            var n = String(t.v), r = t.pad || 0;
            if (e) {
                var i = "dig" === e ? m(n, C, W) : -1;
                W++;
                for (var a = k(t.op, n, e, i, F), l = 0; l < r; l++) a.cells.push({
                    t: "c",
                    ch: ""
                });
                return a;
            }
            W++;
            for (var u = n.split(""), o = 0; o < r; o++) u.push("");
            return {
                op: t.op,
                e: 0,
                chars: u
            };
        }), G = g(Q, F);
        T.push({
            rows: D,
            cells: G
        }), Z = G;
    }
    var H = function(t, n) {
        t.forEach(function(t) {
            for (t.rows.forEach(function(t) {
                if (t.chars) for (;t.chars.length < n; ) t.chars.unshift(""); else for (t.e && (t.cells = t.cells.slice()); t.cells.length < n; ) t.cells.unshift({
                    t: "c",
                    ch: ""
                });
            }); t.cells.length < n; ) t.cells.unshift({
                t: "c",
                ch: ""
            });
        });
    }, J = function(t) {
        var n = 0;
        return t.forEach(function(t) {
            t.rows.forEach(function(t) {
                var r = t.chars ? t.chars.length : t.cells.length;
                r > n && (n = r);
            }), t.cells.length > n && (n = t.cells.length);
        }), n;
    };
    o ? T.forEach(function(t) {
        H([ t ], J([ t ]));
    }) : H(T, J(T));
    var L = n.text ? String(n.text).replace(/\s*=\s*$/, "") : f(n);
    return {
        title: t.title || "",
        form: "vertical",
        tokens: [],
        v: {
            steps: T,
            text: L,
            showText: 1,
            twoCol: o
        },
        blanks: F
    };
}

function m(t, n, r) {
    for (var e = 0, i = 0; i < t.length; i++) {
        var a = t.charAt(i);
        a >= "0" && a <= "9" && e++;
    }
    return (n + r) % (e || 1);
}

function S(t, n) {
    var r = function(t) {
        var n = t.paren || 0;
        if (n) return n;
        var r = String(t.text || "");
        return r.indexOf("(") < 0 ? 0 : "(" === r.replace(/^\s+/, "").charAt(0) ? 1 : 2;
    }(n), e = n.operands || [], i = String(t.vmode || ""), a = "2" === i || "4" === i || "3" === i ? "copy" : "5" === i ? "dig" : "";
    if (e.length >= 3 || r || a) return x(t, n, r, a) || v(t, n);
    if (!function(t) {
        var n = t.ops || [];
        return !(n.indexOf("÷") >= 0 || t.paren) && n.length <= 1;
    }(n)) return v(t, n);
    var l = String(null == n.answer ? "" : n.answer), u = e;
    2 === e.length && "×" === (n.ops || [])[0] && d(e[1]) > d(e[0]) && (u = [ e[1], e[0] ]);
    for (var o = 2 === u.length ? b((n.ops || [])[0], u[0], u[1]) : 0, s = [], c = g(l, s), p = c.length, h = u.map(function(t, r) {
        var e = String(t), i = 1 === r ? o : 0;
        return e.length + i > p && (p = e.length + i), {
            op: 0 === r ? "" : (n.ops || [])[r - 1] || "",
            s: e,
            z: i
        };
    }).map(function(t) {
        for (var n = [], r = 0; r < p - t.s.length - t.z; r++) n.push("");
        for (var e = 0; e < t.s.length; e++) n.push(t.s.charAt(e));
        for (var i = 0; i < t.z; i++) n.push("");
        return {
            op: t.op,
            chars: n
        };
    }); c.length < p; ) c.unshift({
        t: "c",
        ch: ""
    });
    return {
        title: t.title || "",
        form: "vertical",
        tokens: [],
        v: {
            rows: h,
            cells: c,
            text: f(n)
        },
        blanks: s
    };
}

function w(t, n, r) {
    if ("poshi" === t) return {
        near: 10,
        far: n - 10,
        bottom: 10 - r
    };
    if ("pingshi" === t) {
        var e = n % 10;
        return {
            near: e,
            far: r - e,
            bottom: 10
        };
    }
    var i = 10 - (n < r ? r : n);
    return {
        near: i,
        far: (n < r ? n : r) - i,
        bottom: 10
    };
}

function A(t) {
    var n = String(t || "").replace(/\s+/g, "").replace(/−/g, "-"), r = /^(\d+(?:\.\d+)?(?:[+\-×÷]\d+(?:\.\d+)?)+)=(\d+(?:\.\d+)?)$/.exec(n);
    if (!r) return null;
    for (var e = [], i = "", a = 0; a < r[1].length; a++) {
        var l = r[1].charAt(a);
        l >= "0" && l <= "9" || "." === l ? i += l : (e.push(i), e.push(l), i = "");
    }
    return e.push(i), e.push(r[2]), e;
}

function E(t, n, r) {
    for (var e = 0; e < t.length; e++) e === t.length - 1 && n.push({
        t: "txt",
        s: " = "
    }), n.push({
        t: "blank",
        bi: r.length
    }), r.push({
        kind: "choice",
        expected: t[e]
    });
}

function q(t, n) {
    var r = [], e = function(t) {
        t = String(t), r.indexOf(t) < 0 && r.push(t);
    };
    return (t.operands || []).forEach(e), (n || []).forEach(e), r;
}

function O(r, e) {
    var o = r.form || "text";
    if ("vertical" === o) return S(r, e);
    if ("expr" === o) {
        var p = function(t, r) {
            var e = (r.operands || []).map(String), i = (r.ops || []).slice(), a = r.paren || 0;
            if (e.length < 2 || i.length !== e.length - 1) return null;
            var l = y(String(null == r.answer ? "" : r.answer).split("=").pop()), u = n.reduceSteps(e, i, a);
            if (!u.length) return null;
            if (Math.abs(parseFloat(u[u.length - 1].parts[0]) - parseFloat(l)) > 1e-9) return null;
            var o = [ {
                t: "eqpad"
            }, {
                t: "txt",
                s: f(r).replace(/\s*=\s*$/, "")
            } ], s = [];
            return u.forEach(function(t) {
                var n = t.news || (t.newIdx >= 0 ? [ t.newIdx ] : []);
                o.push({
                    t: "br"
                }), o.push({
                    t: "txt",
                    s: "= "
                });
                for (var r = 0; r < t.parts.length; r++) r > 0 && o.push({
                    t: "txt",
                    s: " " + t.ops[r - 1] + " "
                }), n.indexOf(r) >= 0 ? (o.push({
                    t: "blank",
                    bi: s.length
                }), s.push({
                    kind: "choice",
                    expected: t.parts[r]
                })) : o.push({
                    t: "txt",
                    s: t.parts[r]
                });
            }), {
                title: t.title || "",
                form: "expr",
                tokens: o,
                blanks: s
            };
        }(r, e);
        if (p) return p;
    }
    if ("clock" === o) return function(t, n) {
        for (var r = String(null == n.answer ? "" : n.answer), e = n.text ? i(n.text) : [], a = 0; a < e.length; a++) if ("blank" === e[a].t) {
            e[a].bi = 0;
            break;
        }
        return {
            title: t.title || "",
            form: "clock",
            tokens: e,
            face: {
                kind: "clock",
                hour: n.hour || 12,
                minute: n.minute || 0
            },
            blanks: [ {
                kind: "choice",
                expected: r
            } ]
        };
    }(r, e);
    if ("split" === o) return function(t, n) {
        var r = n.operands || [];
        return {
            title: t.title || "",
            form: "split",
            tokens: [],
            face: {
                kind: "split",
                n: String(r[0] || ""),
                a: String(r[1] || ""),
                b: String(r[2] || ""),
                blank: n.blank || 1
            },
            blanks: [ {
                kind: "choice",
                expected: String(null == n.answer ? "" : n.answer)
            } ]
        };
    }(r, e);
    if ("bond" === o) return function(t, n) {
        var r = n.operands || [], e = parseInt(r[0], 10) || 0, i = parseInt(r[1], 10) || 0, a = (n.ops || [])[0] || "+", l = t.bond || "coushi", u = w(l, e, i), o = String(null == n.answer ? "" : n.answer), s = function(t) {
            return {
                kind: "choice",
                expected: String(t)
            };
        };
        return {
            title: t.title || "",
            form: "bond",
            tokens: [],
            face: {
                kind: "bond",
                a: e,
                b: i,
                op: a,
                method: l
            },
            blanks: [ s(u.near), s(u.far), s(u.bottom), s(o) ]
        };
    }(r, e);
    if (s[o]) return function(t, n) {
        var r = t.form, e = String(null == n.answer ? "" : n.answer), i = "答案", a = "", l = n.unit || "";
        return "angle" === r ? i = "角的度数" : "cubes" === r ? (i = "小方块个数", a = " 个") : "shape" === r ? "perimeter" === t.metric ? (i = "周长", 
        a = " " + l) : (i = "面积", a = " " + l + "²") : "surface" === t.metric ? (i = "表面积", 
        a = " " + l + "²") : (i = "体积", a = " " + l + "³"), {
            title: t.title || "",
            form: r,
            tokens: [],
            face: {
                kind: r,
                q: n,
                metric: t.metric || "",
                label: i,
                suffix: a
            },
            blanks: [ {
                kind: "choice",
                expected: e
            } ]
        };
    }(r, e);
    if ("picture" === o) return function(t, n) {
        var r = t.picType || "carton";
        return {
            title: t.title || "",
            form: "picture",
            tokens: [],
            face: {
                kind: "picture",
                q: n,
                picType: r,
                anim: n.anim || 0,
                needAnim: "carton" === r,
                label: "数量",
                suffix: " 个"
            },
            blanks: [ {
                kind: "choice",
                expected: String(null == n.answer ? "" : n.answer)
            } ]
        };
    }(r, e);
    if ("abacus" === o) return function(n, r) {
        var e = String(null == r.answer ? "" : r.answer).split("|");
        return {
            title: n.title || "",
            form: "abacus",
            tokens: e.length > 1 ? [ {
                t: "txt",
                s: "读作："
            }, {
                t: "blank",
                bi: 0
            }, {
                t: "txt",
                s: " 写作："
            }, {
                t: "blank",
                bi: 1
            } ] : [],
            face: {
                kind: "abacus",
                q: r,
                needAnim: !1,
                label: "计数器示数",
                suffix: ""
            },
            blanks: e.map(function(n, i) {
                return Object.assign({
                    kind: "choice",
                    expected: n
                }, e.length > 1 ? t({
                    label: 0 === i ? "读作" : "写作"
                }, 0 === i ? {
                    chineseNumber: Number(r.count)
                } : {}) : {});
            })
        };
    }(r, e);
    if ("pexpr" === o) return function(t, n) {
        var r = [], e = [], i = A(n.answer);
        return i && E(i, r, e), {
            title: t.title || "",
            form: "pexpr",
            tokens: r,
            face: {
                kind: "pexpr",
                q: n,
                layout: t.layout || "",
                anim: n.anim || 0,
                needAnim: !0,
                pool: q(n, i ? [ i[i.length - 1] ] : [])
            },
            blanks: e
        };
    }(r, e);
    if ("foureq" === o) return function(t, n) {
        var r = [], e = [], i = [];
        return String(null == n.answer ? "" : n.answer).split("|").forEach(function(t) {
            var n = A(t);
            n && (E(n, r, e), r.push({
                t: "br"
            }), i.push(n[n.length - 1]));
        }), {
            title: t.title || "",
            form: "foureq",
            tokens: r,
            face: {
                kind: "foureq",
                q: n,
                anim: n.anim || 0,
                needAnim: !0,
                pool: q(n, i)
            },
            blanks: e
        };
    }(r, e);
    if ("word" === o) {
        var h = function(t, n) {
            var r = A(n.answer);
            if (!r) return null;
            var e = [ {
                t: "txt",
                s: String(n.text || "")
            }, {
                t: "br"
            }, {
                t: "txt",
                s: "列式："
            } ], i = [];
            return E(r, e, i), {
                title: t.title || "解决问题",
                form: "word",
                tokens: e,
                face: null,
                pool: q(n, [ r[r.length - 1] ]),
                blanks: i
            };
        }(r, e);
        if (h) return h;
    }
    var g = i("expr" === o ? f(e) : e.text);
    "text" === o && (g = a(g));
    var v = String(null == e.answer ? "" : e.answer);
    "expr" === o && (v = v.split("=").pop());
    for (var d = v.split("|"), b = [], k = function(t) {
        var n = u(t);
        return "compose" === o && "num" === n && "num" !== r.inputMode ? "choice" : n;
    }, x = 0, m = 0; m < g.length; m++) {
        var O = g[m];
        if ("blank" === O.t || "circle" === O.t) {
            var $ = null == d[x] ? "" : d[x], I = "blank" === O.t ? l($) : null;
            I ? g[m] = c(I, b) : (O.bi = b.length, b.push({
                kind: k($),
                expected: $
            })), x++;
        }
    }
    if (0 === b.length) {
        var M = g.length ? g[g.length - 1] : null, z = M && "txt" === M.t ? M.s.replace(/\s+$/, "") : "";
        "=" !== z.charAt(z.length - 1) && g.push({
            t: "txt",
            s: " = "
        });
        var N = null == d[0] ? "" : d[0], j = l(N);
        j ? g.push(c(j, b)) : (g.push({
            t: "blank",
            bi: 0
        }), b.push({
            kind: k(N),
            expected: N
        }));
    }
    return {
        title: r.title || "",
        form: o,
        tokens: g,
        blanks: b
    };
}

function y(t) {
    return String(null == t ? "" : t).replace(/\s+/g, "").replace(/−/g, "-");
}

function $(t, n) {
    var r = y(t);
    return "" !== r && r === y(n);
}

module.exports = {
    tokenize: i,
    markEquationX: a,
    fracParts: l,
    blankKind: u,
    bondPlan: w,
    buildQuestion: O,
    buildPractice: function(t) {
        var n = [], r = [];
        return (t || []).forEach(function(t) {
            o[t.form || "text"] ? (t.questions || []).forEach(function(r) {
                var e = O(t, r);
                e.blanks.some(function(t) {
                    return "" !== String(t.expected);
                }) && n.push(e);
            }) : r.push((t.examName || t.title || "") + "·" + (t.modeName || ""));
        }), {
            questions: n,
            skipped: r
        };
    },
    checkBlank: $,
    judge: function(t, n) {
        var r = t.blanks.map(function(t, r) {
            return $(t.expected, (n || [])[r]);
        });
        return {
            right: r.length > 0 && r.every(function(t) {
                return t;
            }),
            per: r
        };
    },
    reviewText: function(t, n) {
        var r = function(t) {
            var r = (n || [])[t];
            return null == r ? "" : String(r);
        };
        if (t.face) {
            var e = t.face;
            if (s[e.kind] || "picture" === e.kind || "abacus" === e.kind) return e.label + "：(" + r(0) + ")" + e.suffix;
            if ("clock" === e.kind) {
                if (t.tokens.length) {
                    var i = "";
                    return t.tokens.forEach(function(t) {
                        "txt" === t.t ? i += t.s : "blank" === t.t && (i += "(" + r(t.bi) + ")");
                    }), i;
                }
                return "钟面时刻：" + r(0);
            }
            if ("split" === e.kind) {
                var a = [ e.n, e.a, e.b ];
                return a[e.blank - 1] = "(" + r(0) + ")", a[0] + " 分成 " + a[1] + " 和 " + a[2];
            }
            if ("bond" === e.kind) return e.a + " " + e.op + " " + e.b + " = (" + r(3) + ")，拆成 (" + r(0) + ") 和 (" + r(1) + ")，先得 (" + r(2) + ")";
        }
        if (t.v) {
            var l = function(t) {
                var n = "";
                return t.forEach(function(t) {
                    n += "b" === t.t ? r(t.bi) : t.ch;
                }), n;
            };
            if (t.v.steps) {
                var u = t.v.steps.map(function(t) {
                    return l(t.cells);
                }), o = u.pop(), c = t.v.text + " = " + o;
                return u.length && (c += "（分步 " + u.join("、") + "）"), c;
            }
            return t.v.text + " = " + l(t.v.cells);
        }
        var f = "";
        return t.tokens.forEach(function(t) {
            if ("txt" === t.t) f += t.s; else if ("br" === t.t) f += "｜"; else if ("frac" === t.t) f += t.n + "/" + t.d; else if ("blank" === t.t || "circle" === t.t) f += "(" + r(t.bi) + ")"; else if ("fracblank" === t.t) {
                var n = t.hasW ? r(t.wbi) + "又" : "";
                f += "(" + n + r(t.nbi) + "/" + r(t.dbi) + ")";
            }
        }), f;
    },
    planCounts: function(t, n, r) {
        n = null == n ? 5 : n, r = null == r ? 50 : r;
        for (var e = t.map(function() {
            return n;
        }), i = n * t.length, a = t.length - 1; i > r && a >= 0; ) {
            var l = Math.min(e[a] - 1, i - r);
            e[a] -= l, i -= l, a--;
        }
        return t.map(function(t, n) {
            return {
                examId: t.examId,
                modeName: t.modeName,
                count: e[n]
            };
        });
    }
};