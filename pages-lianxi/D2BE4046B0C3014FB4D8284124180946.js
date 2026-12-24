var e = require("./82E23241B0C3014FE4845A46904B0946.js"), t = "#333333", i = "#b8c4ae", a = "#69b86b", n = "#f0f8ed", o = "#3d8b40", l = "#d9534f";

function s(e, s) {
    var r = (s.values || [])[e] || "";
    return s.marks ? {
        color: s.marks[e] ? o : l,
        bg: "#fff",
        dash: !1,
        val: r
    } : e === s.activeBi ? {
        color: a,
        bg: n,
        dash: !1,
        val: r
    } : "" !== r ? {
        color: t,
        bg: "#fff",
        dash: !1,
        val: r
    } : {
        color: i,
        bg: "#fff",
        dash: !0,
        val: ""
    };
}

function r(e, a, n, o, l, s, r) {
    e.lineWidth = 2, e.strokeStyle = s.color, e.fillStyle = s.bg, e.setLineDash && e.setLineDash(s.dash ? [ 6, 5 ] : []), 
    e.fillRect(a, n, o, o), e.strokeRect(a, n, o, o), e.setLineDash && e.setLineDash([]), 
    "" !== l && (e.fillStyle = s.color === i ? t : s.color, e.font = r + "px sans-serif", 
    e.textAlign = "center", e.textBaseline = "middle", e.fillText(String(l), a + o / 2, n + o / 2 + 1));
}

var f = 61, h = 319, c = 44, d = {
    boxes: [ [ 0, 0 ], [ 107, 0 ], [ 214, 0 ] ],
    digits: [ [ 31, 31 ], [ 138, 31 ] ],
    ops: [ [ 84, 31 ], [ 191, 31 ] ]
}, g = {
    lines: [ [ [ 138, 61 ], [ 94, 120 ] ], [ [ 138, 61 ], [ 182, 120 ] ], [ [ 94, 181 ], [ 94, 221 ], [ 32, 221 ], [ 32, 61 ] ], [ [ 59, 221 ], [ 59, 244 ] ], [ [ 182, 181 ], [ 182, 290 ], [ 90, 290 ] ] ],
    near: [ 63, 120 ],
    far: [ 151, 120 ],
    bottom: [ 28, 244 ],
    sign1: [ 59, 200 ],
    sign2: [ 120, 267 ]
}, u = {
    lines: [ [ [ 31, 61 ], [ -13, 120 ] ], [ [ 31, 61 ], [ 75, 120 ] ], [ [ 75, 182 ], [ 75, 222 ], [ 134, 222 ], [ 134, 61 ] ], [ [ 102, 222 ], [ 102, 244 ] ], [ [ -13, 182 ], [ -13, 288 ], [ 75, 288 ] ] ],
    near: [ 44, 120 ],
    far: [ -44, 120 ],
    bottom: [ 75, 244 ],
    sign1: [ 102, 201 ],
    sign2: [ 27, 267 ]
};

function b(e, i, a, n, o) {
    var l, b, v, m = (l = n.method, b = n.a, v = n.b, "poshi" === l ? {
        tpl: u,
        sign1: "−",
        sign2: "+"
    } : "pingshi" === l ? {
        tpl: g,
        sign1: "−",
        sign2: "−"
    } : {
        tpl: b < v ? u : g,
        sign1: "+",
        sign2: "+"
    }), p = m.tpl, x = (i - 8) / h, M = (i - h * x) / 2 + c * x, T = function(e) {
        return M + e * x;
    }, k = function(e) {
        return 4 + e * x;
    }, y = f * x, P = Math.round(.55 * y);
    e.strokeStyle = t, e.lineWidth = 2, e.setLineDash && e.setLineDash([]), p.lines.forEach(function(t) {
        e.beginPath(), e.moveTo(T(t[0][0]), k(t[0][1]));
        for (var i = 1; i < t.length; i++) e.lineTo(T(t[i][0]), k(t[i][1]));
        e.stroke();
    });
    var S = {
        color: t,
        bg: "#fff",
        dash: !1
    };
    r(e, T(d.boxes[0][0]), k(d.boxes[0][1]), y, n.a, S, P), r(e, T(d.boxes[1][0]), k(d.boxes[1][1]), y, n.b, S, P);
    var w = s(3, o);
    r(e, T(d.boxes[2][0]), k(d.boxes[2][1]), y, w.val, w, P), e.fillStyle = t, e.font = P + "px sans-serif", 
    e.textAlign = "center", e.textBaseline = "middle", e.fillText(n.op, T(d.ops[0][0]), k(d.ops[0][1])), 
    e.fillText("=", T(d.ops[1][0]), k(d.ops[1][1]));
    var I = s(0, o), B = s(1, o), W = s(2, o);
    r(e, T(p.near[0]), k(p.near[1]), y, I.val, I, P), r(e, T(p.far[0]), k(p.far[1]), y, B.val, B, P), 
    r(e, T(p.bottom[0]), k(p.bottom[1]), y, W.val, W, P), e.fillStyle = t, e.fillText(m.sign1, T(p.sign1[0]), k(p.sign1[1])), 
    e.fillText(m.sign2, T(p.sign2[0]), k(p.sign2[1]));
}

var v = {
    angle: 1,
    cubes: 1,
    shape: 1,
    solid: 1,
    picture: 1,
    abacus: 1,
    pexpr: 1,
    foureq: 1
};

function m(e) {
    return {
        qpx: e,
        ls: 6,
        picItemsPerRow: 5,
        picItemH: Math.round(1.7 * e),
        picInnerPad: 4,
        picBoxPad: 4,
        picAnswerH: e + 12
    };
}

module.exports = {
    draw: function(i, a, n, o, l, f) {
        f = f || {}, "clock" === i.kind ? function(e, i, a, n) {
            var o = i / 2, l = a / 2, s = Math.min(i, a) / 2 - 10;
            e.lineWidth = 4, e.strokeStyle = t, e.fillStyle = "#ffffff", e.beginPath(), 
            e.arc(o, l, s, 0, 2 * Math.PI), e.fill(), e.stroke();
            for (var r = 0; r < 60; r++) {
                var f = r * Math.PI / 30, h = r % 5 == 0, c = s - (h ? 12 : 6);
                e.lineWidth = h ? 3 : 1, e.beginPath(), e.moveTo(o + c * Math.sin(f), l - c * Math.cos(f)), 
                e.lineTo(o + (s - 2) * Math.sin(f), l - (s - 2) * Math.cos(f)), 
                e.stroke();
            }
            e.fillStyle = t, e.font = Math.round(.18 * s) + "px sans-serif", e.textAlign = "center", 
            e.textBaseline = "middle";
            for (var d = 1; d <= 12; d++) {
                var g = d * Math.PI / 6;
                e.fillText(String(d), o + .78 * s * Math.sin(g), l - .78 * s * Math.cos(g));
            }
            var u = n.minute || 0, b = (n.hour % 12 + u / 60) * Math.PI / 6, v = u * Math.PI / 30;
            e.lineCap = "round", e.lineWidth = 7, e.beginPath(), e.moveTo(o, l), 
            e.lineTo(o + .45 * s * Math.sin(b), l - .45 * s * Math.cos(b)), e.stroke(), 
            e.lineWidth = 4, e.beginPath(), e.moveTo(o, l), e.lineTo(o + .68 * s * Math.sin(v), l - .68 * s * Math.cos(v)), 
            e.stroke(), e.fillStyle = t, e.beginPath(), e.arc(o, l, 6, 0, 2 * Math.PI), 
            e.fill();
        }(a, n, o, i) : "split" === i.kind ? function(e, i, a, n, o) {
            var l = Math.min(76, .34 * a), f = Math.round(.62 * l), h = i / 2 - l / 2, c = a - l - 10, d = Math.min(.22 * i, 110), g = i / 2 - d - l / 2, u = i / 2 + d - l / 2;
            e.strokeStyle = t, e.lineWidth = 3, e.beginPath(), e.moveTo(i / 2 - .25 * l, 8 + l), 
            e.lineTo(g + l / 2, c), e.moveTo(i / 2 + .25 * l, 8 + l), e.lineTo(u + l / 2, c), 
            e.stroke();
            var b = {
                color: t,
                bg: "#fff",
                dash: !1
            }, v = function(t, i, a, h) {
                n.blank === a ? r(e, t, i, l, s(0, o).val, s(0, o), f) : r(e, t, i, l, h, b, f);
            };
            v(h, 8, 1, n.n), v(g, c, 2, n.a), v(u, c, 3, n.b);
        }(a, n, o, i, f) : "bond" === i.kind ? b(a, n, 0, i, f) : v[i.kind] && function(t, i, a, n, o) {
            var l = e.get(n.kind), s = l.drawFace || l.drawCell, r = {
                form: n.kind,
                metric: n.metric,
                picType: n.picType,
                layout: n.layout,
                abacusMode: "num",
                questions: [ n.q ]
            }, f = function(e, l) {
                var f = Math.max(0, (a - l) / 2);
                s(t, 0, f, i, n.q, {
                    P: e,
                    rowH: l,
                    sec: r,
                    showAnswer: !1,
                    picType: n.picType,
                    layout: n.layout,
                    abacusMode: "num",
                    anim: o.anim || null
                });
            };
            if (l.faceBox) {
                var h = l.faceBox(r, m(20)), c = m(Math.max(10, Math.floor(Math.min(20 * (a - 8) / h.h, 20 * (i - 8) / h.w))));
                f(c, l.faceBox(r, c).h);
            } else {
                var d = l.faceHeight || l.rowHeight, g = Math.max(1, d(r, m(20))), u = m(Math.max(10, Math.min(Math.floor(20 * (a - 8) / g), Math.floor(i / 9))));
                f(u, d(r, u));
            }
        }(a, n, o, i, f);
    }
};