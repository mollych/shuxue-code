var r = require("../@babel/runtime/helpers/createForOfIteratorHelper.js");

var t = {
    starGeometry: function(r, t, e) {
        var a = Number(r), n = Number(t), i = Math.round(Number(e));
        if (!(a > 0 && n > 0 && i >= 1 && i <= 10)) return [];
        var o = i > 5, u = o ? 4 : 8, h = o ? 4 : .05 * a, d = o ? a - 4 : .95 * a, m = d - h, f = Math.min(i, Math.max(1, Math.floor((m + u) / (44 + u)))), l = Math.ceil(i / f), c = Math.max(22, Math.min(48, (m - u * (f - 1)) / (2 * f), (n - (o ? 4 : 16) - u * (l - 1)) / (2 * l))), M = Math.min(42, c - 6), s = 2 * c + u, y = (n + (l - 1) * s) / 2;
        return Array.from({
            length: i
        }, function(r, t) {
            var e = Math.floor(t / f), a = Math.min(f, i - e * f);
            return {
                id: t,
                cx: (h + d) / 2 + (t % f - (a - 1) / 2) * s,
                cy: y - (l - 1 - e) * s,
                radius: M,
                hitRadius: c
            };
        });
    },
    hitStar: function(t, e, a) {
        var n, i = null, o = 1 / 0, u = r(t);
        try {
            for (u.s(); !(n = u.n()).done; ) {
                var h = n.value, d = Math.hypot(e - h.cx, a - h.cy);
                d <= h.hitRadius && d < o && (o = d, i = h.id);
            }
        } catch (r) {
            r = r;
            u.e(r);
        } finally {
            u.f();
        }
        return i;
    }
};

"undefined" != typeof module && module.exports && (module.exports = t), "undefined" != typeof window && (window.StarGeometry = t);