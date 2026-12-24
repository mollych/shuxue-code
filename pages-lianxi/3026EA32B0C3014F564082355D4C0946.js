require("../@babel/runtime/helpers/Arrayincludes.js");

var e = require("./9ABD7932B0C3014FFCDB1135204C0946.js"), n = require("./FD0814D7B0C3014F9B6E7CD02CDB0946.js"), t = {
    length: [ {
        name: "千米",
        next: 1e3
    }, {
        name: "米",
        next: 10
    }, {
        name: "分米",
        next: 10
    }, {
        name: "厘米",
        next: 10
    }, {
        name: "毫米",
        next: 0
    } ],
    money: [ {
        name: "元",
        next: 10
    }, {
        name: "角",
        next: 10
    }, {
        name: "分",
        next: 0
    } ],
    weight: [ {
        name: "吨",
        next: 1e3
    }, {
        name: "千克",
        next: 1e3
    }, {
        name: "克",
        next: 1e3
    }, {
        name: "毫克",
        next: 0
    } ],
    time: [ {
        name: "时",
        next: 60
    }, {
        name: "分",
        next: 60
    }, {
        name: "秒",
        next: 1e3
    }, {
        name: "毫秒",
        next: 0
    } ],
    area: [ {
        name: "平方千米",
        next: 100
    }, {
        name: "公顷",
        next: 1e4
    }, {
        name: "平方米",
        next: 100
    }, {
        name: "平方分米",
        next: 100
    }, {
        name: "平方厘米",
        next: 100
    } ],
    volume: [ {
        name: "m³",
        next: 1e3
    }, {
        name: "dm³",
        next: 1
    }, {
        name: "L",
        next: 1e3
    }, {
        name: "mL",
        next: 1
    }, {
        name: "cm³",
        next: 0
    } ]
};

function r(e, n, t, r) {
    return {
        title: n,
        examName: e.examName,
        modeName: e.modeName,
        form: t,
        cols: e.cols || 2,
        questions: r
    };
}

function a(e, n) {
    return ((e.mode || {}).mapConfig || {})[n];
}

function i(e, n) {
    return e + ":" + String(n).padStart(2, "0");
}

function u(e, n) {
    var t = (n.selections || []).filter(function(e) {
        return e.selected;
    }).map(function(n) {
        return e.findIndex(function(e) {
            return e.name === n.cn;
        });
    }).filter(function(e) {
        return e >= 0;
    }).sort(function(e, n) {
        return e - n;
    });
    return t.length >= 2 ? t : [ 0, 1 ];
}

function o(e, n, t) {
    for (var r = 1, a = n; a < t; a++) r *= e[a].next;
    return r;
}

function m(e, n, t, r) {
    for (var a = 0; a < 30; a++) {
        var i = r.int(0, n.length - 2), u = "all" === t ? i + 1 : r.int(i + 1, n.length - 1), m = n[i], l = n[u], s = o(e, m, l);
        if (s > 1) return {
            bigIndex: m,
            smallIndex: l,
            factor: s
        };
    }
    var c = o(e, 0, 1);
    return c > 1 ? {
        bigIndex: 0,
        smallIndex: 1,
        factor: c
    } : null;
}

function l(e) {
    return String(Math.round(1e9 * e) / 1e9);
}

function s(e, n) {
    var i = e.rules || {}, o = t[i.type];
    if (!o) return null;
    for (var s, c = u(o, i), x = (s = (i.range_item || [])[0]) ? {
        low: Math.max(1, Number(s.min) || 1),
        high: Math.max(1, Number(s.max) || 9),
        decimal: !!s.point
    } : {
        low: 1,
        high: 9,
        decimal: !1
    }, f = String(a(e, "placeholdPos") || ""), h = [], d = 0; d < e.count; d++) {
        var v = m(o, c, i.forceclose, n);
        if (!v) return null;
        var p = o[v.bigIndex].name, g = o[v.smallIndex].name, w = [ "1", "2" ].includes(f) ? f : String(n.int(1, 2));
        if (Number(i.unitcount) >= 2) {
            var b = n.int(x.low, x.high), I = n.int(1, Math.min(v.factor - 1, 59)), N = b * v.factor + I;
            "1" === w ? h.push({
                text: b + p + I + g + " = ( )" + g,
                answer: String(N)
            }) : h.push({
                text: N + g + " = ( )" + p + "( )" + g,
                answer: b + "|" + I
            });
        } else if (x.decimal) {
            var M = n.int(x.low, x.high) + n.int(1, 9) / 10, S = M * v.factor;
            "1" === w ? h.push({
                text: l(M) + p + " = ( )" + g,
                answer: l(S)
            }) : h.push({
                text: l(S) + g + " = ( )" + p,
                answer: l(M)
            });
        } else {
            var y = n.int(x.low, x.high);
            "1" === w ? h.push({
                text: y + p + " = ( )" + g,
                answer: String(y * v.factor)
            }) : h.push({
                text: y * v.factor + g + " = ( )" + p,
                answer: String(y)
            });
        }
    }
    return r(e, "单位换算", "compose", h);
}

function c(a, i) {
    var o = a.rules || {}, l = t[o.type], s = e.parseArithRules(o);
    if (!l || !s) return null;
    var c = u(l, o), x = m(l, c, "all", i);
    if (!x) return null;
    for (var f = l[x.bigIndex].name, h = l[x.smallIndex].name, d = [], v = function() {
        var e = function(e, t) {
            for (var r, a = 0; a < 8; a++) try {
                return n.generateArithmeticQuestion(e, t);
            } catch (e) {
                e = e;
                r = e;
            }
            throw r;
        }(s, i);
        if (Number(o.unitcount) >= 2) {
            var t = e.operands.map(function(e) {
                return function(e, n, t, r) {
                    return e < n ? e + r : e % n == 0 ? e / n + t : Math.floor(e / n) + t + e % n + r;
                }(e, x.factor, f, h);
            }), r = t[0];
            e.ops.forEach(function(e, n) {
                r += " " + e + " " + t[n + 1];
            }), d.push({
                text: r + " = ( )" + f + "( )" + h,
                answer: Math.floor(e.result / x.factor) + "|" + e.result % x.factor
            });
        } else {
            var a = l[c[c.length - 1]].name, u = e.operands[0] + a;
            e.ops.forEach(function(n, t) {
                u += " " + n + " " + e.operands[t + 1] + a;
            }), d.push({
                text: u + " = ( )" + a,
                answer: String(e.result)
            });
        }
    }, p = 0; p < a.count; p++) v();
    return r(a, "算一算（带单位）", "compose", d);
}

function x(e, n) {
    return e > n ? ">" : e < n ? "<" : "=";
}

function f(e, n) {
    var a = e.rules;
    if (Array.isArray(a)) return null;
    if (!a || !a.type) return 4 === Number(a && a.genId) ? function(e, n) {
        for (var t = [], a = 0; a < e.count; a++) {
            var i = void 0, u = void 0, o = void 0, m = void 0;
            if (0 === n.int(0, 2) ? (u = i = n.int(1, 99) / 10, o = String(i), m = i.toFixed(2)) : (i = n.int(1, 999) / 100, 
            u = Math.max(.01, i + n.int(-2, 2) / 100), o = l(i), m = l(u)), n.int(0, 1)) {
                var s = i;
                i = u, u = s;
                var c = o;
                o = m, m = c;
            }
            t.push({
                text: o + " ○ " + m,
                answer: x(i, u)
            });
        }
        return r(e, "在 ○ 里填上 > < 或 =", "text", t);
    }(e, n) : null;
    var i = t[a.type];
    if (!i) return null;
    for (var o = u(i, a), s = [], c = 0; c < e.count; c++) if (2 === Number(a.genId)) {
        var f = m(i, o, "", n), h = n.int(1, 9), d = h + i[f.bigIndex].name, v = h + i[f.smallIndex].name;
        n.int(0, 1) ? s.push({
            text: d + " ○ " + v,
            answer: ">"
        }) : s.push({
            text: v + " ○ " + d,
            answer: "<"
        });
    } else if (3 === Number(a.genId)) {
        var p = m(i, o, "all", n), g = n.int(1, 9), w = n.int(1, Math.min(p.factor - 1, 59)), b = g * p.factor + w, I = Math.max(1, b + n.int(-3, 3)), N = g + i[p.bigIndex].name + w + i[p.smallIndex].name, M = I + i[p.smallIndex].name;
        n.int(0, 1) ? s.push({
            text: N + " ○ " + M,
            answer: x(b, I)
        }) : s.push({
            text: M + " ○ " + N,
            answer: x(I, b)
        });
    } else {
        var S = i[n.pick(o)].name, y = n.int(1, 99), A = n.int(1, 99);
        s.push({
            text: y + S + " ○ " + A + S,
            answer: x(y, A)
        });
    }
    return r(e, "在 ○ 里填上 > < 或 =", "text", s);
}

module.exports = {
    generateUnitsClock: function(e, n) {
        var t = String(e.showType);
        return "3" === t ? function(e, n) {
            var t = e.rules || {};
            if (!t.hours) return null;
            for (var u = Number(a(e, "timeDirection")) || 1, o = "2" === String(a(e, "placeholdPos")), m = [], l = Math.max(1, Number(t.hours.min) || 1), s = Math.min(12, Math.max(l, Number(t.hours.max) || 12)), c = 0; c < e.count; c++) {
                var x = n.int(l, s), f = t.minutes || {
                    min: 0,
                    max: 0
                }, h = Array.isArray(f.in) && f.in.length ? n.pick(f.in) : n.int(Number(f.min) || 0, Number(f.max) || 0), d = {
                    hour: x,
                    minute: h
                };
                if (o) d.text = i(x, h), d.answer = d.text; else if (2 === u || 3 === u) {
                    var v = n.int(1, 3), p = ((x + (2 === u ? -v : v) - 1) % 12 + 12) % 12 + 1;
                    d.text = v + "小时" + (2 === u ? "前" : "后") + "是( )", d.answer = i(p, h);
                } else d.answer = i(x, h);
                m.push(d);
            }
            var g = r(e, o ? "按时刻画出指针" : 2 === u ? "看钟面，想一想之前的时刻" : 3 === u ? "看钟面，想一想之后的时刻" : "看钟面，写时刻", "clock", m);
            return g.clockMode = o ? "draw" : "read", g;
        }(e, n) : "5" === t ? f(e, n) : "6" === t ? s(e, n) : [ "6.1", "6.2", "6.3", "6.4", "6.5", "6.6" ].includes(t) ? c(e, n) : null;
    },
    UNIT_CHAINS: t,
    unitFactor: o
};