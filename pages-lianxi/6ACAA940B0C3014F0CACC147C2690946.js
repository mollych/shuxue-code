var r = require("../@babel/runtime/helpers/objectSpread2.js"), n = require("../@babel/runtime/helpers/slicedToArray.js");

function e(r) {
    throw Object.assign(new Error(r), {
        code: r
    });
}

function t(r, n) {
    var e = function(r, n) {
        for (r = Math.abs(r), n = Math.abs(n); n; ) {
            var e = r % n;
            r = n, n = e;
        }
        return r || 1;
    }(r, n);
    return {
        n: r / e * (n < 0 ? -1 : 1),
        d: Math.abs(n / e)
    };
}

function i(i) {
    var u = 0;
    return function i(a) {
        if (++u > 5e4 && e("GENERATE_EXHAUSTED"), 1 === a.length) return a[0].n === 24 * a[0].d ? a[0].expr : null;
        for (var o, s = function(e) {
            for (var u, o = function(u) {
                if (e !== u) for (var o = a[e], s = a[u], f = a.filter(function(r, n) {
                    return n !== e && n !== u;
                }), l = 0, c = [ [ "+", o.n * s.d + s.n * o.d, o.d * s.d ], [ "−", o.n * s.d - s.n * o.d, o.d * s.d ], [ "×", o.n * s.n, o.d * s.d ], [ "÷", o.n * s.d, o.d * s.n ] ]; l < c.length; l++) {
                    var d = n(c[l], 3), m = d[0], v = d[1], p = d[2];
                    if (p && ("+" !== m && "×" !== m || !(e > u))) {
                        var g = t(v, p), h = i(f.concat(r(r({}, g), {}, {
                            expr: "(" + o.expr + m + s.expr + ")"
                        })));
                        if (h) return {
                            v: {
                                v: h
                            }
                        };
                    }
                }
            }, s = 0; s < a.length; s++) if (u = o(s)) return u.v;
        }, f = 0; f < a.length; f++) if (o = s(f)) return o.v;
        return null;
    }(i.map(function(r) {
        return {
            n: r,
            d: 1,
            expr: String(r)
        };
    }));
}

module.exports = {
    generateGame24: function(r, n) {
        var t = r.rules && r.rules.range_item;
        Array.isArray(t) && 4 === t.length && !t.some(function(r) {
            return !Number.isInteger(r.min) || !Number.isInteger(r.max) || r.min < 1 || r.max > 100 || r.max < r.min;
        }) || e("INVALID_RULES");
        for (var u = {
            title: "巧算 24 点（每个数只能用一次，可用 + − × ÷ 和括号）",
            form: "game24",
            cols: r.cols,
            questions: []
        }, a = 0; a < r.count; a++) {
            for (var o = null, s = void 0, f = 0; f < 200 && !(o = i(s = t.map(function(r) {
                return n.int(r.min, r.max);
            }))); f++);
            o || e("GENERATE_EXHAUSTED"), u.questions.push({
                operands: s.map(String),
                answer: o.slice(1, -1) + " = 24"
            });
        }
        return u;
    }
};