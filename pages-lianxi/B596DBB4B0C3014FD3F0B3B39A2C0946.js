var r = require("../@babel/runtime/helpers/objectSpread2.js");

require("../@babel/runtime/helpers/Arrayincludes.js");

var t = require("../@babel/runtime/helpers/toConsumableArray.js"), n = require("./9ABD7932B0C3014FFCDB1135204C0946.js"), e = require("./FD0814D7B0C3014F9B6E7CD02CDB0946.js");

function i(r, t, n, e) {
    return {
        title: t,
        form: n,
        cols: r.cols || 2,
        questions: e
    };
}

function u(r, t) {
    return String(((r.mode || {}).mapConfig || {})[t] || "");
}

function a(r, t) {
    return e.randomInRange(r, t);
}

function s(r, t, i) {
    var u = n.parseArithRules(r.rules);
    if (!u) return null;
    i && (u.itemCount = i);
    for (var a = [], s = 0; s < r.count; s++) a.push(e.generateArithmeticQuestion(u, t));
    return {
        parsed: u,
        questions: a
    };
}

var o = [ "零", "一", "二", "三", "四", "五", "六", "七", "八", "九" ], l = [ "", "十", "百", "千" ];

function c(r) {
    for (var t = "", n = !1, e = 3; e >= 0; e--) {
        var i = Math.pow(10, e), u = Math.floor(r / i) % 10;
        u ? (n && t && (t += "零"), (1 !== u || 1 !== e || t) && (t += o[u]), t += l[e], 
        n = !1) : t && r % i && (n = !0);
    }
    return t || "零";
}

function f(r) {
    var t = Math.max(0, Math.trunc(Number(r)));
    if (t < 1e4) return c(t);
    var n = Math.floor(t / 1e4), e = t % 1e4;
    return e ? c(n) + "万" + (e < 1e3 ? "零" : "") + c(e) : c(n) + "万";
}

var p = [ "个", "十", "百", "千", "万", "十万", "百万", "千万" ], v = [ "一", "十", "百", "千", "万", "十万", "百万", "千万" ];

function m(r, t) {
    var n = function(r) {
        return String(r).split("").map(Number);
    }(r), e = n.map(function(r, t) {
        return n.length - t - 1;
    });
    if (2 === n.length) {
        var i = n[0], u = n[1];
        return t.pick([ {
            text: i + "个十和" + u + "个一组成的数是( )",
            answer: String(r)
        }, {
            text: r + "里面有( )个十和( )个一",
            answer: i + "|" + u
        }, {
            text: "十位是" + i + "个位是" + u + "的数是( )",
            answer: String(r)
        }, {
            text: r + "的十位上是( )，个位上是( )",
            answer: i + "|" + u
        } ]);
    }
    var a = n.map(function(r, t) {
        return r + "个" + v[e[t]];
    }).join(""), s = n.map(function(r, t) {
        return p[e[t]] + "位是" + r;
    }).join(""), o = n.map(function(r, t) {
        return "( )个" + v[e[t]];
    }).join("");
    return t.pick([ {
        text: a + "组成的数是( )",
        answer: String(r)
    }, {
        text: s + "的数是( )",
        answer: String(r)
    }, {
        text: r + "里面有" + o,
        answer: n.join("|")
    }, {
        text: r + "的" + n.map(function(r, t) {
            return p[e[t]] + "位上是( )";
        }).join("，"),
        answer: n.join("|")
    } ]);
}

function x(r) {
    var t = [];
    return r.isAdd && t.push("+"), r.isSub && t.push("−"), r.isMul && t.push("×"), 
    r.isDiv && t.push("÷"), t;
}

function h(r, t) {
    for (var n = r.slice(), e = t.slice(), i = 0; i < e.length; ) if ("×" === e[i] || "÷" === e[i]) {
        if ("÷" === e[i] && (0 === n[i + 1] || n[i] % n[i + 1])) return null;
        n.splice(i, 2, "×" === e[i] ? n[i] * n[i + 1] : n[i] / n[i + 1]), e.splice(i, 1);
    } else i++;
    for (var u = n[0], a = 0; a < e.length; a++) if ((u += "+" === e[a] ? n[a + 1] : -n[a + 1]) < 0) return null;
    return u;
}

function g(r, t, n, e) {
    var i = 0;
    return function u(a, s) {
        i >= e || (a !== r.length - 1 ? t.forEach(function(r) {
            return u(a + 1, s.concat(r));
        }) : h(r, s) === n && i++);
    }(0, []), i;
}

function d(r) {
    var n = [ r.resultAdd, r.resultSub ].concat(r.rangeAdd || [], r.rangeSub || []).filter(Boolean);
    return Math.max.apply(Math, [ 20 ].concat(t(n.map(function(r) {
        return Number(r.max) || 0;
    }))));
}

function S(r, t) {
    var n = function(r, n) {
        return t.int(r, n);
    };
    if ("sub" === r) {
        var e = n(2, 50), i = n(1, e - 1);
        return {
            text: "x − " + i + " = " + (e - i),
            x: e
        };
    }
    if ("mul" === r) {
        var u = n(2, 9), a = n(2, 12);
        return {
            text: u + " × x = " + u * a,
            x: a
        };
    }
    if ("div" === r) {
        var s = n(2, 9), o = n(2, 12);
        return {
            text: "x ÷ " + s + " = " + o,
            x: s * o
        };
    }
    if ("two-step" === r) {
        var l = n(2, 9), c = n(2, 12), f = n(1, 30);
        return {
            text: l + " × x + " + f + " = " + (l * c + f),
            x: c
        };
    }
    if ("mul-div" === r) {
        var p = n(2, 9), v = n(2, 9), m = n(2, 9);
        return {
            text: "x × " + m + " ÷ " + p + " = " + v * m,
            x: p * v
        };
    }
    if ("three-step" === r) {
        var x = n(5, 60), h = n(1, 20), g = n(1, 20);
        return {
            text: "x + " + h + " − " + g + " = " + (x + h - g),
            x: x
        };
    }
    if ("mixed-step" === r) {
        var d = n(2, 6), S = n(2, 6), w = n(2, 6), b = n(2, 6);
        return {
            text: "x × " + w + " ÷ " + d + " × " + b + " = " + S * w * b,
            x: d * S
        };
    }
    if ("bracket" === r) {
        var M = n(3, 20), A = n(1, M - 1), y = n(2, 9);
        return {
            text: "(x − " + A + ") × " + y + " = " + (M - A) * y,
            x: M
        };
    }
    if ("multi-x" === r) {
        var j = n(2, 9), _ = n(2, 9), k = n(2, 12);
        return {
            text: j + " × x + " + _ + " × x = " + (j + _) * k,
            x: k
        };
    }
    if ("both-sides" === r) {
        var N = n(2, 5), q = N + n(1, 4), C = n(2, 12), E = n(1, 20);
        return {
            text: q + " × x + " + E + " = " + N + " × x + " + (E + (q - N) * C),
            x: C
        };
    }
    var W = n(2, 50), R = n(1, 40);
    return {
        text: "x + " + R + " = " + (W + R),
        x: W
    };
}

function w(r, t) {
    var n = function(r, n) {
        return t.int(r, n);
    };
    if ("legacy_decimal_mixed" === r) {
        var e = n(11, 99) / 10, i = n(11, 99) / 10, u = n(11, 99) / 10;
        return [ String(e), "×", String(i), "+", String(u) ];
    }
    if (r.includes("decimal")) {
        var a = n(11, 89) / 10, s = n(11, 89) / 10;
        return r.startsWith("mul") ? [ String(a), "×", String(n(2, 9)), "+", String(s), "×", String(n(2, 9)) ] : r.startsWith("div") ? [ String(10 * n(2, 20)), "÷", "2.5", "÷", "4" ] : r.startsWith("sub") ? [ String(a + s + 10), "−", String(a), "−", String(s) ] : [ String(a), "+", String(s), "+", String(10 - s) ];
    }
    if (r.startsWith("mul_extract")) {
        var o = n(10, 80), l = 100 - o, c = n(2, 9);
        return [ String(o), "×", String(c), "+", String(l), "×", String(c) ];
    }
    if (r.startsWith("mul")) return [ String(n(20, 99)), "×", String(n(2, 9)) ];
    if (r.startsWith("div")) {
        var f = t.pick([ 4, 5, 10, 20, 25 ]), p = 100 / f, v = n(2, 50);
        return [ String(100 * v), "÷", String(f), "÷", String(p) ];
    }
    if (r.startsWith("sub")) {
        var m = n(11, 89), x = 100 - m, h = n(101, 999) + 100;
        return [ String(h), "−", String(m), "−", String(x) ];
    }
    if (r.startsWith("add_sub")) {
        var g = n(11, 49), d = g + 10 * n(1, 5), S = n(2, 99);
        return [ String(d), "+", String(S), "−", String(g) ];
    }
    var w = n(11, 89), b = 100 - w, M = n(11, 99);
    return [ String(M), "+", String(w), "+", String(b) ];
}

function b(r) {
    var t = [], n = [];
    return r.forEach(function(r) {
        return "+−×÷".includes(r) ? n.push(r) : t.push(Number(r));
    }), h(t, n);
}

function M(r, t) {
    var n = (r.rules || {}).type;
    if (!Array.isArray(n)) {
        var e = Number((r.rules || {}).genId);
        n = [ {
            841: "mul_extract_decimal",
            842: "mul_distribute_decimal",
            811: "mul_extract",
            812: "mul_distribute"
        }[Math.round(100 * e)] || (4 === e ? "legacy_decimal_mixed" : "") ].filter(Boolean);
    }
    if (!n.length) return null;
    for (var a, s = u(r, "direction"), o = "2" === s ? "expr" : "3" === s ? "vertical" : "text", l = [], c = 0; c < r.count; c++) {
        var f = w(t.pick(n), t);
        l.push({
            text: f.join(" ") + " =",
            answer: (a = b(f), String(Math.round(1e9 * a) / 1e9)),
            operands: f.filter(function(r) {
                return !"+−×÷".includes(r);
            }),
            ops: f.filter(function(r) {
                return "+−×÷".includes(r);
            })
        });
    }
    var p = i(r, "expr" === o ? "用简便方法计算" : "巧算（简便运算）", o, l);
    return "vertical" === o && (p.vmode = u(r, "verticalMode")), p;
}

function A(t, n) {
    var e = t.rules || {};
    if ("digit" !== e.mode || !e.range) return null;
    for (var u = {
        units: 0,
        tens: 1,
        hundreds: 2,
        thousands: 3
    }[e.placeholderPos] || 0, a = "5.11" === t.showType, s = [], o = 0; o < t.count; o++) {
        var l = void 0, c = void 0;
        do {
            l = n.int(e.range.min, e.range.max), c = Math.floor(l / Math.pow(10, u)) % 10;
        } while (a && c < 1 || !a && c > 8);
        var f = String(l), p = f.length - 1 - u, v = f.slice(0, p) + "( )" + f.slice(p + 1);
        s.push({
            text: v + (a ? " ＜ " : " ＞ ") + l,
            answer: String(c + (a ? -1 : 1))
        });
    }
    return r(r({}, i(t, a ? "( ) 里最大能填几" : "( ) 里最小能填几", "compose", s)), {}, {
        inputMode: "num"
    });
}

function y(t, n, i, u) {
    for (var a = "+" === n, s = a ? t.resultAdd : t.resultSub, o = a === i ? 1 : -1, l = r(r({}, t), {}, {
        itemCount: 2,
        isAdd: a,
        isSub: !a,
        isMul: !1,
        isDiv: !1
    }), c = 0; c < 200; c++) {
        var f = e.generateArithmeticQuestion(l, u), p = f.result + o;
        if (!(p < 0 || s && (p < s.min || p > s.max))) return {
            text: f.operands[0] + " " + n + " ( ) " + (o > 0 ? "＜" : "＞") + " " + p,
            answer: String(f.operands[1])
        };
    }
    throw new Error("LOCAL_GENERATE_EXHAUSTED:extreme-fill");
}

function j(t, e) {
    var u = n.parseArithRules(t.rules);
    if (!u) return null;
    for (var s = x(u), o = "5.1" === t.showType, l = [], c = 0; c < t.count; c++) {
        var f = e.pick(s);
        if ("+" === f || "−" === f) l.push(y(u, f, o, e)); else if ("×" === f) {
            var p = Math.max(2, a(u.rangeMul[0], e)), v = Math.max(2, a(u.rangeMul[1] || u.rangeMul[0], e));
            l.push({
                text: p + " × ( ) " + (o ? "＜" : "＞") + " " + p * v,
                answer: String(v + (o ? -1 : 1))
            });
        } else {
            var m = Math.max(2, a(u.rangeDiv[1] || u.rangeDiv[0], e)), h = e.int(2, 9);
            l.push({
                text: "( ) ÷ " + m + " " + (o ? "＜" : "＞") + " " + h,
                answer: String(m * h + (o ? -1 : 1))
            });
        }
    }
    return r(r({}, i(t, o ? "( ) 里最大能填几" : "( ) 里最小能填几", "compose", l)), {}, {
        inputMode: "num"
    });
}

var _ = {
    1.2: function(r, t) {
        var n = s(r, t, 2);
        if (!n) return null;
        var e = x(n.parsed).filter(function(r) {
            return "+" === r || "−" === r;
        }), u = d(n.parsed);
        return i(r, "填一填，使等式成立", "compose", n.questions.map(function(r) {
            var n = r.result, i = t.pick(e), a = "+" === i ? t.int(0, n) : t.int(1, Math.max(1, u - n)), s = "+" === i ? n - a : n + a, o = r.operands[0] + " " + r.ops[0] + " " + r.operands[1];
            return 0 === t.int(0, 1) ? {
                text: o + " = ( ) " + i + " " + a,
                answer: String(s)
            } : {
                text: o + " = " + s + " " + i + " ( )",
                answer: String(a)
            };
        }));
    },
    1.21: function(r, t) {
        var n = s(r, t, 2);
        if (!n) return null;
        var e = x(n.parsed).filter(function(r) {
            return "+" === r || "−" === r;
        }), u = d(n.parsed);
        return i(r, "在 ○ 里填上 + 或 −，使等式成立", "compose", n.questions.map(function(r) {
            for (var n = r.result, i = t.pick(e), a = "+" === i ? t.int(0, n) : t.int(1, Math.max(1, u - n)), s = "+" === i ? n - a : n + a, o = 0; o < 50 && 1 !== g([ s, a ], e, n, 2); o++) a = "+" === (i = t.pick(e)) ? t.int(0, n) : t.int(1, Math.max(1, u - n)), 
            s = "+" === i ? n - a : n + a;
            return {
                text: r.operands[0] + " ○ " + r.operands[1] + " = " + s + " ○ " + a,
                answer: r.ops[0] + "|" + i
            };
        }));
    },
    1.51: M,
    1.52: M,
    1.6: function(r, t) {
        var e = n.parseArithRules(r.rules);
        if (!e) return null;
        for (var u = e.resultAdd || e.resultSub || {
            min: 2,
            max: 10
        }, a = Math.max(1, Math.ceil(u.min / 2)), s = Math.max(a, Math.floor(u.max / 2)), o = [], l = 0; l < r.count; l++) {
            var c = t.int(a, s);
            !e.isSub || e.isAdd && 0 !== t.int(0, 1) ? o.push({
                text: "( ) + ( ) = " + 2 * c,
                answer: c + "|" + c
            }) : o.push({
                text: 2 * c + " − ( ) = ( )",
                answer: c + "|" + c
            });
        }
        return i(r, "填相同的数", "compose", o);
    },
    1.8: function(r, t) {
        var n = Array.isArray((r.rules || {}).type) ? r.rules.type : [];
        if (!n.length) return null;
        for (var e = [], u = 0; u < r.count; u++) {
            var a = S(t.pick(n), t);
            e.push({
                text: a.text + "，x = ( )",
                answer: String(a.x)
            });
        }
        return i(r, "解方程", "compose", e);
    },
    2: function(r, t) {
        var n = s(r, t);
        if (!n) return null;
        var e = u(r, "placeholdPos");
        return i(r, "分与合", "split", n.questions.map(function(r) {
            var n = r.result, i = r.operands[0], u = r.operands[1], a = "1" === e ? 1 : "2" === e ? t.int(2, 3) : t.int(1, 3);
            return {
                operands: [ String(n), String(i), String(u) ],
                blank: a,
                answer: String([ 0, n, i, u ][a])
            };
        }));
    },
    5.1: j,
    5.11: A,
    5.2: j,
    5.21: A,
    7: function(r, t) {
        var n = (r.rules || {}).resultrange;
        if (!n) return null;
        for (var e = u(r, "placeholdPos"), a = [], s = 0; s < r.count; s++) {
            var o = Array.isArray(n.in) ? n.in : [], l = o.length ? t.pick(o) : t.int(Number(n.min) + 1, Number(n.max) - 1), c = [ "1", "2", "3" ].includes(e) ? e : String(t.int(1, 3));
            "2" === c ? a.push({
                text: "( )、" + l + "、( )",
                answer: l - 1 + "|" + (l + 1)
            }) : "3" === c ? a.push({
                text: l - 1 + "、( )、" + (l + 1),
                answer: String(l)
            }) : 0 === t.int(0, 1) ? a.push({
                text: "( )、" + l,
                answer: String(l - 1)
            }) : a.push({
                text: l + "、( )",
                answer: String(l + 1)
            });
        }
        return i(r, "写出相邻的数", "compose", a);
    },
    7.1: function(r, t) {
        var n = r.rules || {}, e = n.resultrange;
        if (!e) return null;
        for (var u = Math.max(4, Number(n.itemcount) || 5), a = (e.inc || [ 1 ]).filter(function(r) {
            return Number(r) > 0;
        }).map(Number), s = [], o = function() {
            for (var r = t.pick(a.length ? a : [ 1 ]); r * (u - 1) > e.max - e.min && r > 1; ) r--;
            var n = r * (u - 1), i = t.int(e.min, e.max - n), o = Array.from({
                length: u
            }, function(t, n) {
                return i + n * r;
            });
            t.int(0, 1) && o.reverse();
            for (var l = u >= 6 ? 2 : 1, c = []; c.length < l; ) {
                var f = t.int(2, u - 1);
                c.includes(f) || c.push(f);
            }
            c.sort(function(r, t) {
                return r - t;
            });
            var p = {
                text: o.map(function(r, t) {
                    return c.includes(t) ? "( )" : String(r);
                }).join("、"),
                answer: c.map(function(r) {
                    return o[r];
                }).join("|")
            };
            s.push(p);
        }, l = 0; l < r.count; l++) o();
        return i(r, "找规律，填一填", "compose", s);
    },
    9: function(r, t) {
        var e = n.parseCountRange(r.rules);
        if (!e) return null;
        for (var s = u(r, "placeholdPos"), o = [], l = 0; l < r.count; l++) {
            var c = a(e, t);
            "1" === ([ "1", "2" ].includes(s) ? s : String(t.int(1, 2))) ? o.push({
                text: c + " 读作：( )",
                answer: f(c)
            }) : o.push({
                text: f(c) + " 写作：( )",
                answer: String(c)
            });
        }
        return i(r, "读作与写作", "compose", o);
    },
    11: function(r, t) {
        var n = s(r, t);
        return n ? (x(n.parsed), i(r, "在 ○ 里填上 + − × ÷", "compose", n.questions.map(function(r) {
            return {
                text: r.operands.join(" ○ ") + " = " + r.result,
                answer: r.ops.join("|")
            };
        }))) : null;
    },
    17: function(r, t) {
        var n = s(r, t);
        return n ? i(r, "比一比，填一填", "compose", n.questions.map(function(r) {
            return {
                text: "比 " + r.operands[0] + " " + ("+" === r.ops[0] ? "多" : "少") + " " + r.operands[1] + " 的数是( )",
                answer: String(r.result)
            };
        })) : null;
    },
    19: function(r, t) {
        var e = n.parseCountRange(r.rules);
        if (!e) return null;
        for (var u = [], s = 0; s < r.count; s++) u.push(m(a(e, t), t));
        return i(r, "填一填", "compose", u);
    },
    26: function(r, t) {
        var n = (r.rules || {}).type;
        if (!n) return null;
        for (var e = "thousand" === n ? 1e3 : 100, u = "thousand" === n ? 1100 : 110, a = "thousand" === n ? 9899 : 9889, s = [], o = 0; o < r.count; o++) {
            var l = void 0;
            do {
                l = t.int(u, a);
            } while (l % e == 0 || l % e == e / 2);
            s.push({
                text: l + " 最接近的整" + (1e3 === e ? "千" : "百") + "数是( )",
                answer: String(Math.round(l / e) * e)
            });
        }
        return i(r, "找最接近的数", "compose", s);
    }
};

module.exports = {
    generateNumberSpecial: function(r, t) {
        var n = _[String(r.showType)];
        return n ? n(r, t) : null;
    },
    numberToChinese: f,
    evalNumbers: h,
    solutionCount: g
};