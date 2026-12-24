function n(n, r) {
    for (var t = Math.abs(Math.trunc(Number(n))), e = Math.abs(Math.trunc(Number(r))); e; ) {
        var i = t % e;
        t = e, e = i;
    }
    return t || 1;
}

function r(r) {
    if (!r || !r.d) throw new Error("LOCAL_INVALID_FRACTION");
    var t = r.d < 0 ? -1 : 1, e = n(r.n, r.d);
    return {
        n: t * r.n / e,
        d: Math.abs(r.d) / e
    };
}

function t(n, t) {
    return r({
        n: n.n * t.d + t.n * n.d,
        d: n.d * t.d
    });
}

function e(n, t) {
    return r({
        n: n.n * t.d - t.n * n.d,
        d: n.d * t.d
    });
}

function i(n, t) {
    return r({
        n: n.n * t.n,
        d: n.d * t.d
    });
}

function u(n, t) {
    return 0 === t.n ? null : r({
        n: n.n * t.d,
        d: n.d * t.n
    });
}

function a(n, r) {
    return n.n * r.d - r.n * n.d;
}

function o(n, t, e) {
    var i = !1 === t ? n : r(n);
    if (0 === i.n) return "0";
    if (1 === i.d) return String(i.n);
    if (e && i.n > i.d) {
        var u = Math.floor(i.n / i.d), a = i.n % i.d;
        return a ? u + "{" + a + "/" + i.d + "}" : String(u);
    }
    return "{" + i.n + "/" + i.d + "}";
}

function d(n, r, t, e) {
    return {
        title: r,
        examName: n.examName,
        modeName: n.modeName,
        form: t,
        cols: n.cols || 2,
        questions: e
    };
}

function f(n, r) {
    return String(((n.mode || {}).mapConfig || {})[r] || "");
}

function s(n, r, t) {
    var e = "+" === r ? "range_add" : "−" === r ? "range_sub" : "×" === r ? "range_mul" : "range_div", i = Array.isArray(n[e]) ? n[e] : [];
    return i.length ? i[Math.min(t, i.length - 1)] : {
        min: 1,
        max: 8,
        down: {
            min: 2,
            max: 9
        }
    };
}

function l(n, r, t) {
    if (!n || !n.down) return {
        n: t.int(Number(n && n.min) || 1, Number(n && n.max) || 9),
        d: 1
    };
    for (var e = Number(n.min) || 1, i = Number(n.max) || e, u = 0; u < 100; u++) {
        var a = r || t.int(n.down.min, n.down.max), o = t.int(e, i);
        if (1 === a || o < a) return {
            n: o,
            d: a
        };
    }
    return {
        n: 1,
        d: Math.max(2, r || n.down.min)
    };
}

function c(n) {
    var r = [];
    return n.isadd && r.push("+"), n.issub && r.push("−"), n.ismul && r.push("×"), 
    n.isdiv && r.push("÷"), r;
}

function m(n, r) {
    var t = Math.max(2, Number(n.itemcount) || 2) - 1;
    if (n.similarOp && (n.ismul || n.isdiv) && (n.isadd || n.issub)) {
        for (var e = [ n.isdiv ? "÷" : "×" ]; e.length < t; ) e.push(!n.isadd || n.issub && 0 !== r.int(0, 1) ? "−" : "+");
        return e;
    }
    var i = c(n);
    if (!i.length) return [];
    if (n.diffOp) return Array.from({
        length: t
    }, function() {
        return r.pick(i);
    });
    var u = r.pick(i);
    return Array.from({
        length: t
    }, function() {
        return u;
    });
}

function v(n, r) {
    for (var a = n.map(function(n) {
        return {
            n: n.n,
            d: n.d
        };
    }), o = r.slice(), d = 0; d < o.length; ) if ("×" === o[d] || "÷" === o[d]) {
        var f = "×" === o[d] ? i(a[d], a[d + 1]) : u(a[d], a[d + 1]);
        if (!f) return null;
        a.splice(d, 2, f), o.splice(d, 1);
    } else d++;
    for (var s = a[0], l = 0; l < o.length; l++) if ((s = "+" === o[l] ? t(s, a[l + 1]) : e(s, a[l + 1])).n < 0) return null;
    return s;
}

function h(n, r) {
    var t = (n / Math.pow(10, r)).toFixed(r);
    return t = t.replace(/0+$/, "").replace(/\.$/, "");
}

require("../@babel/runtime/helpers/Arrayincludes.js");

var p = [ [ 1, 2 ], [ 1, 4 ], [ 3, 4 ], [ 1, 5 ], [ 2, 5 ], [ 3, 5 ], [ 4, 5 ], [ 1, 8 ], [ 3, 8 ], [ 5, 8 ], [ 7, 8 ], [ 1, 10 ], [ 3, 10 ], [ 7, 10 ], [ 9, 10 ], [ 1, 20 ], [ 3, 20 ], [ 7, 20 ], [ 9, 20 ], [ 13, 20 ], [ 1, 25 ], [ 3, 25 ], [ 8, 25 ], [ 12, 25 ], [ 1, 50 ], [ 3, 50 ], [ 7, 50 ] ];

function g(n, r) {
    return String(n / r);
}

var w = {
    5.3: function(n, r) {
        var t = n.rules;
        if (!Array.isArray(t) || 2 !== t.length || !t[0].range_item || !t[1].range_item) return null;
        for (var e = [], i = 0; i < n.count; i++) {
            for (var u = l(t[0].range_item[0], 0, r), f = "all" === t[1].samedown ? u.d : 0, s = l(t[1].range_item[0], f, r), c = 0; c < 30 && u.n === s.n && u.d === s.d; c++) s = l(t[1].range_item[0], f, r);
            var m = a(u, s);
            e.push({
                text: o(u, !1, !1) + " ○ " + o(s, !1, !1),
                answer: m > 0 ? ">" : m < 0 ? "<" : "="
            });
        }
        return d(n, "在 ○ 里填上 > < 或 =", "frac", e);
    },
    5.4: function(t, e) {
        var i = (t.rules || {}).range_item;
        if (!Array.isArray(i) || !i.length) return null;
        for (var u = i[0], a = u.times && u.times.length ? u.times : [ 2, 3, 5, 7 ], f = String(t.examName || "").includes("带分数"), s = [], c = 0; c < t.count; c++) {
            for (var m = void 0, v = 0; v < 100 && !((m = l(u, 0, e)).d > 1 && 1 === n(m.n, m.d)); v++);
            if (m = r(m || {
                n: 1,
                d: 3
            }), f) {
                var h = {
                    n: e.int(1, 5) * m.d + m.n,
                    d: m.d
                };
                e.int(0, 1) ? s.push({
                    text: o(h, !1, !1) + " =",
                    answer: o(h, !1, !0)
                }) : s.push({
                    text: o(h, !1, !0) + " =",
                    answer: o(h, !1, !1)
                });
            } else {
                var p = e.pick(a);
                s.push({
                    text: o({
                        n: m.n * p,
                        d: m.d * p
                    }, !1, !1) + " =",
                    answer: o(m, !1, !1)
                });
            }
        }
        return d(t, f ? "假分数与带分数互化" : "把下面的分数化成最简分数", "frac", s);
    },
    15: function(t, e) {
        var i = t.rules || {};
        if (3 === Number(i.genId)) return function(r, t) {
            for (var e = [], i = 0; i < r.count; i++) {
                for (var u = null, a = 0; a < 300 && !u; a++) {
                    var f = t.int(2, 18), s = t.int(1, f - 1);
                    if (1 === n(s, f)) {
                        var l = t.int(1, 2), c = t.int(1, 3 * Math.pow(10, l) - 1);
                        c % 10 != 0 && c * s % f == 0 && (u = {
                            text: h(c, l) + "×" + o({
                                n: s,
                                d: f
                            }, !1, !1) + " =",
                            answer: h(c * s / f, l)
                        });
                    }
                }
                if (!u) return null;
                e.push(u);
            }
            return d(r, "直接写出得数", "frac", e);
        }(t, e);
        if (!c(i).length) return null;
        for (var u = "all" === i.samedown, a = [], p = 0; p < t.count; p++) {
            for (var g, w = null, x = function() {
                var n = m(i, e);
                if (!n.length) return {
                    v: null
                };
                var t = 0;
                if (u) {
                    var a = s(i, n[0], 0);
                    a.down && (t = e.int(a.down.min, a.down.max));
                }
                var d = [ l(s(i, n[0], 0), t, e) ];
                n.forEach(function(n) {
                    return d.push(l(s(i, n, 1), t, e));
                });
                var f = v(d, n);
                if (!f || 0 === f.n || f.d > 200) return 0;
                var c = d.map(function(r, t) {
                    return (t ? n[t - 1] : "") + o(r, !1, !1);
                }).join("") + " =";
                if (u && t > 1) {
                    var h = r(f);
                    f = t % h.d == 0 ? {
                        n: h.n * t / h.d,
                        d: t
                    } : h, w = {
                        text: c,
                        answer: o(f, !1, !1)
                    };
                } else w = {
                    text: c,
                    answer: o(f, !0, !0)
                };
            }, b = 0; b < 250 && !w; b++) if (0 !== (g = x()) && g) return g.v;
            if (!w) return null;
            a.push(w);
        }
        return d(t, "2" === f(t, "direction") ? "脱式计算" : "直接写出得数", "frac", a);
    },
    15.1: function(n, r) {
        for (var t = f(n, "placeholdPos"), e = [], i = 0; i < n.count; i++) {
            var u = r.pick(p);
            "1" === ([ "1", "2" ].includes(t) ? t : String(r.int(1, 2))) ? e.push({
                text: o({
                    n: u[0],
                    d: u[1]
                }, !1, !1) + " =",
                answer: g(u[0], u[1])
            }) : e.push({
                text: g(u[0], u[1]) + " =",
                answer: o({
                    n: u[0],
                    d: u[1]
                }, !1, !1)
            });
        }
        return d(n, "分数与小数互化", "frac", e);
    },
    15.2: function(n, r) {
        for (var t = f(n, "placeholdPos"), e = [], i = 0; i < n.count; i++) {
            var u = r.int(1, 3), a = r.int(1, Math.pow(10, u) - 1);
            a % 10 == 0 && a++;
            var o = h(a, u), s = h(100 * a, u) + "%";
            "1" === ([ "1", "2" ].includes(t) ? t : String(r.int(1, 2))) ? e.push({
                text: o + " =",
                answer: s
            }) : e.push({
                text: s + " =",
                answer: o
            });
        }
        return d(n, "小数与百分数改写", "text", e);
    },
    15.3: function(r, t) {
        for (var e = f(r, "placeholdPos"), i = [ 2, 4, 5, 10, 20, 25, 50, 100 ], u = [], a = 0; a < r.count; a++) {
            var s = void 0, l = void 0;
            do {
                l = t.pick(i), s = t.int(1, l - 1);
            } while (1 !== n(s, l));
            var c = 100 * s / l + "%";
            "1" === ([ "1", "2" ].includes(e) ? e : String(t.int(1, 2))) ? u.push({
                text: o({
                    n: s,
                    d: l
                }, !1, !1) + " =",
                answer: c
            }) : u.push({
                text: c + " =",
                answer: o({
                    n: s,
                    d: l
                }, !1, !1)
            });
        }
        return d(r, "分数与百分数改写", "frac", u);
    }
};

module.exports = {
    generateFraction: function(n, r) {
        var t = w[String(n.showType)];
        return t ? t(n, r) : null;
    },
    gcd: n,
    normalize: r,
    add: t,
    sub: e,
    mul: i,
    div: u,
    token: o
};