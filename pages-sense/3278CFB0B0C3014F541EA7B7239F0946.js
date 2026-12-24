var e = require("../@babel/runtime/helpers/slicedToArray.js"), t = require("./3B12E7D5B0C3014F5D748FD2866F0946.js").homeLayout, i = [ [ 0, 0 ], [ .5, .04 ], [ 1, .015 ], [ .18, .32 ], [ .83, .34 ], [ 0, .63 ], [ .5, .65 ], [ 1, .61 ], [ .2, .98 ], [ .83, 1 ] ], a = [ [ 0, .015 ], [ .33, .05 ], [ .67, 0 ], [ 1, .04 ], [ .14, .47 ], [ .5, .5 ], [ .87, .46 ], [ 0, .97 ], [ .39, 1 ], [ .79, .96 ] ], h = [ [ .07, 0 ], [ .88, .04 ], [ 0, .48 ], [ .5, .45 ], [ 1, .5 ], [ .17, .98 ], [ .83, 1 ] ], r = [ [ .1, 0 ], [ .7, .02 ], [ 0, .49 ], [ .46, .49 ], [ 1, .5 ], [ .24, 1 ], [ .81, .99 ] ], n = [ [ 0, 0 ], [ .25, .04 ], [ .5, 0 ], [ .75, .05 ], [ 1, .015 ], [ 0, .95 ], [ .25, 1 ], [ .5, .94 ], [ .75, .99 ], [ 1, .95 ] ];

module.exports = {
    stageLayout: function(o, l, u) {
        var m = t(o, l), s = "landscape" === m.orientation, d = m.safeRect, g = s && !m.tablet && 10 === u, b = 7 === u ? s ? r : h : g ? n : s ? a : i, c = Math.min(d.width * (s ? g ? .19 : 7 === u ? .26 : .23 : .31), d.height * (s ? g ? .44 : .29 : 7 === u ? .29 : .205) / .9, 260), y = g ? 2 : s || 7 === u ? 3 : 4, p = g ? 5 : s && 10 === u ? 4 : 3, w = Math.min(d.width, c * (p + .16 * (p - 1))), M = Math.min(d.height, c * (.9 * y + .2 * (y - 1) + .12)), f = d.x + (d.width - w) / 2, v = d.y + (d.height - M) / 2;
        return m.nodes = b.map(function(t, i) {
            var a = e(t, 2), h = a[0], r = a[1], n = c * [ 1, .95, 1, .97, 1, .95, .99, 1, .97, 1 ][i], o = .9 * n;
            return {
                x: f + (w - n) * h,
                y: v + (M - o) * r,
                width: n,
                height: o,
                imageHeight: o,
                labelTop: .77 * o,
                labelSize: Math.min(m.tablet ? 19 : 15, .125 * n)
            };
        }), m;
    }
};