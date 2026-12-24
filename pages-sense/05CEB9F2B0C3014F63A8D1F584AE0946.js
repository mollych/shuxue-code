var e, t = require("../@babel/runtime/helpers/createForOfIteratorHelper.js");

try {
    e = require("./CDAE4D22B0C3014FABC82525C27E0946.js").starGeometry;
} catch (t) {
    t = t;
    e = "undefined" != typeof window && window.StarGeometry ? window.StarGeometry.starGeometry : null;
}

var r = 2 * Math.PI;

function a(e, t, r, a) {
    for (var i = [], o = 0; o < 10; o++) {
        var l = o * Math.PI / 5 - Math.PI / 2, n = o % 2 == 0 ? a : .54 * a;
        i.push([ t + Math.cos(l) * n, r + Math.sin(l) * n ]);
    }
    e.beginPath();
    for (var d = 0; d < 10; d++) {
        var s = i[d], h = i[(d + 1) % 10], u = [ (s[0] + h[0]) / 2, (s[1] + h[1]) / 2 ];
        0 === d && e.moveTo(u[0], u[1]), e.quadraticCurveTo(h[0], h[1], (h[0] + i[(d + 2) % 10][0]) / 2, (h[1] + i[(d + 2) % 10][1]) / 2);
    }
    e.closePath();
}

function i(e, t, i, o, l, n, d) {
    var s = t.radius * (l ? 1 : i ? 1 + .023 * Math.sin(.004 * o + t.id) : 1 + .035 * Math.sin(.003 * o + t.id));
    if (e.save(), e.translate(t.cx, t.cy), n && !i && (e.fillStyle = "rgba(255,236,137,.20)", 
    e.beginPath(), e.arc(0, 0, 1.45 * s + 2 * Math.sin(.004 * o), 0, r), e.fill()), 
    i) {
        var h = e.createRadialGradient(0, 0, .2 * s, 0, 0, 1.52 * s);
        h.addColorStop(0, "rgba(255,236,128,.62)"), h.addColorStop(.6, "rgba(255,236,110,.38)"), 
        h.addColorStop(1, "rgba(255,245,191,0)"), e.fillStyle = h, e.beginPath(), 
        e.arc(0, 0, 1.65 * s, 0, r), e.fill();
    }
    e.shadowColor = i ? "rgba(247,189,39,.84)" : "rgba(122,151,119,.22)", e.shadowBlur = i ? 21 : 6, 
    e.shadowOffsetY = i ? 3 : 5, a(e, 0, 0, s);
    var u = e.createLinearGradient(0, -s, 0, s);
    if (i ? (u.addColorStop(0, "#FFF6A4"), u.addColorStop(.25, "#FFE879"), u.addColorStop(.75, "#FFD154"), 
    u.addColorStop(1, "#EAA82F")) : (u.addColorStop(0, "#FDF9D7"), u.addColorStop(.6, "#FFF2B1"), 
    u.addColorStop(1, "#EFD993")), e.fillStyle = u, e.fill(), e.shadowBlur = 0, 
    e.shadowOffsetY = 0, e.lineJoin = "round", e.strokeStyle = i ? "rgba(255,255,242,.98)" : "rgba(255,255,246,.90)", 
    e.lineWidth = Math.max(3, .13 * s), e.stroke(), e.strokeStyle = i ? "#F6B742" : "#D4C7A1", 
    e.lineWidth = Math.max(1.2, .037 * s), e.stroke(), e.beginPath(), e.ellipse(.22 * -s, .28 * -s, .25 * s, .1 * s, -.48, 0, r), 
    e.fillStyle = "rgba(255,255,255,.54)", e.fill(), i && d) {
        e.strokeStyle = "rgba(255,247,196,.85)", e.lineWidth = 2;
        for (var f = 0; f < 4; f++) {
            var c = f * r / 4 + 5e-4 * o, v = 1.38 * s;
            e.beginPath(), e.moveTo(Math.cos(c) * v, Math.sin(c) * v), e.lineTo(Math.cos(c) * (v + 7), Math.sin(c) * (v + 7)), 
            e.stroke();
        }
    }
    e.restore();
}

function o(e, t, r, a) {
    e.save(), e.translate(t + 5 * Math.sin(.003 * a), r + 3 * Math.sin(.006 * a)), 
    e.rotate(-.18), e.shadowColor = "rgba(109,94,75,.28)", e.shadowBlur = 7, e.shadowOffsetY = 4, 
    e.fillStyle = "#FDE1B2", e.strokeStyle = "#F8B978", e.lineWidth = 2.3, e.beginPath(), 
    e.moveTo(-11, 27), e.bezierCurveTo(-22, 14, -32, 10, -23, 4), e.bezierCurveTo(-16, -1, -9, 11, -6, 12), 
    e.lineTo(-7, -20), e.bezierCurveTo(-7, -34, 9, -35, 9, -20), e.lineTo(9, 6), 
    e.bezierCurveTo(18, -9, 28, 0, 20, 10), e.bezierCurveTo(32, 1, 40, 15, 28, 24), 
    e.bezierCurveTo(33, 34, 22, 43, 10, 44), e.lineTo(-5, 43), e.closePath(), e.fill(), 
    e.stroke(), e.restore();
}

function l(e, t, r, a) {
    var i = Math.min(1, Math.max(0, a / 760));
    e.save(), e.globalAlpha = 1 - Math.max(0, (i - .6) / .4), e.font = 'bold 32px "Arial",sans-serif', 
    e.textAlign = "center", e.textBaseline = "middle", e.shadowColor = "rgba(255,255,255,.85)", 
    e.shadowBlur = 7, e.fillStyle = "#FFFFFF", e.strokeStyle = "#557B52", e.lineWidth = 1.4, 
    e.strokeText(String(r), t.cx, t.cy - 1.25 * t.radius - 20 * i), e.fillStyle = "#4C9465", 
    e.fillText(String(r), t.cx, t.cy - 1.25 * t.radius - 20 * i), e.restore();
}

var n = {
    draw: function(a, n) {
        var d = n.width, s = n.height, h = n.model, u = n.now, f = n.reduceMotion, c = n.fx;
        if (!a || !h) return [];
        a.clearRect(0, 0, d, s);
        var v = e(d, s, h.pool);
        if (!f) for (var b = 0; b < 12; b++) {
            var F = (109.3 * b + 11) % d, g = (133.7 * b + 19) % s;
            a.beginPath(), a.arc(F, g, .9 + .35 * Math.sin(7e-4 * u + b), 0, r), 
            a.fillStyle = "rgba(255,255,220,.24)", a.fill();
        }
        var y, S = t(v);
        try {
            for (S.s(); !(y = S.n()).done; ) {
                var p, C = y.value, M = h.lit.includes(C.id), w = !M && (h.guide && 0 === C.id || h.hints > 0 && C.id === (null === (p = v.find(function(e) {
                    return !h.lit.includes(e.id);
                })) || void 0 === p ? void 0 : p.id));
                i(a, C, M, u, f, w, "CORRECT" === h.phase);
            }
        } catch (e) {
            e = e;
            S.e(e);
        } finally {
            S.f();
        }
        var m = c && Number.isFinite(c.recountIndex) ? c.recountIndex : c && Number.isFinite(c.recountAt) ? Math.floor((u - c.recountAt) / (c.recountStep || 1e3)) : -1, x = m >= 0 && m < h.lit.length ? v.find(function(e) {
            return e.id === h.lit[m];
        }) : null;
        if (x) a.save(), a.beginPath(), a.arc(x.cx, x.cy, 1.28 * x.radius, 0, r), 
        a.strokeStyle = "#568E54", a.lineWidth = 4, a.stroke(), a.restore(), l(a, x, m + 1, 180), 
        o(a, x.cx + .34 * x.radius, x.cy + .35 * x.radius, f ? 0 : u); else if ("TAPPING" === h.phase && v.length) {
            var T = v.find(function(e) {
                return !h.lit.includes(e.id);
            });
            T && o(a, T.cx + .34 * T.radius, T.cy + .35 * T.radius, f ? 0 : u);
        }
        if (c && c.tapAt && h.lastLit >= 0) {
            var P = v.find(function(e) {
                return e.id === h.lastLit;
            }), A = u - c.tapAt;
            P && A < 760 && l(a, P, c.count, A);
        }
        if ("CORRECT" === h.phase && !f) {
            for (var k = 0; k < 17; k++) {
                var B = 4.3 * k + .004 * u, E = .5 * d + Math.sin(.7 * B + k) * d * .45, D = .58 * s + Math.cos(.49 * B + k) * s * .24;
                a.fillStyle = [ "#FFF2A4", "#FFEAC0", "#DFFFCF" ][k % 3], a.globalAlpha = .28 + .4 * (.5 + .5 * Math.sin(.006 * u + k)), 
                a.beginPath(), a.arc(E, D, 1.8 + k % 3, 0, r), a.fill();
            }
            a.globalAlpha = 1;
        }
        return v;
    },
    starPath: a
};

"undefined" != typeof module && module.exports && (module.exports = n), "undefined" != typeof window && (window.StarRenderer = n);