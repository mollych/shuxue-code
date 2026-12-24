var r = require("../@babel/runtime/helpers/typeof.js");

function n(n) {
    return null != n && "object" === r(n) && !Array.isArray(n);
}

function e(r, n) {
    var e = Number(r);
    return Number.isFinite(e) ? Math.trunc(e) : n;
}

function u(r) {
    var u, i = n(r) ? r : {}, a = n(i.point) ? i.point : null, t = (u = i.pow, Number.isFinite(Number(u)) ? Math.max(0, Math.trunc(Number(u))) : n(u) ? Math.max(0, e(u.min, 0)) : 0);
    return t || "all" !== i.ten || (t = 1), {
        min: e(i.min, 0),
        max: e(i.max, 0),
        pow: t,
        pMin: a ? e(a.min, 0) : 0,
        pMax: a ? e(a.max, 0) : 0,
        in: Array.isArray(i.in) ? i.in.map(function(r) {
            return e(r, 0);
        }) : []
    };
}

function i(r) {
    return !0 === r || "all" === r ? "yes" : "yes" === r || "no" === r ? r : "";
}

function a(r) {
    return (r || []).some(function(r) {
        return r && null != r.percent;
    });
}

function t(r) {
    return Array.isArray(r) ? r.map(u) : [];
}

function l(r) {
    return n(r) ? u(r) : null;
}

function s(r) {
    if (!n(r)) return null;
    var u = !!r.isadd, s = !!r.issub, o = !!r.ismul, m = !!r.isdiv;
    if (!(u || s || o || m)) return null;
    if ([ r.range_add, r.range_sub, r.range_mul, r.range_div ].some(a)) return null;
    var d, p = Math.max(0, e(r.point, 0)), f = Math.max(2, e(r.itemcount, 2)), g = (!!r.diffOp || !!r.similarOp) && (o || m) && (u || s || o && m), c = (d = r, 
    [ "range_add", "range_sub", "range_mul", "range_div" ].some(function(r) {
        return (d[r] || []).some(function(r) {
            return n(r && r.point);
        });
    }));
    return g && (p > 0 || c || 3 !== f && 4 !== f) || !g && (o || m) && p > 0 || !g && m && c && (o || u || s) ? null : {
        itemCount: f,
        isAdd: u,
        isSub: s,
        isMul: o,
        isDiv: m,
        diffOp: !!r.diffOp,
        similarOp: !!r.similarOp,
        opOrder: Array.isArray(r.opOrder) ? r.opOrder.slice() : [],
        parenEnabled: !(!r.parentheses || !r.parentheses.enabled),
        divZeroPad: !(!r.result_div || "all" !== r.result_div.zero),
        rangeAdd: t(r.range_add),
        rangeSub: t(r.range_sub),
        rangeMul: t(r.range_mul),
        rangeDiv: t(r.range_div),
        resultAdd: l(r.result_add),
        resultSub: l(r.result_sub),
        resultMul: l(r.result_mul),
        resultDiv: l(r.result_div),
        carry: i(r.carry),
        borrow: i(r.borrow),
        point: p
    };
}

function o(r) {
    if (!n(r)) return null;
    if (r.isadd || r.issub || r.ismul || r.isdiv) {
        var e = s(r);
        return e ? {
            isExpr: !0,
            expr: e,
            num: null
        } : null;
    }
    return n(r.range) && null == r.range.percent && null == r.range.pow ? {
        isExpr: !1,
        expr: null,
        num: u(r.range)
    } : null;
}

module.exports = {
    newRange: u,
    parseArithRules: s,
    parseCompareRules: function(r) {
        if (!Array.isArray(r) || 2 !== r.length) return null;
        var n = o(r[0]), e = o(r[1]);
        return n && e ? {
            left: n,
            right: e
        } : null;
    },
    parseCountRange: function(r) {
        return n(r) && n(r.result_range) ? r.isadd || r.issub || r.ismul || r.isdiv ? null : u(r.result_range) : null;
    },
    rangeAt: function(r, n) {
        return r && r.length ? r[Math.min(n, r.length - 1)] : {
            min: 0,
            max: 9,
            pow: 0,
            pMin: 0,
            pMax: 0,
            in: []
        };
    },
    normalizeFlag: i
};