var r = require("./9ABD7932B0C3014FFCDB1135204C0946.js"), n = require("./85501DB3B0C3014FE33675B42EFB0946.js"), e = 500;

function t(r) {
    for (var n = 1, e = 0; e < r; e++) n *= 10;
    return n;
}

function i(r, n) {
    if (r.in && r.in.length) return n.pick(r.in);
    var e = Number(r.min) || 0, i = Number(r.max) || 0;
    if (i < e) {
        var a = e;
        e = i, i = a;
    }
    if (r.pow > 0) {
        var o = t(r.pow), u = Math.ceil(e / o), s = Math.floor(i / o);
        return s < u ? e : n.int(u, s) * o;
    }
    return n.int(e, i);
}

function a(r, n, e) {
    if (r.in && r.in.length) return {
        value: e.pick(r.in),
        point: 0
    };
    if (r.pMax > 0) {
        var a = e.int(Math.max(0, r.pMin), Math.max(r.pMin, r.pMax)), o = i({
            min: r.min,
            max: r.max,
            pow: r.pow,
            pMin: 0,
            pMax: 0,
            in: []
        }, e);
        return a < 1 ? {
            value: o,
            point: 0
        } : {
            value: o * t(a) + e.int(0, t(a) - 1),
            point: a
        };
    }
    return {
        value: i(r, e),
        point: n || 0
    };
}

function o(r, n) {
    return !n || !(n.in && n.in.length && n.in.indexOf(r) < 0) && (!(r < n.min || r > n.max) && (n.pow <= 0 || r % t(n.pow) == 0));
}

function u(r, n) {
    for (var e = Math.abs(r), t = Math.abs(n); e > 0 || t > 0; ) {
        if (e % 10 + t % 10 >= 10) return !0;
        e = Math.floor(e / 10), t = Math.floor(t / 10);
    }
    return !1;
}

function s(r, n) {
    for (var e = Math.abs(r), t = Math.abs(n); t > 0; ) {
        if (e % 10 < t % 10) return !0;
        e = Math.floor(e / 10), t = Math.floor(t / 10);
    }
    return !1;
}

function f(r) {
    return "*" === r || "x" === r || "X" === r ? "×" : "/" === r ? "÷" : r;
}

function l(r, n) {
    for (var e = [], t = 0; t < n; t++) e.push(r);
    return e;
}

function p(r, n) {
    var e = r.itemCount - 1;
    if (r.opOrder.length) {
        for (var t = r.opOrder.map(f).slice(0, e); t.length < e; ) t.push(t[t.length - 1]);
        return t;
    }
    var i = function(r) {
        var n = [];
        return r.isAdd && n.push("+"), r.isSub && n.push("-"), r.isMul && n.push("×"), 
        r.isDiv && n.push("÷"), n;
    }(r);
    if (!i.length) throw new Error("LOCAL_NO_ARITHMETIC_OPERATION");
    if (r.similarOp && (r.isMul || r.isDiv) && (r.isAdd || r.isSub)) {
        var a = [];
        r.isMul && a.push("×"), r.isDiv && a.push("÷");
        var o = [ n.pick(a) ], u = [];
        for (r.isAdd && u.push("+"), r.isSub && u.push("-"); o.length < e; ) o.push(n.pick(u));
        return o;
    }
    if (r.diffOp || r.similarOp) {
        for (var s = [], p = 0; p < e; p++) s.push(n.pick(i));
        return s;
    }
    return l(n.pick(i), e);
}

function v(n, e, t) {
    return "+" === e ? r.rangeAt(n.rangeAdd, t) : "-" === e ? r.rangeAt(n.rangeSub, t) : "×" === e ? r.rangeAt(n.rangeMul, t) : r.rangeAt(n.rangeDiv, t);
}

function m(r, n, e, t, i, a, o) {
    return {
        operands: r,
        points: n,
        ops: e,
        result: t,
        resPoint: i,
        paren: a || 0,
        point: o || 0
    };
}

function h(r, n, f) {
    for (var l, p = n.every(function(r) {
        return "+" === r;
    }), h = n.every(function(r) {
        return "-" === r;
    }), c = function() {
        var e = [], l = [], c = a(v(r, h ? "-" : "+", 0), r.point, f);
        e.push(c.value), l.push(c.point);
        for (var d = 0; d < n.length; d++) {
            var g = a(v(r, n[d], d + 1), r.point, f);
            e.push(g.value), l.push(g.point);
        }
        var E = r.parenEnabled && 3 === e.length ? f.int(1, 2) : 0, M = p ? r.resultAdd : h ? r.resultSub : null;
        if (M && M.pow > 0 && l.every(function(r) {
            return 0 === r;
        })) {
            for (var A = i(M, f), w = e[0], b = 0; b < e.length - 2; b++) w = "+" === n[b] ? w + e[b + 1] : w - e[b + 1];
            var T = e.length - 1, N = p || 2 === E ? A - w : w - A;
            if (!o(N, v(r, n[n.length - 1], T))) return 0;
            e[T] = N;
        }
        var y = Math.max.apply(Math, l), O = e.map(function(r, n) {
            return r * t(y - l[n]);
        }), C = O[0], _ = !0;
        if (2 === E) {
            var D = x(O[1], n[1], O[2]);
            C = x(O[0], n[0], D), _ = D >= 0 && C >= 0;
        } else for (var L = 0; L < n.length; L++) (C = x(C, n[L], O[L + 1])) < 0 && (_ = !1);
        if (!_) return 0;
        if (p && !o(C, r.resultAdd)) return 0;
        if (h && !o(C, r.resultSub)) return 0;
        if (2 === e.length && l[0] === l[1]) {
            if ("+" === n[0] && "yes" === r.carry && !u(e[0], e[1])) return 0;
            if ("+" === n[0] && "no" === r.carry && u(e[0], e[1])) return 0;
            if ("-" === n[0] && "yes" === r.borrow && !s(e[0], e[1])) return 0;
            if ("-" === n[0] && "no" === r.borrow && s(e[0], e[1])) return 0;
        }
        return {
            v: m(e, l, n, C, y, E, r.point)
        };
    }, d = 0; d < e; d++) if (0 !== (l = c()) && l) return l.v;
    throw new Error("LOCAL_GENERATE_EXHAUSTED:add-sub");
}

function c(r, n, t) {
    for (var i = 0; i < e; i++) {
        for (var u = [], s = [], f = 1, l = 0, p = 0; p < r.itemCount; p++) {
            var h = a(v(r, "×", p), r.point, t);
            u.push(h.value), s.push(h.point), f *= h.value, l += h.point;
        }
        if (0 !== l || o(f, r.resultMul)) return m(u, s, n, f, l, 0, r.point);
    }
    throw new Error("LOCAL_GENERATE_EXHAUSTED:multiply");
}

function d(n, a) {
    var u = r.rangeAt(n.rangeDiv, 0), s = r.rangeAt(n.rangeDiv, 1), f = n.resultDiv || {
        min: 1,
        max: 9,
        pow: 0,
        pMin: 0,
        pMax: 0,
        in: []
    };
    if (f.pMax > 0) {
        for (var l = 0; l < e; l++) {
            var p = i(u, a), v = i(s, a);
            if (v) for (var h = Math.max(1, f.pMin); h <= f.pMax; h++) {
                var c = t(h);
                if (p * c % v == 0) {
                    var d = p * c / v, x = d / c;
                    if (!(x < f.min || x > f.max)) return m([ p, v ], [ 0, 0 ], [ "÷" ], d, h, 0, 0);
                }
            }
        }
        throw new Error("LOCAL_GENERATE_EXHAUSTED:division-decimal");
    }
    for (var g = 0; g < e; g++) {
        var E = i(s, a);
        0 === E && (E = 1);
        var M = i(f, a), A = E * M;
        if (o(A, u)) return m([ A, E ], [ 0, 0 ], [ "÷" ], M, 0, 0, 0);
    }
    throw new Error("LOCAL_GENERATE_EXHAUSTED:division");
}

function x(r, n, e) {
    return "+" === n ? r + e : "-" === n ? r - e : "×" === n ? r * e : 0 === e || r % e != 0 ? null : r / e;
}

function g(r, n, e) {
    if (3 === r.length && 1 === e) {
        var t = x(r[0], n[0], r[1]);
        return null == t ? null : x(t, n[1], r[2]);
    }
    if (3 === r.length && 2 === e) {
        var i = x(r[1], n[1], r[2]);
        return null == i ? null : x(r[0], n[0], i);
    }
    for (var a = r.slice(), o = n.slice(), u = 0; u < o.length; ) if ("×" === o[u] || "÷" === o[u]) {
        var s = x(a[u], o[u], a[u + 1]);
        if (null == s) return null;
        a.splice(u, 2, s), o.splice(u, 1);
    } else u++;
    for (var f = a[0], l = 0; l < o.length; l++) if (null == (f = x(f, o[l], a[l + 1]))) return null;
    return f;
}

function E(r, n, t) {
    for (var a, u = function() {
        var e = [];
        if ("÷" === n[0]) {
            var a = Math.max(1, i(v(r, "÷", 1), t)), u = i(r.resultDiv || {
                min: 1,
                max: 9,
                pow: 0,
                pMin: 0,
                pMax: 0,
                in: []
            }, t), s = a * u;
            if (!o(s, v(r, "÷", 0))) return 0;
            e = [ s, a ];
            for (var f = u, p = !0, h = 2; h < r.itemCount; h++) {
                var c = n[Math.min(h - 1, n.length - 1)], d = v(r, c, 1), x = void 0;
                if ("-" === c) {
                    if (d.in && d.in.length) {
                        var E = d.in.filter(function(r) {
                            return r <= f - 1;
                        });
                        if (!E.length) {
                            p = !1;
                            break;
                        }
                        x = t.pick(E);
                    } else {
                        var M = Math.min(d.max, f - 1);
                        if (M < d.min) {
                            p = !1;
                            break;
                        }
                        x = t.int(d.min, M);
                    }
                    f -= x;
                } else x = i(d, t), "+" === c && (f += x);
                e.push(x);
            }
            if (!p) return 0;
        } else for (var A = 0; A < r.itemCount; A++) {
            var w = n[0 === A ? 0 : Math.min(A - 1, n.length - 1)];
            e.push(i(v(r, w, 0 === A ? 0 : 1), t));
        }
        var b = r.parenEnabled && 3 === e.length ? "÷" === n[0] ? 1 : t.int(1, 2) : 0, T = g(e, n, b);
        if (null == T || T < 0 || !Number.isInteger(T)) return 0;
        var N = function(r, n) {
            return "+" === n ? r.resultAdd : "-" === n ? r.resultSub : "×" === n ? r.resultMul : r.resultDiv;
        }(r, n[n.length - 1]);
        return N && !o(T, N) ? 0 : {
            v: m(e, l(0, e.length), n, T, 0, b, 0)
        };
    }, s = 0; s < e; s++) if (0 !== (a = u()) && a) return a.v;
    throw new Error("LOCAL_GENERATE_EXHAUSTED:mixed");
}

function M(r, n) {
    for (var e, t = 0; t < 8; t++) {
        var i = p(r, n);
        try {
            return i.every(function(r) {
                return "+" === r || "-" === r;
            }) ? h(r, i, n) : i.every(function(r) {
                return "×" === r;
            }) ? c(r, i, n) : 1 === i.length && "÷" === i[0] ? d(r, n) : E(r, i, n);
        } catch (r) {
            r = r;
            if (e = r, !/^LOCAL_GENERATE_EXHAUSTED:/.test(String(r && r.message))) throw r;
        }
    }
    throw e || new Error("LOCAL_GENERATE_EXHAUSTED:arithmetic");
}

function A(r) {
    return "operand" === r.kind ? "在括号中填入合适的数" : "equation" === r.kind ? "解下列方程" : "vertical" === r.form ? "列竖式计算" : "expr" === r.form ? "脱式计算" : "pexpr" === r.form ? "看图列式" : "foureq" === r.form ? "看图列式（一图四式）" : "bond" === r.form ? "用凑十法计算" : "直接写出得数";
}

function w(r) {
    return n.expressionText(r).replace(/\s+/g, "") + "=" + n.resultText(r);
}

function b(r) {
    var e = n.formattedOperands(r);
    if (e.length < 2 || "+" !== r.ops[0]) return w(r);
    var t = e[0], i = e[1], a = n.resultText(r);
    return t + "+" + i + "=" + a + "|" + i + "+" + t + "=" + a + "|" + a + "-" + t + "=" + i + "|" + a + "-" + i + "=" + t;
}

function T(r, e) {
    if (r.isExpr) {
        var t = M(r.expr, e);
        return {
            text: n.expressionText(t),
            value: t.result,
            point: t.resPoint || t.point || 0
        };
    }
    var i = a(r.num, 0, e);
    return {
        text: n.formatNumber(i.value, i.point),
        value: i.value,
        point: i.point
    };
}

module.exports = {
    generateCommon: function(e, a) {
        var o = n.resolveForm(e.showType, e.mode);
        if ("picture" === o.form || "abacus" === o.form) return function(r, n, e, t) {
            var a = e || {
                min: 1,
                max: 5,
                pow: 0,
                pMin: 0,
                pMax: 0,
                in: []
            }, o = n.picType || ("abacus" === n.form ? "abacus" : "carton"), u = {
                title: "stick" === o ? "数木棒，写数字" : "abacus" === o ? "看计数器，写数字" : "数一数，写数字",
                examName: r.examName,
                modeName: r.modeName,
                form: n.form,
                picType: o,
                cols: r.cols,
                questions: []
            };
            "abacus" === o && (u.abacusMode = n.abacusMode);
            for (var s = 0; s < r.count; s++) {
                var f = i(a, t);
                u.questions.push({
                    count: f,
                    anim: "carton" === o ? t.int(0, 23) : 0,
                    answer: String(f)
                });
            }
            return u;
        }(e, o, r.parseCountRange(e.rules), a);
        var u = r.parseArithRules(e.rules);
        if (u) return function(r, e, t) {
            var i = n.resolveForm(r.showType, r.mode), a = {
                title: A(i),
                examName: r.examName,
                modeName: r.modeName,
                form: i.form,
                cols: r.cols,
                questions: []
            };
            i.vmode && (a.vmode = i.vmode), i.layout && (a.layout = i.layout), "bond" === i.form && (a.bond = "1.11" === r.showType ? "poshi" : "1.3" === r.showType ? "pingshi" : "coushi");
            for (var o = 0; o < r.count; o++) {
                var u = M(e, t), s = n.renderArithmetic(u, i, t), f = {
                    text: s.text,
                    answer: s.answer
                };
                "vertical" !== i.form && "expr" !== i.form && "bond" !== i.form && "pexpr" !== i.form && "foureq" !== i.form || (f.operands = n.formattedOperands(u), 
                f.ops = u.ops.slice(), u.paren && (f.paren = u.paren)), "pexpr" === i.form ? (f.answer = w(u), 
                f.anim = t.int(0, 23)) : "foureq" === i.form && (f.answer = b(u), 
                f.anim = t.int(0, 23)), a.questions.push(f);
            }
            return a;
        }(e, u, a);
        var s = r.parseCompareRules(e.rules);
        return s ? function(r, n, e) {
            for (var i = {
                title: "在 ○ 里填上 > < 或 =",
                examName: r.examName,
                modeName: r.modeName,
                form: "text",
                cols: r.cols,
                questions: []
            }, a = 0; a < r.count; a++) {
                var o = T(n.left, e), u = T(n.right, e), s = o.value * t(u.point), f = u.value * t(o.point);
                i.questions.push({
                    text: o.text + " ○ " + u.text,
                    answer: s > f ? ">" : s < f ? "<" : "="
                });
            }
            return i;
        }(e, s, a) : null;
    },
    generateArithmeticQuestion: M,
    randomInRange: i,
    addHasCarry: u,
    subHasBorrow: s,
    evaluateMixed: g
};