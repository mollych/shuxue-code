var t = require("./BCBDD2C0B0C3014FDADBBAC755DF0946.js").imageAsset, a = {
    portrait: {
        w: 853,
        h: 1844,
        board: [ .075, .395, .85, .39 ]
    },
    "pad-portrait": {
        w: 1086,
        h: 1448,
        board: [ .075, .435, .85, .36 ]
    },
    landscape: {
        w: 1447,
        h: 1087,
        board: [ .35, .37, .54, .375 ]
    }
};

module.exports = {
    paintedLayout: function(r, i) {
        var e = r / i > 1.18, h = !e && r >= 650, d = e ? "landscape" : h ? "pad-portrait" : "portrait", o = a[d], p = Math.max(r / o.w, i / o.h), n = {
            x: (r - o.w * p) / 2,
            y: (i - o.h * p) / 2,
            width: o.w * p,
            height: o.h * p
        }, s = function(t) {
            return {
                x: n.x + t[0] * n.width,
                y: n.y + t[1] * n.height,
                width: t[2] * n.width,
                height: t[3] * n.height
            };
        }, c = s(o.board), u = i < 500 && e;
        u && (c = {
            x: 180,
            y: 65,
            width: r - 196,
            height: i - 124
        });
        var w = t("S04-painted-" + d);
        return {
            width: r,
            height: i,
            art: n,
            board: c,
            landscape: e,
            padPortrait: h,
            shortLandscape: u,
            compact: i < 665,
            title: s(e ? [ .42, .07, .3, .08 ] : h ? [ .42, .09, .37, .07 ] : [ .4, .09, .4, .06 ]),
            prompt: s(e ? [ .44, .19, .29, .07 ] : h ? [ .44, .205, .38, .06 ] : [ .43, .185, .4, .05 ]),
            backgroundKey: "S04-painted-" + d,
            background: w ? w.url : ""
        };
    },
    compositions: a
};