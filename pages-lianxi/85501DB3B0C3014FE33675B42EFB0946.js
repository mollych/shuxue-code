function r(r, e) {
    var n = Math.max(0, Number(e) || 0), t = Number(r) || 0;
    if (!n) return String(t);
    for (var o = t < 0 ? "-" : "", i = Math.abs(t), u = function(r) {
        for (var e = 1, n = 0; n < r; n++) e *= 10;
        return e;
    }(n), a = Math.floor(i / u), c = String(i % u); c.length < n; ) c = "0" + c;
    return o + a + "." + c;
}

function e(e) {
    for (var n = Number(e.result) || 0, t = function(r) {
        return r.points && r.points.length ? r.resPoint || 0 : r.point || 0;
    }(e); t > 0 && n % 10 == 0; ) n /= 10, t--;
    return r(n, t);
}

function n(e) {
    return (e.operands || []).map(function(n, t) {
        return r(n, function(r, e) {
            return r.points && e < r.points.length ? r.points[e] : r.point || 0;
        }(e, t));
    });
}

function t(r, e, n) {
    if (3 === r.length && 2 === e.length) {
        if (1 === n) return "(" + r[0] + " " + e[0] + " " + r[1] + ") " + e[1] + " " + r[2];
        if (2 === n) return r[0] + " " + e[0] + " (" + r[1] + " " + e[1] + " " + r[2] + ")";
    }
    var t = "";
    return r.forEach(function(r, n) {
        n && (t += " " + e[n - 1] + " "), t += r;
    }), t;
}

function o(r) {
    return t(n(r), r.ops || [], r.paren || 0);
}

function i(r) {
    var e = Number(r.whichcond);
    return Number.isFinite(e) && e >= 1 ? Math.trunc(e) - 1 : -1;
}

module.exports = {
    formatNumber: r,
    formattedOperands: n,
    expressionFromParts: t,
    expressionText: o,
    resultText: e,
    resolveForm: function(r, e) {
        var n = e && e.mapConfig || {}, t = String(null == n.placeholdPos ? "" : n.placeholdPos), o = String(null == n.direction ? "" : n.direction), u = "result";
        "2" !== t && "random" !== t || (u = "operand"), "5" === t && (u = "equation");
        var a = "text", c = "";
        "3" === o ? (a = "vertical", c = String(n.verticalMode || "")) : "2" === o ? a = "expr" : "4" === o && (a = "bond"), 
        n.layout && (a = "pexpr"), "6" === String(n.inputType || "") && (a = "foureq"), 
        "abacus" === n.picType ? a = "abacus" : "carton" !== n.picType && "stick" !== n.picType || (a = "picture");
        var p = String(r), s = "";
        return "3" === p ? a = "clock" : "14" === p ? a = "angle" : "24" === p ? a = "cubes" : "16" === p ? (a = "shape", 
        s = "area") : "16.1" === p ? (a = "shape", s = "perimeter") : "16.2" === p ? (a = "solid", 
        s = "surface") : "16.3" === p && (a = "solid", s = "volume"), {
            kind: u,
            which: i(n),
            form: a,
            group: e && e.group || "",
            vmode: c,
            layout: n.layout || "",
            picType: n.picType || "",
            abacusMode: "9" === t ? "readwrite" : "num",
            clockMode: "3" === p ? "2" === t ? "draw" : "read" : "",
            metric: s
        };
    },
    renderArithmetic: function(r, i, u) {
        if ("operand" === i.kind || "equation" === i.kind) {
            var a = i.which;
            (a < 0 || a >= r.operands.length) && (a = u.int(0, r.operands.length - 1));
            var c = n(r), p = c[a];
            return c[a] = "equation" === i.kind ? "x" : "( )", {
                text: t(c, r.ops || [], r.paren || 0) + " = " + e(r),
                answer: p
            };
        }
        return {
            text: o(r) + " =",
            answer: e(r)
        };
    }
};