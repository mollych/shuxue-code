var e = require("../@babel/runtime/helpers/slicedToArray.js"), t = function(e, t, h) {
    return Math.max(t, Math.min(h, e));
}, h = {
    portrait: [ [ .46, 0, .53 ], [ 0, .34, .46 ], [ 1, .46, .48 ], [ .04, .76, .51 ], [ .97, 1, .43 ] ],
    landscape: [ [ 0, .13, .28 ], [ .46, 0, .25 ], [ 1, .22, .28 ], [ .18, 1, .3 ], [ .78, .94, .25 ] ]
}, i = [ .7725, .7725, 1, .7725, 1 ];

module.exports = {
    homeLayout: function(r, a) {
        r = r || {};
        var m = Math.max(240, Number(r.windowWidth) || 375), n = Math.max(240, Number(r.windowHeight) || 667), o = m > n, u = Math.min(m, n) >= 600, s = u ? 30 : 12, d = Math.max(0, Number(r.statusBarHeight) || 0), b = t(Number(r.safeArea && r.safeArea.left) || 0, 0, m / 4) + s, g = m - t((Number(r.screenWidth) || m) - (Number(r.safeArea && r.safeArea.right) || Number(r.screenWidth) || m), 0, m / 4) - s, c = t((Number(r.screenHeight) || n) - (Number(r.safeArea && r.safeArea.bottom) || Number(r.screenHeight) || n), 0, 40), N = Math.min(u ? 420 : 270, m - 100), f = (m - N) / 2, l = a && (Number(a.bottom) || Number(a.top) + Number(a.height)) || 0, w = a && f + N + 8 > Number(a.left) ? Math.max(d, l + 8) : d + 6, p = {
            x: f,
            y: w,
            width: N,
            height: u ? 80 : 62
        }, x = {
            x: b,
            y: n - c - 56,
            width: g - b,
            height: 48
        }, y = {
            x: b,
            y: w + p.height + 4,
            width: g - b,
            height: x.y - 12 - w - p.height - 4
        }, M = h[o ? "landscape" : "portrait"].map(function(t, h) {
            var r = e(t, 3), a = r[0], m = r[1], n = r[2], s = Math.min(y.width * n, u ? 350 : 230, y.height * (o ? .4 : .25) * [ 1, .92, .97, .98, .9 ][h] / i[h]), d = s * i[h];
            return {
                x: b + (y.width - s) * a,
                y: y.y + (y.height - d) * m,
                width: s,
                height: d,
                imageHeight: d,
                labelTop: Math.min(.77 * d, d - (u ? 28 : 24))
            };
        });
        return {
            width: m,
            height: n,
            orientation: o ? "landscape" : "portrait",
            tablet: u,
            safeRect: y,
            titleRect: p,
            footerRect: x,
            headerRect: {
                x: b,
                y: d + 4,
                width: 44,
                height: 44
            },
            artRect: {
                x: 0,
                y: 0,
                width: m,
                height: n
            },
            nodes: M
        };
    },
    positions: h
};